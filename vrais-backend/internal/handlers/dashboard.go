package handlers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/google/uuid"

	"vrais-backend/config"
	"vrais-backend/internal/models"
)

// DashboardStats represents user dashboard statistics
type DashboardStats struct {
	TotalCertificates  int     `json:"total_certificates"`
	VerifiedWorks      int     `json:"verified_works"`
	PendingWorks       int     `json:"pending_works"`
	AverageScore       float64 `json:"average_score"`
	BadgeDistribution  map[string]int `json:"badge_distribution"`
	MethodsUsed        map[string]int `json:"methods_used"`
	TotalViews         int     `json:"total_views"`
	ReputationScore    int     `json:"reputation_score"`
}

// GetDashboardStats returns dashboard statistics for authenticated user
// GET /api/v1/dashboard/stats
func GetDashboardStats(c *fiber.Ctx) error {
	userID := c.Locals("userID").(uuid.UUID)

	var certificates []models.Certificate
	if err := config.GetDB().Where("user_id = ?", userID).Find(&certificates).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "DATABASE_ERROR",
			"message": "Failed to fetch certificates",
		})
	}

	// Calculate stats
	stats := DashboardStats{
		TotalCertificates: len(certificates),
		BadgeDistribution: make(map[string]int),
		MethodsUsed:      make(map[string]int),
	}

	var totalScore int
	var verifiedCount int

	for _, cert := range certificates {
		// Count by status
		if cert.Status == "verified" {
			stats.VerifiedWorks++
			verifiedCount++
			totalScore += cert.AuthenticityScore
		} else if cert.Status == "pending" {
			stats.PendingWorks++
		}

		// Badge distribution
		if cert.BadgeType != "" {
			stats.BadgeDistribution[cert.BadgeType]++
		}

		// Methods used
		if cert.VerificationMethod != "" {
			stats.MethodsUsed[cert.VerificationMethod]++
		}

		// Total views
		stats.TotalViews += cert.ViewCount
	}

	// Calculate average score
	if verifiedCount > 0 {
		stats.AverageScore = float64(totalScore) / float64(verifiedCount)
	}

	// Calculate reputation score (weighted average)
	stats.ReputationScore = calculateReputationScore(stats)

	return c.JSON(fiber.Map{
		"success": true,
		"data":    stats,
	})
}

// GetRecentActivity returns recent verification activity
// GET /api/v1/dashboard/activity
func GetRecentActivity(c *fiber.Ctx) error {
	userID := c.Locals("userID").(uuid.UUID)
	
	limit := c.QueryInt("limit", 10)
	if limit > 50 {
		limit = 50
	}

	var certificates []models.Certificate
	if err := config.GetDB().
		Where("user_id = ?", userID).
		Order("created_at DESC").
		Limit(limit).
		Find(&certificates).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "DATABASE_ERROR",
			"message": "Failed to fetch activity",
		})
	}

	// Transform to activity items
	activities := make([]map[string]any, len(certificates))
	for i, cert := range certificates {
		activities[i] = map[string]any{
			"id":           cert.ID,
			"title":        cert.ArtworkTitle,
			"method":       cert.VerificationMethod,
			"score":        cert.AuthenticityScore,
			"badge":        cert.BadgeType,
			"status":       cert.Status,
			"created_at":   cert.CreatedAt,
			"thumbnail":    cert.ThumbnailURL,
		}
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data":    activities,
	})
}

// GetUserProfile returns current user profile
// GET /api/v1/profile
func GetUserProfile(c *fiber.Ctx) error {
	userID := c.Locals("userID").(uuid.UUID)

	var user models.User
	if err := config.GetDB().First(&user, "id = ?", userID).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{
			"error":   "USER_NOT_FOUND",
			"message": "User not found",
		})
	}

	// Get certificate count
	var certCount int64
	config.GetDB().Model(&models.Certificate{}).Where("user_id = ?", userID).Count(&certCount)

	return c.JSON(fiber.Map{
		"success": true,
		"data": fiber.Map{
			"id":              user.ID,
			"email":           user.Email,
			"username":        user.Username,
			"full_name":       user.FullName,
			"profile_picture": user.ProfilePicture,
			"bio":             user.Bio,
			"website":         user.Website,
			"is_verified":     user.IsVerified,
			"role":            user.Role,
			"certificate_count": certCount,
			"created_at":      user.CreatedAt,
		},
	})
}

// UpdateUserProfile updates current user profile
// PUT /api/v1/profile
func UpdateUserProfile(c *fiber.Ctx) error {
	userID := c.Locals("userID").(uuid.UUID)

	type UpdateProfileInput struct {
		FullName       string `json:"full_name"`
		Bio            string `json:"bio"`
		Website        string `json:"website"`
		ProfilePicture string `json:"profile_picture"`
	}

	var input UpdateProfileInput
	if err := c.BodyParser(&input); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "INVALID_INPUT",
			"message": "Invalid request body",
		})
	}

	// Update user
	updates := map[string]any{}
	if input.FullName != "" {
		updates["full_name"] = input.FullName
	}
	if input.Bio != "" {
		updates["bio"] = input.Bio
	}
	if input.Website != "" {
		updates["website"] = input.Website
	}
	if input.ProfilePicture != "" {
		updates["profile_picture"] = input.ProfilePicture
	}

	if len(updates) == 0 {
		return c.Status(400).JSON(fiber.Map{
			"error":   "NO_UPDATES",
			"message": "No fields to update",
		})
	}

	if err := config.GetDB().Model(&models.User{}).Where("id = ?", userID).Updates(updates).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "UPDATE_FAILED",
			"message": "Failed to update profile",
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"message": "Profile updated successfully",
	})
}

// calculateReputationScore calculates user reputation based on certificates
func calculateReputationScore(stats DashboardStats) int {
	if stats.VerifiedWorks == 0 {
		return 0
	}

	// Base score from average authenticity
	score := int(stats.AverageScore)

	// Bonus for badge distribution
	score += stats.BadgeDistribution["diamond"] * 10
	score += stats.BadgeDistribution["gold"] * 5
	score += stats.BadgeDistribution["silver"] * 3
	score += stats.BadgeDistribution["bronze"] * 1

	// Bonus for using multiple methods
	if len(stats.MethodsUsed) >= 2 {
		score += 5
	}
	if len(stats.MethodsUsed) >= 3 {
		score += 10
	}

	// Cap at 100
	if score > 100 {
		score = 100
	}

	return score
}
