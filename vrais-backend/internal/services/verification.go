package services

import (
	"encoding/json"
	"errors"
	"mime/multipart"
	"path/filepath"
	"strings"
	"time"

	"github.com/google/uuid"

	"vrais-backend/config"
	"vrais-backend/internal/models"
	"vrais-backend/internal/utils"
)

// VerificationResult represents the result of any verification method
type VerificationResult struct {
	CertificateID      uuid.UUID `json:"certificate_id"`
	AuthenticityScore  int       `json:"authenticity_score"`
	VerificationMethod string    `json:"verification_method"`
	BadgeType          string    `json:"badge_type"`
	Status             string    `json:"status"`
	CertificateURL     string    `json:"certificate_url"`
	Details            any       `json:"details,omitempty"`
}

// WIPHashData stores hashes for Work-in-Progress verification
type WIPHashData struct {
	Stage     string `json:"stage"`
	Hash      string `json:"hash"`
	Filename  string `json:"filename"`
	Size      int64  `json:"size"`
	Timestamp string `json:"timestamp"`
}

// VerifyWithLayerParsing performs Layer Parsing verification (Method B)
// Analyzes PSD/Procreate/CLIP file structure for authenticity indicators
func VerifyWithLayerParsing(file *multipart.FileHeader, title string, userID uuid.UUID) (*VerificationResult, error) {
	// Validate file format
	ext := strings.ToLower(filepath.Ext(file.Filename))
	allowedFormats := []string{".psd", ".procreate", ".clip"}

	isAllowed := false
	for _, format := range allowedFormats {
		if ext == format {
			isAllowed = true
			break
		}
	}

	if !isAllowed {
		return nil, errors.New("unsupported file format. Allowed: .psd, .procreate, .clip")
	}

	var analysis *utils.PSDAnalysis
	var err error

	// Parse based on file type
	if ext == ".psd" {
		analysis, err = utils.AnalyzePSD(file)
		if err != nil {
			return nil, errors.New("failed to parse PSD file: " + err.Error())
		}
	} else {
		// For .procreate and .clip, use simplified analysis
		// TODO: Implement proper parsers for these formats
		analysis = &utils.PSDAnalysis{
			LayerCount:        10, // Placeholder
			AuthenticityScore: 75,
		}
	}

	badge := utils.DetermineLayerBadge(analysis)

	// Serialize layer data
	layerDataBytes, _ := json.Marshal(analysis)

	// Create certificate
	certID := uuid.New()
	certURL := generateCertificateURL(certID)
	now := time.Now()

	certificate := models.Certificate{
		ID:                 certID,
		UserID:             userID,
		ArtworkTitle:       title,
		FileName:           file.Filename,
		FileSize:           file.Size,
		FileFormat:         ext[1:],
		VerificationMethod: "layer",
		// VerificationTier removed - flattened strategy
		AuthenticityScore: analysis.AuthenticityScore,
		LayerData:         string(layerDataBytes),
		Status:            "verified",
		BadgeType:         badge,
		CertificateURL:    certURL,
		IsPublic:          true,
		VerifiedAt:        &now,
	}

	if err := config.GetDB().Create(&certificate).Error; err != nil {
		return nil, errors.New("failed to create certificate")
	}

	// Log verification
	logVerification(userID, certID, "layer", analysis.AuthenticityScore)

	return &VerificationResult{
		CertificateID:      certID,
		AuthenticityScore:  analysis.AuthenticityScore,
		VerificationMethod: "layer_parsing",
		BadgeType:          badge,
		Status:             "verified",
		CertificateURL:     certURL,
		Details:            analysis,
	}, nil
}

