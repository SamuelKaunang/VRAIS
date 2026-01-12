package handlers

import (
	"github.com/gofiber/fiber/v2"
	"vrais-backend/internal/services"
)

// Login handles user authentication
func Login(c *fiber.Ctx) error {
	type LoginRequest struct {
		Email    string `json:"email"`
		Password string `json:"password"`
	}

	var req LoginRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "INVALID_REQUEST",
			"message": "Invalid request body",
		})
	}

	if req.Email == "" || req.Password == "" {
		return c.Status(400).JSON(fiber.Map{
			"error":   "MISSING_FIELDS",
			"message": "Email and password are required",
		})
	}

	// Authenticate user
	token, user, err := services.AuthenticateUser(req.Email, req.Password)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{
			"error":   "INVALID_CREDENTIALS",
			"message": "Invalid email or password",
		})
	}

	return c.JSON(fiber.Map{
		"access_token": token,
		"user": fiber.Map{
			"id":       user.ID,
			"email":    user.Email,
			"username": user.Username,
			"role":     user.Role,
		},
	})
}

// Register handles user registration
func Register(c *fiber.Ctx) error {
	type RegisterRequest struct {
		Email    string `json:"email"`
		Password string `json:"password"`
		Username string `json:"username"`
		FullName string `json:"full_name"`
	}

	var req RegisterRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "INVALID_REQUEST",
			"message": "Invalid request body",
		})
	}

	// Validate required fields
	if req.Email == "" || req.Password == "" || req.Username == "" {
		return c.Status(400).JSON(fiber.Map{
			"error":   "MISSING_FIELDS",
			"message": "Email, password, and username are required",
		})
	}

	// Create user
	user, err := services.CreateUser(req.Email, req.Password, req.Username, req.FullName)
	if err != nil {
		return c.Status(409).JSON(fiber.Map{
			"error":   "USER_EXISTS",
			"message": err.Error(),
		})
	}

	return c.Status(201).JSON(fiber.Map{
		"message": "User registered successfully",
		"user": fiber.Map{
			"id":       user.ID,
			"email":    user.Email,
			"username": user.Username,
		},
	})
}

// RefreshToken handles JWT token refresh
func RefreshToken(c *fiber.Ctx) error {
	type RefreshRequest struct {
		RefreshToken string `json:"refresh_token"`
	}

	var req RefreshRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "INVALID_REQUEST",
			"message": "Invalid request body",
		})
	}

	if req.RefreshToken == "" {
		return c.Status(400).JSON(fiber.Map{
			"error":   "MISSING_TOKEN",
			"message": "Refresh token is required",
		})
	}

	// Validate refresh token and get new access token
	newToken, user, err := services.RefreshAccessToken(req.RefreshToken)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{
			"error":   "INVALID_TOKEN",
			"message": "Invalid or expired refresh token",
		})
	}

	return c.JSON(fiber.Map{
		"access_token": newToken,
		"user": fiber.Map{
			"id":       user.ID,
			"email":    user.Email,
			"username": user.Username,
			"role":     user.Role,
		},
	})
}

// Logout handles user logout (invalidate token)
func Logout(c *fiber.Ctx) error {
	// In a stateless JWT system, logout is handled client-side
	// For enhanced security, we can blacklist the token in Redis
	token := c.Get("Authorization")
	if token != "" {
		// TODO: Add token to Redis blacklist with TTL
	}

	return c.JSON(fiber.Map{
		"success": true,
		"message": "Logged out successfully",
	})
}

// ChangePassword handles password change for authenticated users
func ChangePassword(c *fiber.Ctx) error {
	type ChangePasswordRequest struct {
		CurrentPassword string `json:"current_password"`
		NewPassword     string `json:"new_password"`
	}

	var req ChangePasswordRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "INVALID_REQUEST",
			"message": "Invalid request body",
		})
	}

	if req.CurrentPassword == "" || req.NewPassword == "" {
		return c.Status(400).JSON(fiber.Map{
			"error":   "MISSING_FIELDS",
			"message": "Current password and new password are required",
		})
	}

	if len(req.NewPassword) < 6 {
		return c.Status(400).JSON(fiber.Map{
			"error":   "WEAK_PASSWORD",
			"message": "New password must be at least 6 characters",
		})
	}

	userID := c.Locals("userID")
	if userID == nil {
		return c.Status(401).JSON(fiber.Map{
			"error":   "UNAUTHORIZED",
			"message": "User not authenticated",
		})
	}

	err := services.ChangeUserPassword(userID.(interface{ String() string }).String(), req.CurrentPassword, req.NewPassword)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "PASSWORD_CHANGE_FAILED",
			"message": err.Error(),
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"message": "Password changed successfully",
	})
}
