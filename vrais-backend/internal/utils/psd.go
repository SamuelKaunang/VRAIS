package utils

import (
	"encoding/binary"
	"errors"
	"io"
	"mime/multipart"
	"strings"
)

// PSDLayerInfo represents parsed PSD layer information
type PSDLayerInfo struct {
	Name       string `json:"name"`
	BlendMode  string `json:"blend_mode"`
	Opacity    int    `json:"opacity"`
	IsVisible  bool   `json:"is_visible"`
	IsFolder   bool   `json:"is_folder"`
	HasMask    bool   `json:"has_mask"`
}

// PSDAnalysis represents the result of PSD file analysis
type PSDAnalysis struct {
	Width               int            `json:"width"`
	Height              int            `json:"height"`
	ColorMode           string         `json:"color_mode"`
	BitDepth            int            `json:"bit_depth"`
	LayerCount          int            `json:"layer_count"`
	Layers              []PSDLayerInfo `json:"layers"`
	HasAdjustmentLayers bool           `json:"has_adjustment_layers"`
	HasMasks            bool           `json:"has_masks"`
	HasSmartObjects     bool           `json:"has_smart_objects"`
	SuspiciousPatterns  []string       `json:"suspicious_patterns"`
	AuthenticityScore   int            `json:"authenticity_score"`
}

// AI-like layer name patterns that indicate potential AI generation
var suspiciousLayerPatterns = []string{
	"layer 1", "layer 2", "layer 3",
	"layer_1", "layer_2", "layer_3",
	"generated", "ai_", "midjourney",
	"stable_diffusion", "dalle", "untitled",
	"background copy", "image", "photo",
}

// AnalyzePSD parses and analyzes a PSD file for authenticity indicators
func AnalyzePSD(file *multipart.FileHeader) (*PSDAnalysis, error) {
	src, err := file.Open()
	if err != nil {
		return nil, err
	}
	defer src.Close()

	// Read PSD header
	header := make([]byte, 26)
	if _, err := io.ReadFull(src, header); err != nil {
		return nil, errors.New("failed to read PSD header")
	}

	// Validate PSD signature "8BPS"
	if string(header[0:4]) != "8BPS" {
		return nil, errors.New("invalid PSD file: missing 8BPS signature")
	}

	// Parse header data
	version := binary.BigEndian.Uint16(header[4:6])
	if version != 1 && version != 2 {
		return nil, errors.New("unsupported PSD version")
	}

	channels := binary.BigEndian.Uint16(header[12:14])
	height := binary.BigEndian.Uint32(header[14:18])
	width := binary.BigEndian.Uint32(header[18:22])
	depth := binary.BigEndian.Uint16(header[22:24])
	colorMode := binary.BigEndian.Uint16(header[24:26])

	analysis := &PSDAnalysis{
		Width:    int(width),
		Height:   int(height),
		BitDepth: int(depth),
	}

	// Determine color mode
	colorModes := map[uint16]string{
		0: "Bitmap",
		1: "Grayscale",
		2: "Indexed",
		3: "RGB",
		4: "CMYK",
		7: "Multichannel",
		8: "Duotone",
		9: "Lab",
	}
	if mode, ok := colorModes[colorMode]; ok {
		analysis.ColorMode = mode
	} else {
		analysis.ColorMode = "Unknown"
	}

	// Skip Color Mode Data section
	colorModeLen := make([]byte, 4)
	if _, err := io.ReadFull(src, colorModeLen); err != nil {
		return nil, err
	}
	colorModeSize := binary.BigEndian.Uint32(colorModeLen)
	if _, err := src.Seek(int64(colorModeSize), io.SeekCurrent); err != nil {
		return nil, err
	}

	// Skip Image Resources section
	imageResourceLen := make([]byte, 4)
	if _, err := io.ReadFull(src, imageResourceLen); err != nil {
		return nil, err
	}
	imageResourceSize := binary.BigEndian.Uint32(imageResourceLen)
	if _, err := src.Seek(int64(imageResourceSize), io.SeekCurrent); err != nil {
		return nil, err
	}

	// Read Layer and Mask Information section length
	layerMaskLen := make([]byte, 4)
	if _, err := io.ReadFull(src, layerMaskLen); err != nil {
		return nil, err
	}
	layerMaskSize := binary.BigEndian.Uint32(layerMaskLen)

	if layerMaskSize > 0 {
		// Read layer info section length
		layerInfoLen := make([]byte, 4)
		if _, err := io.ReadFull(src, layerInfoLen); err != nil {
			return nil, err
		}
		layerInfoSize := binary.BigEndian.Uint32(layerInfoLen)

		if layerInfoSize > 0 {
			// Read layer count
			layerCountBytes := make([]byte, 2)
			if _, err := io.ReadFull(src, layerCountBytes); err != nil {
				return nil, err
			}
			layerCount := int16(binary.BigEndian.Uint16(layerCountBytes))
			if layerCount < 0 {
				layerCount = -layerCount // Negative means first alpha channel contains transparency
				analysis.HasMasks = true
			}
			analysis.LayerCount = int(layerCount)
		}
	}

	// If we couldn't parse layers properly, use channel count as minimum estimate
	if analysis.LayerCount == 0 && channels > 0 {
		analysis.LayerCount = 1 // At least background layer
	}

	// Analyze for suspicious patterns and calculate score
	analysis.analyzeSuspiciousPatterns()
	analysis.calculateScore()

	return analysis, nil
}

// analyzeSuspiciousPatterns checks for AI-generation indicators
func (a *PSDAnalysis) analyzeSuspiciousPatterns() {
	// Check layer names for suspicious patterns
	for _, layer := range a.Layers {
		nameLower := strings.ToLower(layer.Name)
		for _, pattern := range suspiciousLayerPatterns {
			if strings.Contains(nameLower, pattern) {
				a.SuspiciousPatterns = append(a.SuspiciousPatterns, 
					"Suspicious layer name: "+layer.Name)
				break
			}
		}
	}

	// Check for single layer (common in AI output)
	if a.LayerCount == 1 {
		a.SuspiciousPatterns = append(a.SuspiciousPatterns,
			"Single layer file - common in AI-generated images")
	}

	// Check for very low layer count without masks
	if a.LayerCount < 3 && !a.HasMasks && !a.HasAdjustmentLayers {
		a.SuspiciousPatterns = append(a.SuspiciousPatterns,
			"Low layer count without adjustment layers or masks")
	}
}

// calculateScore calculates authenticity score based on analysis
func (a *PSDAnalysis) calculateScore() {
	score := 50 // Base score

	// Layer count scoring
	switch {
	case a.LayerCount >= 20:
		score += 30
	case a.LayerCount >= 10:
		score += 25
	case a.LayerCount >= 5:
		score += 15
	case a.LayerCount >= 3:
		score += 5
	case a.LayerCount == 1:
		score -= 20
	}

	// Bonus for advanced features
	if a.HasAdjustmentLayers {
		score += 10
	}
	if a.HasMasks {
		score += 10
	}
	if a.HasSmartObjects {
		score += 5
	}

	// Penalties for suspicious patterns
	score -= len(a.SuspiciousPatterns) * 10

	// Clamp score to 0-100
	if score < 0 {
		score = 0
	}
	if score > 100 {
		score = 100
	}

	a.AuthenticityScore = score
}

// DetermineLayerBadge returns verification status based on score
func DetermineLayerBadge(analysis *PSDAnalysis) string {
	if analysis.AuthenticityScore >= 60 {
		return "Verified (Layer Analysis)"
	}
	return "Unverified (Low Score)"
}
