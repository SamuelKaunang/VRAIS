package middleware

import (
	"strings"

	"github.com/gofiber/fiber/v2"
	"github.com/google/uuid"
	"vrais-backend/internal/services"
)

// JWTAuth validates JWT tokens in Authorization header
func JWTAuth() fiber.Handler {
	return func(c *fiber.Ctx) error {
		// Get Authorization header
		authHeader := c.Get("Authorization")

		if authHeader == "" {
			return c.Status(401).JSON(fiber.Map{
				"error":   "MISSING_TOKEN",
				"message": "Authorization header is required",
			})
		}

		// Check Bearer prefix
		parts := strings.Split(authHeader, " ")
		if len(parts) != 2 || parts[0] != "Bearer" {
			return c.Status(401).JSON(fiber.Map{
				"error":   "INVALID_FORMAT",
				"message": "Authorization header must be: Bearer <token>",
			})
		}

		tokenString := parts[1]

		// Validate token
		claims, err := services.ValidateJWT(tokenString)
		if err != nil {
			return c.Status(401).JSON(fiber.Map{
				"error":   "INVALID_TOKEN",
				"message": "Token is invalid or expired",
			})
		}

		// Extract user info from claims
		userIDStr := (*claims)["user_id"].(string)
		userID, err := uuid.Parse(userIDStr)
		if err != nil {
			return c.Status(401).JSON(fiber.Map{
				"error":   "INVALID_USER",
				"message": "Invalid user ID in token",
			})
		}

		// Store user info in context
		c.Locals("userID", userID)
		c.Locals("email", (*claims)["email"])
		c.Locals("role", (*claims)["role"])

		return c.Next()
	}
}

// RoleAuth checks if user has required role
func RoleAuth(allowedRoles ...string) fiber.Handler {
	return func(c *fiber.Ctx) error {
		role := c.Locals("role").(string)

		for _, allowed := range allowedRoles {
			if role == allowed {
				return c.Next()
			}
		}

		return c.Status(403).JSON(fiber.Map{
			"error":   "FORBIDDEN",
			"message": "You don't have permission to access this resource",
		})
	}
}
