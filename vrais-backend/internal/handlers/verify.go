package handlers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/google/uuid"
	"vrais-backend/internal/services"
)

// VerifyLayer handles Layer Parsing verification (Method B)
// POST /api/v1/verify/layer
// Form fields: file (required), title (optional)
func VerifyLayer(c *fiber.Ctx) error {
	// Get uploaded file
	file, err := c.FormFile("file")
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "NO_FILE",
			"message": "No file uploaded. Please upload a .psd, .procreate, or .clip file.",
		})
	}

	// Validate file size (max 100MB)
	if file.Size > 100*1024*1024 {
		return c.Status(400).JSON(fiber.Map{
			"error":   "FILE_TOO_LARGE",
			"message": "File size exceeds 100MB limit",
		})
	}

	// Get artwork title from form
	title := c.FormValue("title", "Untitled Artwork")

	// Get user ID from context (set by JWT middleware)
	userID := c.Locals("userID").(uuid.UUID)

	// Call layer parser service
	result, err := services.VerifyWithLayerParsing(file, title, userID)
	if err != nil {
		return c.Status(422).JSON(fiber.Map{
			"error":   "VERIFICATION_FAILED",
			"message": err.Error(),
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data":    result,
	})
}

// VerifyWIP handles WIP Hashing verification (Method A)
// POST /api/v1/verify/wip
// Form fields: sketch (required), flat_color (required), final (required), title (optional)
func VerifyWIP(c *fiber.Ctx) error {
	// Get 3 WIP files
	sketch, err := c.FormFile("sketch")
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "MISSING_FILE",
			"message": "Sketch file is required",
		})
	}

	flatColor, err := c.FormFile("flat_color")
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "MISSING_FILE",
			"message": "Flat color file is required",
		})
	}

	final, err := c.FormFile("final")
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "MISSING_FILE",
			"message": "Final file is required",
		})
	}

	title := c.FormValue("title", "Untitled Artwork")
	userID := c.Locals("userID").(uuid.UUID)

	// Call WIP hashing service
	result, err := services.VerifyWithWIPHashing(sketch, flatColor, final, title, userID)
	if err != nil {
		return c.Status(422).JSON(fiber.Map{
			"error":   "VERIFICATION_FAILED",
			"message": err.Error(),
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data":    result,
	})
}

// VerifyC2PA handles C2PA Standard verification (Method C)
// POST /api/v1/verify/c2pa
// Form fields: file (required), title (optional)
func VerifyC2PA(c *fiber.Ctx) error {
	file, err := c.FormFile("file")
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "NO_FILE",
			"message": "No file uploaded",
		})
	}

	title := c.FormValue("title", "Untitled Artwork")
	userID := c.Locals("userID").(uuid.UUID)

	// Call C2PA verification service
	result, err := services.VerifyWithC2PA(file, title, userID)
	if err != nil {
		return c.Status(422).JSON(fiber.Map{
			"error":   "VERIFICATION_FAILED",
			"message": err.Error(),
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data":    result,
	})
}
