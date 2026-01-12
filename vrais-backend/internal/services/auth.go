package services

import (
	"errors"
	"os"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
	"golang.org/x/crypto/bcrypt"

	"vrais-backend/config"
	"vrais-backend/internal/models"
)

// AuthenticateUser validates credentials and returns JWT + user
func AuthenticateUser(email, password string) (string, *models.User, error) {
	var user models.User
	result := config.GetDB().Where("email = ?", email).First(&user)

	if result.Error != nil {
		return "", nil, errors.New("user not found")
	}

	// Compare password
	if err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(password)); err != nil {
		return "", nil, errors.New("invalid password")
	}

	// Generate JWT
	token, err := GenerateJWT(user.ID, user.Email, user.Role)
	if err != nil {
		return "", nil, err
	}

	return token, &user, nil
}

// CreateUser registers a new user
func CreateUser(email, password, username, fullName string) (*models.User, error) {
	// Check if user exists
	var existing models.User
	if result := config.GetDB().Where("email = ? OR username = ?", email, username).First(&existing); result.Error == nil {
		return nil, errors.New("user with this email or username already exists")
	}

	// Hash password
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return nil, errors.New("failed to hash password")
	}

	user := models.User{
		ID:       uuid.New(),
		Email:    email,
		Password: string(hashedPassword),
		Username: username,
		FullName: fullName,
		Role:     "artist",
	}

	if err := config.GetDB().Create(&user).Error; err != nil {
		return nil, errors.New("failed to create user")
	}

	return &user, nil
}

// GenerateJWT creates a new JWT token
func GenerateJWT(userID uuid.UUID, email, role string) (string, error) {
	secret := os.Getenv("JWT_SECRET")
	if secret == "" {
		secret = "default-secret-change-in-production"
	}

	claims := jwt.MapClaims{
		"user_id": userID.String(),
		"email":   email,
		"role":    role,
		"exp":     time.Now().Add(24 * time.Hour).Unix(),
		"iat":     time.Now().Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(secret))
}

// ValidateJWT validates and parses JWT token
func ValidateJWT(tokenString string) (*jwt.MapClaims, error) {
	secret := os.Getenv("JWT_SECRET")
	if secret == "" {
		secret = "default-secret-change-in-production"
	}

	token, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, errors.New("unexpected signing method")
		}
		return []byte(secret), nil
	})

	if err != nil {
		return nil, err
	}

	if claims, ok := token.Claims.(jwt.MapClaims); ok && token.Valid {
		return &claims, nil
	}

	return nil, errors.New("invalid token")
}

// RefreshAccessToken validates refresh token and issues new access token
func RefreshAccessToken(refreshToken string) (string, *models.User, error) {
	// Validate the refresh token (same as access token for now)
	claims, err := ValidateJWT(refreshToken)
	if err != nil {
		return "", nil, errors.New("invalid refresh token")
	}

	// Get user ID from claims
	userIDStr, ok := (*claims)["user_id"].(string)
	if !ok {
		return "", nil, errors.New("invalid token claims")
	}

	userID, err := uuid.Parse(userIDStr)
	if err != nil {
		return "", nil, errors.New("invalid user ID in token")
	}

	// Get user from database
	var user models.User
	if err := config.GetDB().First(&user, "id = ?", userID).Error; err != nil {
		return "", nil, errors.New("user not found")
	}

	// Generate new access token
	newToken, err := GenerateJWT(user.ID, user.Email, user.Role)
	if err != nil {
		return "", nil, err
	}

	return newToken, &user, nil
}

// ChangeUserPassword changes user password
func ChangeUserPassword(userIDStr, currentPassword, newPassword string) error {
	userID, err := uuid.Parse(userIDStr)
	if err != nil {
		return errors.New("invalid user ID")
	}

	var user models.User
	if err := config.GetDB().First(&user, "id = ?", userID).Error; err != nil {
		return errors.New("user not found")
	}

	// Verify current password
	if err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(currentPassword)); err != nil {
		return errors.New("current password is incorrect")
	}

	// Hash new password
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(newPassword), bcrypt.DefaultCost)
	if err != nil {
		return errors.New("failed to hash new password")
	}

	// Update password
	if err := config.GetDB().Model(&user).Update("password", string(hashedPassword)).Error; err != nil {
		return errors.New("failed to update password")
	}

	return nil
}

// GenerateRefreshToken creates a longer-lived refresh token
func GenerateRefreshToken(userID uuid.UUID, email, role string) (string, error) {
	secret := os.Getenv("JWT_SECRET")
	if secret == "" {
		secret = "default-secret-change-in-production"
	}

	claims := jwt.MapClaims{
		"user_id": userID.String(),
		"email":   email,
		"role":    role,
		"type":    "refresh",
		"exp":     time.Now().Add(7 * 24 * time.Hour).Unix(), // 7 days
		"iat":     time.Now().Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(secret))
}