// VerifyWithWIPHashing performs WIP Hashing verification (Method A)
// Requires 3 files: sketch, flat color, and final artwork
func VerifyWithWIPHashing(sketch, flatColor, final *multipart.FileHeader, title string, userID uuid.UUID) (*VerificationResult, error) {
	// Hash all three files
	sketchHash, err := utils.HashFile(sketch)
	if err != nil {
		return nil, errors.New("failed to hash sketch file: " + err.Error())
	}

	flatColorHash, err := utils.HashFile(flatColor)
	if err != nil {
		return nil, errors.New("failed to hash flat color file: " + err.Error())
	}

	finalHash, err := utils.HashFile(final)
	if err != nil {
		return nil, errors.New("failed to hash final file: " + err.Error())
	}

	// Build WIP hash data
	wipHashes := []WIPHashData{
		{
			Stage:     "sketch",
			Hash:      sketchHash.Hash,
			Filename:  sketchHash.Filename,
			Size:      sketchHash.Size,
			Timestamp: sketchHash.Timestamp.Format(time.RFC3339),
		},
		{
			Stage:     "flat_color",
			Hash:      flatColorHash.Hash,
			Filename:  flatColorHash.Filename,
			Size:      flatColorHash.Size,
			Timestamp: flatColorHash.Timestamp.Format(time.RFC3339),
		},
		{
			Stage:     "final",
			Hash:      finalHash.Hash,
			Filename:  finalHash.Filename,
			Size:      finalHash.Size,
			Timestamp: finalHash.Timestamp.Format(time.RFC3339),
		},
	}

	// Validate progression (files should have different hashes)
	score := calculateWIPScore(wipHashes)
	// Determine badge based on score
	badge := "Unverified (Low Data)"
	if score >= 70 {
		badge = "Verified (Process Trace)"
	}

	// Serialize hash data
	wipHashBytes, _ := json.Marshal(wipHashes)

	// Create certificate
	certID := uuid.New()
	certURL := generateCertificateURL(certID)
	now := time.Now()

	certificate := models.Certificate{
		ID:                 certID,
		UserID:             userID,
		ArtworkTitle:       title,
		FileName:           final.Filename,
		FileSize:           final.Size,
		VerificationMethod: "wip",
		// VerificationTier removed
		AuthenticityScore: score,
		WIPHashes:         string(wipHashBytes),
		Status:            "verified",
		BadgeType:         badge,
		CertificateURL:    certURL,
		IsPublic:          true,
		VerifiedAt:        &now,
	}

	if err := config.GetDB().Create(&certificate).Error; err != nil {
		return nil, errors.New("failed to create certificate")
	}

	// Log verification
	logVerification(userID, certID, "wip", score)

	return &VerificationResult{
		CertificateID:      certID,
		AuthenticityScore:  score,
		VerificationMethod: "wip_hashing",
		BadgeType:          badge,
		Status:             "verified",
		CertificateURL:     certURL,
		Details: map[string]any{
			"stages_verified": 3,
			"hashes":          wipHashes,
		},
	}, nil
}

// VerifyWithC2PA performs C2PA Standard verification (Method C)
// Uses the C2PA CLI wrapper service for production-ready validation
func VerifyWithC2PA(file *multipart.FileHeader, title string, userID uuid.UUID) (*VerificationResult, error) {
	// Read file bytes for C2PA analysis
	fileBytes, err := utils.ReadFileBytes(file)
	if err != nil {
		return nil, errors.New("failed to read file: " + err.Error())
	}

	// Initialize C2PA service and validate
	c2paService := NewC2PAService()
	c2paResult, err := c2paService.ValidateManifestFromBytes(fileBytes, file.Filename)

	// Convert C2PA service result to legacy format for compatibility
	manifest := &C2PAManifest{
		HasManifest:       c2paResult.HasManifest,
		SignatureValid:    c2paResult.SignatureValid,
		AIToolsDetected:   c2paResult.AIToolsDetected,
		AuthenticityScore: c2paResult.AuthenticityScore,
		Software:          c2paResult.Software,
		Creator:           c2paResult.Creator,
		CreationDate:      c2paResult.CreationDate,
		EditHistory:       make([]string, len(c2paResult.EditHistory)),
	}

	// Convert edit history
	for i, action := range c2paResult.EditHistory {
		manifest.EditHistory[i] = action.Action + " (" + action.SoftwareAgent + ")"
	}

	// Handle validation errors gracefully
	if err != nil && !c2paResult.HasManifest {
		// No manifest found - still create certificate but with low score
		manifest.AuthenticityScore = 0
	}

	score := manifest.AuthenticityScore
	badge := "Verified (Digital Signature)" // C2PA is strong evidence
	if score < 50 {
		badge = "Unverified (Weak Signature)"
	}
	if c2paResult.GenerativeAIClaim {
		badge = "AI-Assisted (Disclosed)"
	}

	// Serialize manifest
	manifestBytes, _ := json.Marshal(manifest)

	// Create certificate
	certID := uuid.New()
	certURL := generateCertificateURL(certID)
	now := time.Now()

	certificate := models.Certificate{
		ID:                 certID,
		UserID:             userID,
		ArtworkTitle:       title,
		FileName:           file.Filename,
		FileSize:           file.Size,
		VerificationMethod: "c2pa",
		// VerificationTier removed
		AuthenticityScore: score,
		C2PAManifest:      string(manifestBytes),
		Status:            "verified",
		BadgeType:         badge,
		CertificateURL:    certURL,
		IsPublic:          true,
		VerifiedAt:        &now,
	}

	if err := config.GetDB().Create(&certificate).Error; err != nil {
		return nil, errors.New("failed to create certificate")
	}

	// Log verification
	logVerification(userID, certID, "c2pa", score)

	return &VerificationResult{
		CertificateID:      certID,
		AuthenticityScore:  score,
		VerificationMethod: "c2pa",
		BadgeType:          badge,
		Status:             "verified",
		CertificateURL:     certURL,
		Details: map[string]any{
			"manifest":           manifest,
			"c2pa_cli_available": c2paService.IsAvailable(),
			"validation_errors":  c2paResult.ValidationErrors,
		},
	}, nil
}

