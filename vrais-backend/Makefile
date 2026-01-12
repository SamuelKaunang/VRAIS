# VRAIS Backend Makefile
# =====================

.PHONY: help build run test test-unit test-integration test-coverage docker-up docker-down clean

# Default target
help:
	@echo "VRAIS Backend - Available Commands"
	@echo "=================================="
	@echo "  make build          - Build the application"
	@echo "  make run            - Run the application locally"
	@echo "  make test           - Run all tests"
	@echo "  make test-unit      - Run unit tests only"
	@echo "  make test-integration - Run integration tests"
	@echo "  make test-coverage  - Run tests with coverage report"
	@echo "  make docker-up      - Start all services with Docker"
	@echo "  make docker-down    - Stop all Docker services"
	@echo "  make clean          - Clean build artifacts"

# Build the application
build:
	@echo "🔨 Building VRAIS Backend..."
	go build -o bin/vrais-backend ./cmd/main.go
	@echo "✅ Build complete: bin/vrais-backend"

# Run locally (requires .env)
run:
	@echo "🚀 Starting VRAIS Backend..."
	go run ./cmd/main.go

# Run all tests
test:
	@echo "🧪 Running all tests..."
	go test -v ./... -count=1

# Run unit tests only (no network)
test-unit:
	@echo "🧪 Running unit tests..."
	go test -v ./testing/unit/... -count=1

# Run integration/API tests (requires running server)
test-integration:
	@echo "🧪 Running integration tests..."
	go test -v ./testing/integration/... -count=1

# Run tests with coverage
test-coverage:
	@echo "📊 Running tests with coverage..."
	go test -coverprofile=coverage.out ./internal/...
	go tool cover -html=coverage.out -o coverage.html
	@echo "✅ Coverage report: coverage.html"

# Docker commands
docker-up:
	@echo "🐳 Starting Docker services..."
	docker-compose up -d --build
	@echo "✅ Services started. Health check: http://localhost:8080/health"

docker-down:
	@echo "🐳 Stopping Docker services..."
	docker-compose down
	@echo "✅ Services stopped"

docker-logs:
	docker-compose logs -f backend

# Clean build artifacts
clean:
	@echo "🧹 Cleaning..."
	rm -rf bin/
	rm -f coverage.out coverage.html
	@echo "✅ Clean complete"

# Database migrations (future)
migrate-up:
	@echo "⬆️ Running migrations..."
	# TODO: Add migration command

migrate-down:
	@echo "⬇️ Rolling back migrations..."
	# TODO: Add rollback command

# Generate API docs (future)
docs:
	@echo "📚 Generating API documentation..."
	# TODO: Add swagger generation
