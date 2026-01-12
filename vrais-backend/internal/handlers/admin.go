package handlers

import (
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/google/uuid"

	"vrais-backend/config"
	"vrais-backend/internal/models"
)

// AdminStats represents global platform statistics
type AdminStats struct {
	TotalUsers           int64            `json:"total_users"`
	TotalCertificates    int64            `json:"total_certificates"`
	TotalVerifications   int64            `json:"total_verifications"`
	VerificationsByDay   []DayStat        `json:"verifications_by_day"`
	UsersByRole          map[string]int64 `json:"users_by_role"`
	BadgeDistribution    map[string]int64 `json:"badge_distribution"`
	MethodDistribution   map[string]int64 `json:"method_distribution"`
	AverageScore         float64          `json:"average_score"`
	FlaggedCertificates  int64            `json:"flagged_certificates"`
	BannedUsers          int64            `json:"banned_users"`
}

type DayStat struct {
	Date  string `json:"date"`
	Count int64  `json:"count"`
}

// GetAdminStats returns platform-wide statistics
// GET /api/v1/admin/stats
func GetAdminStats(c *fiber.Ctx) error {
	db := config.GetDB()
	stats := AdminStats{
		UsersByRole:       make(map[string]int64),
		BadgeDistribution: make(map[string]int64),
		MethodDistribution: make(map[string]int64),
	}

	// Total users
	db.Model(&models.User{}).Count(&stats.TotalUsers)

	// Total certificates
	db.Model(&models.Certificate{}).Count(&stats.TotalCertificates)

	// Verifications = Certificates (for now)
	stats.TotalVerifications = stats.TotalCertificates

	// Users by role
	var roleStats []struct {
		Role  string
		Count int64
	}
	db.Model(&models.User{}).Select("role, count(*) as count").Group("role").Scan(&roleStats)
	for _, rs := range roleStats {
		stats.UsersByRole[rs.Role] = rs.Count
	}

	// Badge distribution
	var badgeStats []struct {
		BadgeType string
		Count     int64
	}
	db.Model(&models.Certificate{}).Select("badge_type, count(*) as count").Group("badge_type").Scan(&badgeStats)
	for _, bs := range badgeStats {
		if bs.BadgeType != "" {
			stats.BadgeDistribution[bs.BadgeType] = bs.Count
		}
	}

	// Method distribution
	var methodStats []struct {
		VerificationMethod string
		Count              int64
	}
	db.Model(&models.Certificate{}).Select("verification_method, count(*) as count").Group("verification_method").Scan(&methodStats)
	for _, ms := range methodStats {
		if ms.VerificationMethod != "" {
			stats.MethodDistribution[ms.VerificationMethod] = ms.Count
		}
	}

	// Average score
	var avgScore struct {
		Avg float64
	}
	db.Model(&models.Certificate{}).Select("AVG(authenticity_score) as avg").Scan(&avgScore)
	stats.AverageScore = avgScore.Avg

	// Flagged certificates
	db.Model(&models.Certificate{}).Where("is_flagged = ?", true).Count(&stats.FlaggedCertificates)

	// Banned users
	db.Model(&models.User{}).Where("is_banned = ?", true).Count(&stats.BannedUsers)

	// Verifications by day (last 7 days)
	for i := 6; i >= 0; i-- {
		date := time.Now().AddDate(0, 0, -i)
		dateStr := date.Format("2006-01-02")
		var count int64
		db.Model(&models.Certificate{}).
			Where("DATE(created_at) = ?", dateStr).
			Count(&count)
		stats.VerificationsByDay = append(stats.VerificationsByDay, DayStat{
			Date:  dateStr,
			Count: count,
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data":    stats,
	})
}

// GetAllUsers returns paginated list of all users (admin only)
// GET /api/v1/admin/users
func GetAllUsers(c *fiber.Ctx) error {
	page := c.QueryInt("page", 1)
	limit := c.QueryInt("limit", 20)
	if limit > 100 {
		limit = 100
	}
	offset := (page - 1) * limit

	role := c.Query("role")
	search := c.Query("search")
	banned := c.Query("banned")

	query := config.GetDB().Model(&models.User{})

	if role != "" {
		query = query.Where("role = ?", role)
	}
	if search != "" {
		query = query.Where("username ILIKE ? OR email ILIKE ?", "%"+search+"%", "%"+search+"%")
	}
	if banned == "true" {
		query = query.Where("is_banned = ?", true)
	} else if banned == "false" {
		query = query.Where("is_banned = ?", false)
	}

	var total int64
	query.Count(&total)

	var users []models.User
	if err := query.Offset(offset).Limit(limit).Order("created_at DESC").Find(&users).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "DATABASE_ERROR",
			"message": "Failed to fetch users",
		})
	}

	// Sanitize user data
	sanitizedUsers := make([]fiber.Map, len(users))
	for i, user := range users {
		sanitizedUsers[i] = fiber.Map{
			"id":         user.ID,
			"email":      user.Email,
			"username":   user.Username,
			"full_name":  user.FullName,
			"role":       user.Role,
			"is_banned":  user.IsBanned,
			"is_verified": user.IsVerified,
			"created_at": user.CreatedAt,
		}
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data":    sanitizedUsers,
		"pagination": fiber.Map{
			"page":  page,
			"limit": limit,
			"total": total,
			"pages": (total + int64(limit) - 1) / int64(limit),
		},
	})
}

