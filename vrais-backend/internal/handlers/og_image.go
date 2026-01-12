package handlers

import (
	"bytes"
	"fmt"
	"image"
	"image/color"
	"image/draw"
	"image/png"

	"github.com/gofiber/fiber/v2"

	"vrais-backend/config"
	"vrais-backend/internal/models"
)

// GenerateOGImage generates an Open Graph image for a certificate
// GET /api/v1/og/:id
func GenerateOGImage(c *fiber.Ctx) error {
	certID := c.Params("id")

	var certificate models.Certificate
	if err := config.GetDB().
		Preload("User").
		First(&certificate, "id = ?", certID).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{
			"error":   "NOT_FOUND",
			"message": "Certificate not found",
		})
	}

	// Create 1200x630 image (standard OG size)
	width, height := 1200, 630
	img := image.NewRGBA(image.Rect(0, 0, width, height))

	// Background gradient (dark blue to purple)
	for y := 0; y < height; y++ {
		ratio := float64(y) / float64(height)
		r := uint8(15 + ratio*20)
		g := uint8(20 + ratio*15)
		b := uint8(40 + ratio*30)
		for x := 0; x < width; x++ {
			img.Set(x, y, color.RGBA{r, g, b, 255})
		}
	}

	// Draw badge circle based on verification method
	badgeColor := getMethodColor(certificate.VerificationMethod)
	drawCircle(img, 600, 200, 80, badgeColor)

	// Draw decorative elements
	drawRect(img, 50, 50, 100, 5, color.RGBA{100, 100, 255, 200})
	drawRect(img, 1050, 50, 100, 5, color.RGBA{100, 100, 255, 200})
	drawRect(img, 50, 575, 100, 5, color.RGBA{100, 100, 255, 200})
	drawRect(img, 1050, 575, 100, 5, color.RGBA{100, 100, 255, 200})

	// Badge icon area (score display)
	scoreText := fmt.Sprintf("%d", certificate.AuthenticityScore)
	drawTextCentered(img, 600, 210, scoreText, color.White)

	// Title area
	drawRect(img, 100, 320, 1000, 2, color.RGBA{255, 255, 255, 100})
	
	// Bottom section
	drawRect(img, 100, 500, 1000, 2, color.RGBA{255, 255, 255, 100})

	// VRAIS branding
	drawTextCentered(img, 600, 580, "VRAIS - "+certificate.VerificationMethod, color.RGBA{200, 200, 200, 255})

	// Encode to PNG
	var buf bytes.Buffer
	if err := png.Encode(&buf, img); err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "IMAGE_GENERATION_FAILED",
			"message": "Failed to generate OG image",
		})
	}

	c.Set("Content-Type", "image/png")
	c.Set("Cache-Control", "public, max-age=86400") // Cache for 1 day
	return c.Send(buf.Bytes())
}

// getMethodColor returns color based on verification method
func getMethodColor(method string) color.RGBA {
	switch method {
	case "layer", "layer_parsing":
		return color.RGBA{0, 120, 255, 255} // Blue
	case "wip", "wip_hashing":
		return color.RGBA{46, 204, 113, 255} // Emerald Green
	case "c2pa":
		return color.RGBA{155, 89, 182, 255} // Amethyst Purple
	default:
		return color.RGBA{100, 100, 100, 255} // Gray
	}
}

// drawCircle draws a filled circle on the image
func drawCircle(img *image.RGBA, cx, cy, r int, col color.RGBA) {
	for y := -r; y <= r; y++ {
		for x := -r; x <= r; x++ {
			if x*x+y*y <= r*r {
				img.Set(cx+x, cy+y, col)
			}
		}
	}
}

// drawRect draws a filled rectangle
func drawRect(img *image.RGBA, x, y, w, h int, col color.Color) {
	rect := image.Rect(x, y, x+w, y+h)
	draw.Draw(img, rect, &image.Uniform{col}, image.Point{}, draw.Src)
}

// drawTextCentered draws simple text (placeholder - real impl would use font rendering)
func drawTextCentered(img *image.RGBA, cx, cy int, text string, col color.Color) {
	// Simple pixel text rendering (for production, use github.com/fogleman/gg)
	// This is a placeholder that just creates a text-like pattern
	textWidth := len(text) * 20
	startX := cx - textWidth/2
	
	for i, char := range text {
		x := startX + i*20
		drawSimpleDigit(img, x, cy, char, col)
	}
}

// drawSimpleDigit draws a simple representation of a digit/char
func drawSimpleDigit(img *image.RGBA, x, y int, char rune, col color.Color) {
	// Simple 5x7 pixel patterns for digits
	patterns := map[rune][]string{
		'0': {"#####", "#   #", "#   #", "#   #", "#   #", "#   #", "#####"},
		'1': {"  #  ", " ##  ", "  #  ", "  #  ", "  #  ", "  #  ", "#####"},
		'2': {"#####", "    #", "    #", "#####", "#    ", "#    ", "#####"},
		'3': {"#####", "    #", "    #", "#####", "    #", "    #", "#####"},
		'4': {"#   #", "#   #", "#   #", "#####", "    #", "    #", "    #"},
		'5': {"#####", "#    ", "#    ", "#####", "    #", "    #", "#####"},
		'6': {"#####", "#    ", "#    ", "#####", "#   #", "#   #", "#####"},
		'7': {"#####", "    #", "    #", "    #", "    #", "    #", "    #"},
		'8': {"#####", "#   #", "#   #", "#####", "#   #", "#   #", "#####"},
		'9': {"#####", "#   #", "#   #", "#####", "    #", "    #", "#####"},
	}

	pattern, ok := patterns[char]
	if !ok {
		return
	}

	scale := 3
	for row, line := range pattern {
		for colIdx, ch := range line {
			if ch == '#' {
				for dy := 0; dy < scale; dy++ {
					for dx := 0; dx < scale; dx++ {
						img.Set(x+colIdx*scale+dx, y-len(pattern)*scale/2+row*scale+dy, col)
					}
				}
			}
		}
	}
}
