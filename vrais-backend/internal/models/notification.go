package models

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// NotificationType defines the type of notification
type NotificationType string

const (
	NotificationVerificationComplete NotificationType = "verification_complete"
	NotificationBadgeEarned          NotificationType = "badge_earned"
	NotificationCertificateViewed    NotificationType = "certificate_viewed"
	NotificationProfileViewed        NotificationType = "profile_viewed"
	NotificationSystemAlert          NotificationType = "system_alert"
)

// Notification represents a user notification
type Notification struct {
	ID        uuid.UUID        `gorm:"type:uuid;primary_key" json:"id"`
	UserID    uuid.UUID        `gorm:"type:uuid;index" json:"user_id"`
	Type      NotificationType `gorm:"type:varchar(50)" json:"type"`
	Title     string           `gorm:"type:varchar(255)" json:"title"`
	Message   string           `gorm:"type:text" json:"message"`
	Data      string           `gorm:"type:jsonb" json:"data"` // JSON metadata
	IsRead    bool             `gorm:"default:false" json:"is_read"`
	ReadAt    *time.Time       `json:"read_at,omitempty"`
	CreatedAt time.Time        `json:"created_at"`
	UpdatedAt time.Time        `json:"updated_at"`
	DeletedAt gorm.DeletedAt   `gorm:"index" json:"-"`

	// Relations
	User User `gorm:"foreignKey:UserID" json:"-"`
}

func (n *Notification) BeforeCreate(tx *gorm.DB) error {
	if n.ID == uuid.Nil {
		n.ID = uuid.New()
	}
	return nil
}
