package middleware

import (
	"github.com/gofiber/fiber/v2"
)

// AdminAuth middleware checks if user has admin role
func AdminAuth() fiber.Handler {
	return func(c *fiber.Ctx) error {
		role := c.Locals("role")
		if role == nil || role.(string) != "admin" {
			return c.Status(403).JSON(fiber.Map{
				"error":   "FORBIDDEN",
				"message": "Admin access required",
			})
		}
		return c.Next()
	}
}
