package handlers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/google/uuid"
	"vrais-backend/config"
	"vrais-backend/internal/models"
)

// GetUserCertificates returns all certificates for authenticated user
func GetUserCertificates(c *fiber.Ctx) error {
	userID := c.Locals("userID").(uuid.UUID)

	var certificates []models.Certificate
	result := config.GetDB().Where("user_id = ?", userID).
		Order("created_at DESC").
		Find(&certificates)

	if result.Error != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "DATABASE_ERROR",
			"message": "Failed to fetch certificates",
		})
	}

	return c.JSON(fiber.Map{
		"certificates": certificates,
		"total":        len(certificates),
	})
}

// GetCertificate returns a specific certificate by ID
func GetCertificate(c *fiber.Ctx) error {
	certID := c.Params("id")
	userID := c.Locals("userID").(uuid.UUID)

	var certificate models.Certificate
	result := config.GetDB().Where("id = ? AND user_id = ?", certID, userID).
		First(&certificate)

	if result.Error != nil {
		return c.Status(404).JSON(fiber.Map{
			"error":   "NOT_FOUND",
			"message": "Certificate not found",
		})
	}

	return c.JSON(certificate)
}

// GetPublicCertificate returns a certificate for public viewing
func GetPublicCertificate(c *fiber.Ctx) error {
	certID := c.Params("id")

	var certificate models.Certificate
	result := config.GetDB().
		Preload("User").
		Where("id = ? AND is_public = ?", certID, true).
		First(&certificate)

	if result.Error != nil {
		return c.Status(404).JSON(fiber.Map{
			"error":   "NOT_FOUND",
			"message": "Certificate not found or not public",
		})
	}

	// Increment view count
	config.GetDB().Model(&certificate).Update("view_count", certificate.ViewCount+1)

	// Return public-safe data
	return c.JSON(fiber.Map{
		"id":                 certificate.ID,
		"artwork_title":      certificate.ArtworkTitle,
		"thumbnail_url":      certificate.ThumbnailURL,
		"verification_method": certificate.VerificationMethod,
		"authenticity_score": certificate.AuthenticityScore,
		"badge_type":         certificate.BadgeType,
		"status":             certificate.Status,
		"verified_at":        certificate.VerifiedAt,
		"view_count":         certificate.ViewCount,
		"artist": fiber.Map{
			"username":        certificate.User.Username,
			"profile_picture": certificate.User.ProfilePicture,
		},
	})
}

// ToggleCertificateVisibility toggles certificate public/private status
// PUT /api/v1/certificates/:id/visibility
func ToggleCertificateVisibility(c *fiber.Ctx) error {
	certID := c.Params("id")
	userID := c.Locals("userID").(uuid.UUID)

	var certificate models.Certificate
	if err := config.GetDB().Where("id = ? AND user_id = ?", certID, userID).First(&certificate).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{
			"error":   "NOT_FOUND",
			"message": "Certificate not found",
		})
	}

	// Toggle visibility
	newVisibility := !certificate.IsPublic
	if err := config.GetDB().Model(&certificate).Update("is_public", newVisibility).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "UPDATE_FAILED",
			"message": "Failed to update certificate visibility",
		})
	}

	return c.JSON(fiber.Map{
		"success":   true,
		"is_public": newVisibility,
		"message":   "Certificate visibility updated",
	})
}

// UpdateCertificate updates certificate details
// PUT /api/v1/certificates/:id
func UpdateCertificate(c *fiber.Ctx) error {
	certID := c.Params("id")
	userID := c.Locals("userID").(uuid.UUID)

	type UpdateRequest struct {
		ArtworkTitle       string `json:"artwork_title"`
		ArtworkDescription string `json:"artwork_description"`
		IsPublic           *bool  `json:"is_public"`
	}

	var req UpdateRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "INVALID_REQUEST",
			"message": "Invalid request body",
		})
	}

	var certificate models.Certificate
	if err := config.GetDB().Where("id = ? AND user_id = ?", certID, userID).First(&certificate).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{
			"error":   "NOT_FOUND",
			"message": "Certificate not found",
		})
	}

	updates := map[string]any{}
	if req.ArtworkTitle != "" {
		updates["artwork_title"] = req.ArtworkTitle
	}
	if req.ArtworkDescription != "" {
		updates["artwork_description"] = req.ArtworkDescription
	}
	if req.IsPublic != nil {
		updates["is_public"] = *req.IsPublic
	}

	if len(updates) == 0 {
		return c.Status(400).JSON(fiber.Map{
			"error":   "NO_UPDATES",
			"message": "No fields to update",
		})
	}

	if err := config.GetDB().Model(&certificate).Updates(updates).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "UPDATE_FAILED",
			"message": "Failed to update certificate",
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"message": "Certificate updated successfully",
	})
}

// DeleteCertificate soft deletes a certificate
// DELETE /api/v1/certificates/:id
func DeleteCertificate(c *fiber.Ctx) error {
	certID := c.Params("id")
	userID := c.Locals("userID").(uuid.UUID)

	var certificate models.Certificate
	if err := config.GetDB().Where("id = ? AND user_id = ?", certID, userID).First(&certificate).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{
			"error":   "NOT_FOUND",
			"message": "Certificate not found",
		})
	}

	// Soft delete
	if err := config.GetDB().Delete(&certificate).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "DELETE_FAILED",
			"message": "Failed to delete certificate",
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"message": "Certificate deleted successfully",
	})
}
