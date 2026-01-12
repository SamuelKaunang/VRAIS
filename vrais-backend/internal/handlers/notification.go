package handlers

import (
	"encoding/json"
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/google/uuid"

	"vrais-backend/config"
	"vrais-backend/internal/models"
)

// GetNotifications returns notifications for authenticated user
// GET /api/v1/notifications
func GetNotifications(c *fiber.Ctx) error {
	userID := c.Locals("userID").(uuid.UUID)

	limit := c.QueryInt("limit", 20)
	if limit > 100 {
		limit = 100
	}

	unreadOnly := c.QueryBool("unread_only", false)

	query := config.GetDB().Where("user_id = ?", userID).Order("created_at DESC").Limit(limit)

	if unreadOnly {
		query = query.Where("is_read = ?", false)
	}

	var notifications []models.Notification
	if err := query.Find(&notifications).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "DATABASE_ERROR",
			"message": "Failed to fetch notifications",
		})
	}

	// Get unread count
	var unreadCount int64
	config.GetDB().Model(&models.Notification{}).Where("user_id = ? AND is_read = ?", userID, false).Count(&unreadCount)

	return c.JSON(fiber.Map{
		"success":      true,
		"data":         notifications,
		"unread_count": unreadCount,
	})
}

// MarkNotificationRead marks a notification as read
// PUT /api/v1/notifications/:id/read
func MarkNotificationRead(c *fiber.Ctx) error {
	userID := c.Locals("userID").(uuid.UUID)
	notifID := c.Params("id")

	var notification models.Notification
	if err := config.GetDB().Where("id = ? AND user_id = ?", notifID, userID).First(&notification).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{
			"error":   "NOT_FOUND",
			"message": "Notification not found",
		})
	}

	now := time.Now()
	if err := config.GetDB().Model(&notification).Updates(map[string]any{
		"is_read": true,
		"read_at": now,
	}).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "UPDATE_FAILED",
			"message": "Failed to mark notification as read",
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"message": "Notification marked as read",
	})
}

// MarkAllNotificationsRead marks all notifications as read
// PUT /api/v1/notifications/read-all
func MarkAllNotificationsRead(c *fiber.Ctx) error {
	userID := c.Locals("userID").(uuid.UUID)

	now := time.Now()
	result := config.GetDB().Model(&models.Notification{}).
		Where("user_id = ? AND is_read = ?", userID, false).
		Updates(map[string]any{
			"is_read": true,
			"read_at": now,
		})

	if result.Error != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "UPDATE_FAILED",
			"message": "Failed to mark notifications as read",
		})
	}

	return c.JSON(fiber.Map{
		"success":      true,
		"marked_count": result.RowsAffected,
		"message":      "All notifications marked as read",
	})
}

// DeleteNotification deletes a notification
// DELETE /api/v1/notifications/:id
func DeleteNotification(c *fiber.Ctx) error {
	userID := c.Locals("userID").(uuid.UUID)
	notifID := c.Params("id")

	result := config.GetDB().Where("id = ? AND user_id = ?", notifID, userID).Delete(&models.Notification{})
	if result.Error != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "DELETE_FAILED",
			"message": "Failed to delete notification",
		})
	}

	if result.RowsAffected == 0 {
		return c.Status(404).JSON(fiber.Map{
			"error":   "NOT_FOUND",
			"message": "Notification not found",
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"message": "Notification deleted",
	})
}

// CreateNotification is a helper to create notifications (internal use)
func CreateNotification(userID uuid.UUID, notifType models.NotificationType, title, message string, data map[string]any) error {
	dataJSON, _ := json.Marshal(data)

	notification := models.Notification{
		ID:      uuid.New(),
		UserID:  userID,
		Type:    notifType,
		Title:   title,
		Message: message,
		Data:    string(dataJSON),
	}

	return config.GetDB().Create(&notification).Error
}
