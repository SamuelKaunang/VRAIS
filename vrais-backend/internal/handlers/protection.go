package handlers

import (
	"github.com/gofiber/fiber/v2"
	"github.com/google/uuid"

	"vrais-backend/internal/worker"
)

// Global job queue instance (should be initialized in main.go)
var ProtectionQueue *worker.JobQueue

// InitProtectionQueue initializes the global protection queue
func InitProtectionQueue(workerCount int) {
	ProtectionQueue = worker.NewJobQueue(workerCount)
	ProtectionQueue.Start()
}

// SubmitProtectionRequest represents the request body for protection submission
type SubmitProtectionRequest struct {
	CertificateID  string `json:"certificate_id"`
	ProtectionType string `json:"protection_type"` // glaze, nightshade, watermark
	FilePath       string `json:"file_path,omitempty"`
}

// SubmitProtectionJob submits a new protection job to the queue
// POST /api/v1/protection/submit
func SubmitProtectionJob(c *fiber.Ctx) error {
	userID := c.Locals("userID").(uuid.UUID)

	var req SubmitProtectionRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "INVALID_INPUT",
			"message": "Invalid request body",
		})
	}

	// Validate protection type
	var protType worker.ProtectionType
	switch req.ProtectionType {
	case "glaze", "":
		protType = worker.ProtectionTypeGlaze
	case "nightshade":
		protType = worker.ProtectionTypeNightshade
	case "watermark":
		protType = worker.ProtectionTypeWatermark
	default:
		return c.Status(400).JSON(fiber.Map{
			"error":   "INVALID_PROTECTION_TYPE",
			"message": "Valid types: glaze, nightshade, watermark",
		})
	}

	// Build metadata
	metadata := map[string]any{}
	if req.CertificateID != "" {
		metadata["certificate_id"] = req.CertificateID
	}

	// Submit job to queue
	job, err := ProtectionQueue.Submit(userID, protType, req.FilePath, metadata)
	if err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error":   "QUEUE_ERROR",
			"message": "Failed to submit protection job",
		})
	}

	return c.Status(202).JSON(fiber.Map{
		"success": true,
		"message": "Protection job submitted",
		"data": fiber.Map{
			"job_id":          job.ID,
			"status":          job.Status,
			"protection_type": job.ProtectionType,
			"created_at":      job.CreatedAt,
		},
	})
}

// GetProtectionJobStatus retrieves the status of a protection job
// GET /api/v1/protection/status/:jobId
func GetProtectionJobStatus(c *fiber.Ctx) error {
	userID := c.Locals("userID").(uuid.UUID)
	jobIDStr := c.Params("jobId")

	jobID, err := uuid.Parse(jobIDStr)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "INVALID_JOB_ID",
			"message": "Invalid job ID format",
		})
	}

	job, exists := ProtectionQueue.GetJob(jobID)
	if !exists {
		return c.Status(404).JSON(fiber.Map{
			"error":   "JOB_NOT_FOUND",
			"message": "Protection job not found",
		})
	}

	// Verify ownership
	if job.UserID != userID {
		return c.Status(403).JSON(fiber.Map{
			"error":   "FORBIDDEN",
			"message": "You do not have access to this job",
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data": fiber.Map{
			"job_id":          job.ID,
			"status":          job.Status,
			"progress":        job.Progress,
			"protection_type": job.ProtectionType,
			"output_file":     job.OutputFilePath,
			"error_message":   job.ErrorMessage,
			"created_at":      job.CreatedAt,
			"started_at":      job.StartedAt,
			"completed_at":    job.CompletedAt,
		},
	})
}

// GetUserProtectionJobs retrieves all protection jobs for the current user
// GET /api/v1/protection/jobs
func GetUserProtectionJobs(c *fiber.Ctx) error {
	userID := c.Locals("userID").(uuid.UUID)

	jobs := ProtectionQueue.GetUserJobs(userID)

	// Transform to response format
	jobList := make([]fiber.Map, len(jobs))
	for i, job := range jobs {
		jobList[i] = fiber.Map{
			"job_id":          job.ID,
			"status":          job.Status,
			"progress":        job.Progress,
			"protection_type": job.ProtectionType,
			"created_at":      job.CreatedAt,
			"completed_at":    job.CompletedAt,
		}
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data":    jobList,
		"count":   len(jobs),
	})
}

// GetProtectionQueueStats retrieves queue statistics (admin endpoint)
// GET /api/v1/protection/stats
func GetProtectionQueueStats(c *fiber.Ctx) error {
	stats := ProtectionQueue.GetStats()

	return c.JSON(fiber.Map{
		"success": true,
		"data":    stats,
	})
}

// ToggleGlazeProtection toggles Glaze protection for a user's profile/certificates
// POST /api/v1/protection/toggle
func ToggleGlazeProtection(c *fiber.Ctx) error {
	userID := c.Locals("userID").(uuid.UUID)

	type ToggleRequest struct {
		Enabled       bool   `json:"enabled"`
		CertificateID string `json:"certificate_id,omitempty"` // Optional: specific certificate
	}

	var req ToggleRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error":   "INVALID_INPUT",
			"message": "Invalid request body",
		})
	}

	// In production, this would:
	// 1. Update user preference in database
	// 2. If enabled, queue protection jobs for unprotected artworks
	// 3. Track protection status per certificate

	// For now, return success and the new state
	return c.JSON(fiber.Map{
		"success": true,
		"message": "Protection preference updated",
		"data": fiber.Map{
			"user_id":        userID,
			"glaze_enabled":  req.Enabled,
			"certificate_id": req.CertificateID,
		},
	})
}
