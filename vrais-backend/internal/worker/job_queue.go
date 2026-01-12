package worker

import (
	"sync"
	"time"

	"github.com/google/uuid"
)

// JobStatus represents the current status of a protection job
type JobStatus string

const (
	JobStatusPending    JobStatus = "pending"
	JobStatusProcessing JobStatus = "processing"
	JobStatusCompleted  JobStatus = "completed"
	JobStatusFailed     JobStatus = "failed"
)

// ProtectionType represents the type of protection to apply
type ProtectionType string

const (
	ProtectionTypeGlaze      ProtectionType = "glaze"
	ProtectionTypeNightshade ProtectionType = "nightshade"
	ProtectionTypeWatermark  ProtectionType = "watermark"
)

// ProtectionJob represents a job in the protection queue
type ProtectionJob struct {
	ID             uuid.UUID      `json:"id"`
	UserID         uuid.UUID      `json:"user_id"`
	CertificateID  *uuid.UUID     `json:"certificate_id,omitempty"`
	ProtectionType ProtectionType `json:"protection_type"`
	InputFilePath  string         `json:"input_file_path"`
	OutputFilePath string         `json:"output_file_path,omitempty"`
	Status         JobStatus      `json:"status"`
	Progress       int            `json:"progress"` // 0-100
	ErrorMessage   string         `json:"error_message,omitempty"`
	CreatedAt      time.Time      `json:"created_at"`
	StartedAt      *time.Time     `json:"started_at,omitempty"`
	CompletedAt    *time.Time     `json:"completed_at,omitempty"`
	Metadata       map[string]any `json:"metadata,omitempty"`
}

// JobQueue manages the protection job queue
type JobQueue struct {
	mu       sync.RWMutex
	jobs     map[uuid.UUID]*ProtectionJob
	queue    chan *ProtectionJob
	workers  int
	shutdown chan struct{}
}

// NewJobQueue creates a new job queue with the specified number of workers
func NewJobQueue(workerCount int) *JobQueue {
	if workerCount < 1 {
		workerCount = 1
	}

	jq := &JobQueue{
		jobs:     make(map[uuid.UUID]*ProtectionJob),
		queue:    make(chan *ProtectionJob, 100), // Buffer up to 100 jobs
		workers:  workerCount,
		shutdown: make(chan struct{}),
	}

	return jq
}

// Start starts the worker goroutines
func (jq *JobQueue) Start() {
	for i := 0; i < jq.workers; i++ {
		go jq.worker(i)
	}
}

// Stop gracefully shuts down the job queue
func (jq *JobQueue) Stop() {
	close(jq.shutdown)
}

// worker is the goroutine that processes jobs
func (jq *JobQueue) worker(id int) {
	for {
		select {
		case job := <-jq.queue:
			jq.processJob(job)
		case <-jq.shutdown:
			return
		}
	}
}

// Submit adds a new job to the queue
func (jq *JobQueue) Submit(userID uuid.UUID, protectionType ProtectionType, inputPath string, metadata map[string]any) (*ProtectionJob, error) {
	job := &ProtectionJob{
		ID:             uuid.New(),
		UserID:         userID,
		ProtectionType: protectionType,
		InputFilePath:  inputPath,
		Status:         JobStatusPending,
		Progress:       0,
		CreatedAt:      time.Now(),
		Metadata:       metadata,
	}

	// Store job
	jq.mu.Lock()
	jq.jobs[job.ID] = job
	jq.mu.Unlock()

	// Submit to queue (non-blocking with buffer)
	select {
	case jq.queue <- job:
		// Job queued successfully
	default:
		// Queue is full
		job.Status = JobStatusFailed
		job.ErrorMessage = "Job queue is full, please try again later"
	}

	return job, nil
}

// GetJob retrieves a job by ID
func (jq *JobQueue) GetJob(jobID uuid.UUID) (*ProtectionJob, bool) {
	jq.mu.RLock()
	defer jq.mu.RUnlock()

	job, exists := jq.jobs[jobID]
	return job, exists
}

// GetUserJobs retrieves all jobs for a user
func (jq *JobQueue) GetUserJobs(userID uuid.UUID) []*ProtectionJob {
	jq.mu.RLock()
	defer jq.mu.RUnlock()

	var userJobs []*ProtectionJob
	for _, job := range jq.jobs {
		if job.UserID == userID {
			userJobs = append(userJobs, job)
		}
	}
	return userJobs
}

