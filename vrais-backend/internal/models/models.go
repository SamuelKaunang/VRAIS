package models

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// User represents a platform user (artist)
type User struct {
	ID              uuid.UUID      `gorm:"type:uuid;primaryKey;default:gen_random_uuid()" json:"id"`
	Email           string         `gorm:"uniqueIndex;not null" json:"email"`
	Password        string         `gorm:"not null" json:"-"` // Never expose password
	Username        string         `gorm:"uniqueIndex;not null" json:"username"`
	FullName        string         `json:"full_name"`
	Role            string         `gorm:"default:'artist'" json:"role"` // artist, moderator, admin
	ProfilePicture  string         `json:"profile_picture"`
	Bio             string         `json:"bio"`
	Website         string         `json:"website"`
	IsVerified      bool           `gorm:"default:false" json:"is_verified"`
	IsBanned        bool           `gorm:"default:false" json:"is_banned"`
	BanReason       string         `json:"ban_reason,omitempty"`
	EmailVerifiedAt *time.Time     `json:"email_verified_at"`
	CreatedAt       time.Time      `json:"created_at"`
	UpdatedAt       time.Time      `json:"updated_at"`
	DeletedAt       gorm.DeletedAt `gorm:"index" json:"-"`

	// Relations
	Certificates []Certificate `gorm:"foreignKey:UserID" json:"certificates,omitempty"`
}

// Certificate represents a verified artwork certificate
type Certificate struct {
	ID                 uuid.UUID      `gorm:"type:uuid;primaryKey;default:gen_random_uuid()" json:"id"`
	UserID             uuid.UUID      `gorm:"type:uuid;not null" json:"user_id"`
	User               User           `gorm:"foreignKey:UserID" json:"user,omitempty"`
	
	// Artwork Info
	ArtworkTitle       string         `gorm:"not null" json:"artwork_title"`
	ArtworkDescription string         `json:"artwork_description"`
	FileName           string         `json:"file_name"`
	FileSize           int64          `json:"file_size"` // bytes
	FileFormat         string         `json:"file_format"` // psd, procreate, jpg, png
	ThumbnailURL       string         `json:"thumbnail_url"`
	
	// Verification Data
	VerificationMethod string         `gorm:"not null" json:"verification_method"` // wip, layer, c2pa, combo
	VerificationTier   string         `json:"verification_tier"` // basic, standard, premium, ultimate
	AuthenticityScore  int            `json:"authenticity_score"` // 0-100
	
	// Method-specific data (stored as JSON)
	WIPHashes          string         `gorm:"type:jsonb" json:"wip_hashes,omitempty"`
	LayerData          string         `gorm:"type:jsonb" json:"layer_data,omitempty"`
	C2PAManifest       string         `gorm:"type:jsonb" json:"c2pa_manifest,omitempty"`
	
	// Status
	Status             string         `gorm:"default:'verified'" json:"status"` // verified, pending, rejected, disputed
	BadgeType          string         `json:"badge_type"` // bronze, silver, gold, diamond
	CertificateURL     string         `gorm:"uniqueIndex" json:"certificate_url"`
	
	// Metadata
	IsPublic           bool           `gorm:"default:true" json:"is_public"`
	IsFlagged          bool           `gorm:"default:false" json:"is_flagged"`
	FlagReason         string         `json:"flag_reason,omitempty"`
	ViewCount          int            `gorm:"default:0" json:"view_count"`
	CreatedAt          time.Time      `json:"created_at"`
	VerifiedAt         *time.Time     `json:"verified_at"`
	UpdatedAt          time.Time      `json:"updated_at"`
	DeletedAt          gorm.DeletedAt `gorm:"index" json:"-"`
}

// VerificationLog tracks verification actions for audit
type VerificationLog struct {
	ID            uuid.UUID      `gorm:"type:uuid;primaryKey;default:gen_random_uuid()" json:"id"`
	UserID        uuid.UUID      `gorm:"type:uuid" json:"user_id"`
	CertificateID *uuid.UUID     `gorm:"type:uuid" json:"certificate_id"`
	Action        string         `gorm:"not null" json:"action"` // created, viewed, disputed, verification_complete
	Method        string         `json:"method"`                 // layer, wip, c2pa
	Status        string         `json:"status"`                 // success, failed, pending
	Details       map[string]any `gorm:"type:jsonb;serializer:json" json:"details"`
	ActorIP       string         `json:"actor_ip"`
	CreatedAt     time.Time      `json:"created_at"`
}

// TableName overrides for custom table names
func (User) TableName() string {
	return "users"
}

func (Certificate) TableName() string {
	return "certificates"
}

func (VerificationLog) TableName() string {
	return "verification_logs"
}
