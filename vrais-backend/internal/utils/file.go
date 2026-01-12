package utils

import (
	"crypto/sha256"
	"encoding/hex"
	"io"
	"mime/multipart"
	"os"
	"path/filepath"
	"time"

	"github.com/google/uuid"
)

// FileHash represents a hash of a file with metadata
type FileHash struct {
	Hash      string    `json:"hash"`
	Filename  string    `json:"filename"`
	Size      int64     `json:"size"`
	Timestamp time.Time `json:"timestamp"`
}

// HashFile calculates SHA-256 hash of a file
func HashFile(file *multipart.FileHeader) (*FileHash, error) {
	src, err := file.Open()
	if err != nil {
		return nil, err
	}
	defer src.Close()

	hasher := sha256.New()
	if _, err := io.Copy(hasher, src); err != nil {
		return nil, err
	}

	return &FileHash{
		Hash:      hex.EncodeToString(hasher.Sum(nil)),
		Filename:  file.Filename,
		Size:      file.Size,
		Timestamp: time.Now(),
	}, nil
}

// HashBytes calculates SHA-256 hash of byte slice
func HashBytes(data []byte) string {
	hasher := sha256.New()
	hasher.Write(data)
	return hex.EncodeToString(hasher.Sum(nil))
}

// SaveUploadedFile saves an uploaded file to the storage directory
func SaveUploadedFile(file *multipart.FileHeader, subDir string) (string, error) {
	storageDir := os.Getenv("STORAGE_PATH")
	if storageDir == "" {
		storageDir = "./uploads"
	}

	// Create directory structure
	fullDir := filepath.Join(storageDir, subDir)
	if err := os.MkdirAll(fullDir, 0755); err != nil {
		return "", err
	}

	// Generate unique filename
	ext := filepath.Ext(file.Filename)
	uniqueName := uuid.New().String() + ext
	fullPath := filepath.Join(fullDir, uniqueName)

	// Open source file
	src, err := file.Open()
	if err != nil {
		return "", err
	}
	defer src.Close()

	// Create destination file
	dst, err := os.Create(fullPath)
	if err != nil {
		return "", err
	}
	defer dst.Close()

	// Copy content
	if _, err := io.Copy(dst, src); err != nil {
		return "", err
	}

	return fullPath, nil
}

// ReadFileBytes reads all bytes from multipart file
func ReadFileBytes(file *multipart.FileHeader) ([]byte, error) {
	src, err := file.Open()
	if err != nil {
		return nil, err
	}
	defer src.Close()

	return io.ReadAll(src)
}

// GetFileExtension returns lowercase file extension
func GetFileExtension(filename string) string {
	return filepath.Ext(filename)
}