// C2PAManifest represents parsed C2PA content credentials (legacy format)
type C2PAManifest struct {
	HasManifest       bool     `json:"has_manifest"`
	Software          string   `json:"software"`
	Creator           string   `json:"creator"`
	CreationDate      string   `json:"creation_date"`
	AIToolsDetected   bool     `json:"ai_tools_detected"`
	EditHistory       []string `json:"edit_history"`
	SignatureValid    bool     `json:"signature_valid"`
	AuthenticityScore int      `json:"authenticity_score"`
}

// analyzeC2PAManifest is deprecated - use C2PAService.ValidateManifest instead
// Kept for backward compatibility
func analyzeC2PAManifest(fileBytes []byte) (*C2PAManifest, error) {
	// Use new C2PA service
	service := NewC2PAService()
	result, err := service.fallbackValidation("")

	manifest := &C2PAManifest{
		HasManifest:       result.HasManifest,
		SignatureValid:    result.SignatureValid,
		EditHistory:       []string{},
		AIToolsDetected:   result.AIToolsDetected,
		AuthenticityScore: result.AuthenticityScore,
	}

	return manifest, err
}

// checkForC2PAMarker checks for C2PA/XMP metadata marker in file
func checkForC2PAMarker(data []byte) bool {
	// C2PA manifests are typically embedded in XMP metadata
	// Look for common markers
	markers := [][]byte{
		[]byte("c2pa"),
		[]byte("C2PA"),
		[]byte("contentauth"),
		[]byte("adobe:xmp"),
		[]byte("http://ns.adobe.com/xap"),
	}

	for _, marker := range markers {
		if containsBytes(data, marker) {
			return true
		}
	}
	return false
}

// containsBytes checks if data contains the search bytes
func containsBytes(data, search []byte) bool {
	if len(search) > len(data) {
		return false
	}
	for i := 0; i <= len(data)-len(search); i++ {
		match := true
		for j := range search {
			if data[i+j] != search[j] {
				match = false
				break
			}
		}
		if match {
			return true
		}
	}
	return false
}

// calculateWIPScore calculates authenticity score for WIP verification
func calculateWIPScore(hashes []WIPHashData) int {
	score := 70 // Base score for providing 3 stages

	// Verify all stages have unique hashes
	hashSet := make(map[string]bool)
	for _, h := range hashes {
		if hashSet[h.Hash] {
			score -= 20 // Duplicate hash = suspicious
		}
		hashSet[h.Hash] = true
	}

	// Bonus for proper file size progression (should generally increase)
	if len(hashes) >= 3 {
		if hashes[2].Size > hashes[0].Size {
			score += 10 // Final larger than sketch = good
		}
		if hashes[1].Size > hashes[0].Size {
			score += 5 // Flat color larger than sketch = good
		}
	}

	// Bonus for all 3 stages present
	if len(hashes) == 3 {
		score += 15
	}

	// Clamp
	if score > 100 {
		score = 100
	}
	if score < 0 {
		score = 0
	}

	return score
}

// determineWIPBadge function removed in favor of direct assignment

// generateCertificateURL creates a public certificate URL
func generateCertificateURL(certID uuid.UUID) string {
	// Use short ID for cleaner URLs
	shortID := certID.String()[:8]
	return "https://vrais.app/verify/" + shortID
}

// logVerification records verification attempt in database
func logVerification(userID, certificateID uuid.UUID, method string, score int) {
	log := models.VerificationLog{
		ID:            uuid.New(),
		UserID:        userID,
		CertificateID: &certificateID,
		Action:        "verification_complete",
		Method:        method,
		Status:        "success",
		Details:       map[string]any{"score": score},
	}
	config.GetDB().Create(&log)
}