// BanUser bans or unbans a user
// PUT /api/v1/admin/users/:id/ban
func BanUser(c *fiber.Ctx) error {
	targetUserID := c.Params("id")
	adminID := c.Locals("userID").(uuid.UUID)

	type BanRequest struct {
		Ban    bool   `json:"ban"`
		Reason string `json:"reason"`
	}

	var req BanRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "INVALID_REQUEST",
			"message": "Invalid request body",
		})
	}

	var user models.User
	if err := config.GetDB().First(&user, "id = ?", targetUserID).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{
			"error":   "NOT_FOUND",
			"message": "User not found",
		})
	}

	// Prevent self-ban
	if user.ID == adminID {
		return c.Status(400).JSON(fiber.Map{
			"error":   "SELF_BAN",
			"message": "Cannot ban yourself",
		})
	}

	// Update ban status
	if err := config.GetDB().Model(&user).Updates(map[string]any{
		"is_banned":  req.Ban,
		"ban_reason": req.Reason,
	}).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "UPDATE_FAILED",
			"message": "Failed to update user ban status",
		})
	}

	action := "unbanned"
	if req.Ban {
		action = "banned"
	}

	return c.JSON(fiber.Map{
		"success": true,
		"message": "User " + action + " successfully",
	})
}

// FlagCertificate flags or unflags a certificate
// PUT /api/v1/admin/certificates/:id/flag
func FlagCertificate(c *fiber.Ctx) error {
	certID := c.Params("id")

	type FlagRequest struct {
		Flag   bool   `json:"flag"`
		Reason string `json:"reason"`
	}

	var req FlagRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "INVALID_REQUEST",
			"message": "Invalid request body",
		})
	}

	var certificate models.Certificate
	if err := config.GetDB().First(&certificate, "id = ?", certID).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{
			"error":   "NOT_FOUND",
			"message": "Certificate not found",
		})
	}

	if err := config.GetDB().Model(&certificate).Updates(map[string]any{
		"is_flagged":  req.Flag,
		"flag_reason": req.Reason,
	}).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "UPDATE_FAILED",
			"message": "Failed to update certificate flag status",
		})
	}

	action := "unflagged"
	if req.Flag {
		action = "flagged"
	}

	return c.JSON(fiber.Map{
		"success": true,
		"message": "Certificate " + action + " successfully",
	})
}

// GetFlaggedCertificates returns all flagged certificates
// GET /api/v1/admin/certificates/flagged
func GetFlaggedCertificates(c *fiber.Ctx) error {
	var certificates []models.Certificate
	if err := config.GetDB().
		Preload("User").
		Where("is_flagged = ?", true).
		Order("updated_at DESC").
		Find(&certificates).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "DATABASE_ERROR",
			"message": "Failed to fetch flagged certificates",
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data":    certificates,
		"total":   len(certificates),
	})
}
