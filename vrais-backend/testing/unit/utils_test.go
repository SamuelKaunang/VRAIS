package unit

import (
	"testing"

	"vrais-backend/internal/utils"
)

func TestHashBytes(t *testing.T) {
	tests := []struct {
		name    string
		input   []byte
		wantLen int
	}{
		{
			name:    "Empty input",
			input:   []byte{},
			wantLen: 64, // SHA-256 produces 64 hex characters
		},
		{
			name:    "Simple string",
			input:   []byte("hello world"),
			wantLen: 64,
		},
		{
			name:    "Binary data",
			input:   []byte{0x00, 0x01, 0x02, 0x03},
			wantLen: 64,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			hash := utils.HashBytes(tt.input)
			if len(hash) != tt.wantLen {
				t.Errorf("HashBytes() length = %v, want %v", len(hash), tt.wantLen)
			}
		})
	}
}

func TestHashBytesConsistency(t *testing.T) {
	input := []byte("consistent input")

	hash1 := utils.HashBytes(input)
	hash2 := utils.HashBytes(input)

	if hash1 != hash2 {
		t.Errorf("HashBytes() not consistent: %s != %s", hash1, hash2)
	}
}

func TestHashBytesDifferentInputs(t *testing.T) {
	input1 := []byte("input one")
	input2 := []byte("input two")

	hash1 := utils.HashBytes(input1)
	hash2 := utils.HashBytes(input2)

	if hash1 == hash2 {
		t.Error("HashBytes() should produce different hashes for different inputs")
	}
}

func TestGetFileExtension(t *testing.T) {
	tests := []struct {
		filename string
		expected string
	}{
		{"file.psd", ".psd"},
		{"artwork.procreate", ".procreate"},
		{"image.PNG", ".PNG"},
		{"noextension", ""},
		{"multiple.dots.jpg", ".jpg"},
	}

	for _, tt := range tests {
		t.Run(tt.filename, func(t *testing.T) {
			ext := utils.GetFileExtension(tt.filename)
			if ext != tt.expected {
				t.Errorf("GetFileExtension(%s) = %v, want %v", tt.filename, ext, tt.expected)
			}
		})
	}
}

func TestDetermineLayerBadge(t *testing.T) {
	tests := []struct {
		name     string
		score    int
		expected string
	}{
		{"High score", 90, "silver"},
		{"Medium score", 70, "bronze"},
		{"Low score", 50, "none"},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			analysis := &utils.PSDAnalysis{AuthenticityScore: tt.score}
			badge := utils.DetermineLayerBadge(analysis)
			if badge != tt.expected {
				t.Errorf("DetermineLayerBadge() = %v, expected %v", badge, tt.expected)
			}
		})
	}
}