// processJob handles the actual job processing
func (jq *JobQueue) processJob(job *ProtectionJob) {
	// Update status to processing
	jq.mu.Lock()
	job.Status = JobStatusProcessing
	now := time.Now()
	job.StartedAt = &now
	jq.mu.Unlock()

	// Process based on protection type
	var err error
	switch job.ProtectionType {
	case ProtectionTypeGlaze:
		err = jq.processGlaze(job)
	case ProtectionTypeNightshade:
		err = jq.processNightshade(job)
	case ProtectionTypeWatermark:
		err = jq.processWatermark(job)
	default:
		err = nil // Unknown type, just complete
	}

	// Update final status
	jq.mu.Lock()
	completedTime := time.Now()
	job.CompletedAt = &completedTime

	if err != nil {
		job.Status = JobStatusFailed
		job.ErrorMessage = err.Error()
	} else {
		job.Status = JobStatusCompleted
		job.Progress = 100
	}
	jq.mu.Unlock()
}

// processGlaze simulates Glaze protection processing
// In production, this would call the actual Glaze binary or API
func (jq *JobQueue) processGlaze(job *ProtectionJob) error {
	// Simulate processing time (Glaze typically takes 2-5 minutes)
	totalSteps := 10
	stepDuration := 500 * time.Millisecond // 5 seconds total for demo

	for i := 1; i <= totalSteps; i++ {
		select {
		case <-jq.shutdown:
			return nil
		case <-time.After(stepDuration):
			jq.mu.Lock()
			job.Progress = (i * 100) / totalSteps
			jq.mu.Unlock()
		}
	}

	// In production:
	// 1. Call Glaze binary: exec.Command("glaze", "--input", job.InputFilePath, "--output", outputPath)
	// 2. Wait for completion
	// 3. Store output path

	// For now, simulate successful completion
	job.OutputFilePath = job.InputFilePath + ".glazed.png"

	return nil
}

// processNightshade simulates Nightshade protection processing
func (jq *JobQueue) processNightshade(job *ProtectionJob) error {
	// Similar to Glaze but with different parameters
	totalSteps := 8
	stepDuration := 600 * time.Millisecond

	for i := 1; i <= totalSteps; i++ {
		select {
		case <-jq.shutdown:
			return nil
		case <-time.After(stepDuration):
			jq.mu.Lock()
			job.Progress = (i * 100) / totalSteps
			jq.mu.Unlock()
		}
	}

	job.OutputFilePath = job.InputFilePath + ".nightshade.png"
	return nil
}

// processWatermark applies invisible watermarking
func (jq *JobQueue) processWatermark(job *ProtectionJob) error {
	// Watermarking is typically faster
	totalSteps := 4
	stepDuration := 250 * time.Millisecond

	for i := 1; i <= totalSteps; i++ {
		select {
		case <-jq.shutdown:
			return nil
		case <-time.After(stepDuration):
			jq.mu.Lock()
			job.Progress = (i * 100) / totalSteps
			jq.mu.Unlock()
		}
	}

	job.OutputFilePath = job.InputFilePath + ".watermarked.png"
	return nil
}

// QueueStats returns current queue statistics
type QueueStats struct {
	TotalJobs      int `json:"total_jobs"`
	PendingJobs    int `json:"pending_jobs"`
	ProcessingJobs int `json:"processing_jobs"`
	CompletedJobs  int `json:"completed_jobs"`
	FailedJobs     int `json:"failed_jobs"`
}

// GetStats returns queue statistics
func (jq *JobQueue) GetStats() QueueStats {
	jq.mu.RLock()
	defer jq.mu.RUnlock()

	stats := QueueStats{
		TotalJobs: len(jq.jobs),
	}

	for _, job := range jq.jobs {
		switch job.Status {
		case JobStatusPending:
			stats.PendingJobs++
		case JobStatusProcessing:
			stats.ProcessingJobs++
		case JobStatusCompleted:
			stats.CompletedJobs++
		case JobStatusFailed:
			stats.FailedJobs++
		}
	}

	return stats
}
