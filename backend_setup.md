# 🚀 Backend Setup Guide - Golang + Fiber

Complete setup guide untuk inisialisasi backend VRAIS dengan struktur folder production-ready.

---

## 📋 Prerequisites

- **Go 1.21+** installed ([download](https://go.dev/dl/))
- **Git** installed
- **PostgreSQL** & **Redis** (via Docker atau lokal)

Check installation:
```bash
go version      # Should show 1.21+
git --version
```

---

## 🏗️ Step 1: Create Project Structure

### Option A: Using PowerShell Script (Windows)

Save dan run file `setup-backend.ps1`:

```powershell
# setup-backend.ps1
$projectName = "humanity-guardian-backend"
$projectPath = "d:\VRAIS\$projectName"

Write-Host "🚀 Creating backend structure for $projectName..." -ForegroundColor Cyan

# Create main directory
New-Item -ItemType Directory -Path $projectPath -Force | Out-Null
Set-Location $projectPath

# Create folder structure
$folders = @(
    "cmd",
    "internal\handlers",
    "internal\services",
    "internal\models",
    "internal\middleware",
    "internal\utils",
    "config",
    "migrations",
    "tests\unit",
    "tests\integration",
    "docs"
)

foreach ($folder in $folders) {
    New-Item -ItemType Directory -Path $folder -Force | Out-Null
    Write-Host "✅ Created: $folder" -ForegroundColor Green
}

Write-Host "`n✨ Folder structure created successfully!" -ForegroundColor Green
Write-Host "📁 Location: $projectPath" -ForegroundColor Yellow
```

**Run:**
```powershell
cd d:\VRAIS
.\setup-backend.ps1
```

---

### Option B: Manual (Cross-platform)

```bash
# Create project directory
mkdir -p humanity-guardian-backend
cd humanity-guardian-backend

# Create folder structure
mkdir -p cmd
mkdir -p internal/{handlers,services,models,middleware,utils}
mkdir -p config
mkdir -p migrations
mkdir -p tests/{unit,integration}
mkdir -p docs

# Verify structure
tree -L 3  # Linux/Mac
# or
Get-ChildItem -Recurse -Directory | Select-Object FullName  # PowerShell
```

---

## 📦 Step 2: Initialize Go Module

```bash
cd humanity-guardian-backend

# Initialize Go module
go mod init github.com/yourusername/humanity-guardian-backend

# Install core dependencies
go get github.com/gofiber/fiber/v2
go get gorm.io/gorm
go get gorm.io/driver/postgres
go get github.com/golang-jwt/jwt/v5
go get github.com/redis/go-redis/v9
go get github.com/joho/godotenv

# Install file processing libraries
go get github.com/oov/psd
go get github.com/corona10/goimagehash

# Install testing
go get github.com/stretchr/testify

# Download dependencies
go mod tidy
```

**Result `go.mod`:**
```go
module github.com/yourusername/humanity-guardian-backend

go 1.21

require (
    github.com/gofiber/fiber/v2 v2.52.0
    gorm.io/gorm v1.25.5
    gorm.io/driver/postgres v1.5.4
    github.com/golang-jwt/jwt/v5 v5.2.0
    github.com/redis/go-redis/v9 v9.4.0
    github.com/joho/godotenv v1.5.1
    github.com/oov/psd v0.0.0-20220121172623-5db5eafcecbb
    github.com/corona10/goimagehash v1.1.0
    github.com/stretchr/testify v1.8.4
)
```

---

## 📄 Step 3: Create Starter Files

### 3.1 - `cmd/main.go` (Entry Point)

```go
package main

import (
    "log"
    "os"

    "github.com/gofiber/fiber/v2"
    "github.com/gofiber/fiber/v2/middleware/cors"
    "github.com/gofiber/fiber/v2/middleware/logger"
    "github.com/joho/godotenv"

    "github.com/yourusername/humanity-guardian-backend/config"
    "github.com/yourusername/humanity-guardian-backend/internal/handlers"
    "github.com/yourusername/humanity-guardian-backend/internal/middleware"
)

func main() {
    // Load environment variables
    if err := godotenv.Load(); err != nil {
        log.Println("Warning: .env file not found")
    }

    // Initialize database
    config.ConnectDB()

    // Create Fiber app
    app := fiber.New(fiber.Config{
        AppName:      "Humanity Guardian API v1.0",
        ServerHeader: "Fiber",
    })

    // Global middleware
    app.Use(logger.New())
    app.Use(cors.New(cors.Config{
        AllowOrigins: os.Getenv("ALLOWED_ORIGINS"),
        AllowHeaders: "Origin, Content-Type, Accept, Authorization",
        AllowMethods: "GET, POST, PUT, DELETE",
    }))

    // Health check
    app.Get("/health", func(c *fiber.Ctx) error {
        return c.JSON(fiber.Map{
            "status":  "healthy",
            "version": "1.0.0",
        })
    })

    // API v1 routes
    v1 := app.Group("/api/v1")

    // Public routes
    v1.Post("/auth/login", handlers.Login)
    v1.Post("/auth/register", handlers.Register)

    // Protected routes
    protected := v1.Group("/", middleware.JWTAuth())
    protected.Post("/verify/layer", handlers.VerifyLayer)
    protected.Get("/certificates/user", handlers.GetUserCertificates)

    // Start server
    port := os.Getenv("PORT")
    if port == "" {
        port = "8080"
    }

    log.Printf("🚀 Server starting on port %s", port)
    if err := app.Listen(":" + port); err != nil {
        log.Fatalf("Failed to start server: %v", err)
    }
}
```

---

### 3.2 - `config/database.go` (Database Config)

```go
package config

import (
    "fmt"
    "log"
    "os"

    "gorm.io/driver/postgres"
    "gorm.io/gorm"
    "gorm.io/gorm/logger"

    "github.com/yourusername/humanity-guardian-backend/internal/models"
)

var DB *gorm.DB

func ConnectDB() {
    dsn := fmt.Sprintf(
        "host=%s user=%s password=%s dbname=%s port=%s sslmode=disable",
        os.Getenv("DB_HOST"),
        os.Getenv("DB_USER"),
        os.Getenv("DB_PASSWORD"),
        os.Getenv("DB_NAME"),
        os.Getenv("DB_PORT"),
    )

    var err error
    DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{
        Logger: logger.Default.LogMode(logger.Info),
    })

    if err != nil {
        log.Fatalf("Failed to connect to database: %v", err)
    }

    log.Println("✅ Database connected successfully")

    // Auto-migrate models
    if err := DB.AutoMigrate(
        &models.User{},
        &models.Certificate{},
    ); err != nil {
        log.Fatalf("Failed to migrate database: %v", err)
    }

    log.Println("✅ Database migration completed")
}
```

---

### 3.3 - `internal/models/user.go` (User Model)

```go
package models

import (
    "time"

    "github.com/google/uuid"
    "gorm.io/gorm"
)

type User struct {
    ID        uuid.UUID `gorm:"type:uuid;primaryKey;default:gen_random_uuid()"`
    Email     string    `gorm:"uniqueIndex;not null"`
    Password  string    `gorm:"not null"`
    Username  string    `gorm:"uniqueIndex;not null"`
    FullName  string
    Role      string    `gorm:"default:'artist'"`
    CreatedAt time.Time
    UpdatedAt time.Time
    DeletedAt gorm.DeletedAt `gorm:"index"`
}

type Certificate struct {
    ID                 uuid.UUID `gorm:"type:uuid;primaryKey;default:gen_random_uuid()"`
    UserID             uuid.UUID `gorm:"type:uuid;not null"`
    User               User      `gorm:"foreignKey:UserID"`
    ArtworkTitle       string    `gorm:"not null"`
    FileName           string
    FileFormat         string
    VerificationMethod string `gorm:"not null"` // wip, layer, c2pa, combo
    AuthenticityScore  int
    Status             string `gorm:"default:'verified'"` // verified, pending, rejected
    BadgeType          string // bronze, silver, gold, diamond
    CertificateURL     string `gorm:"uniqueIndex"`
    CreatedAt          time.Time
    UpdatedAt          time.Time
}
```

---

### 3.4 - `internal/handlers/auth.go` (Auth Handler)

```go
package handlers

import (
    "github.com/gofiber/fiber/v2"
    "github.com/yourusername/humanity-guardian-backend/internal/services"
)

// Login handles user login
func Login(c *fiber.Ctx) error {
    type LoginRequest struct {
        Email    string `json:"email"`
        Password string `json:"password"`
    }

    var req LoginRequest
    if err := c.BodyParser(&req); err != nil {
        return c.Status(400).JSON(fiber.Map{
            "error": "Invalid request body",
        })
    }

    // Call auth service
    token, err := services.AuthenticateUser(req.Email, req.Password)
    if err != nil {
        return c.Status(401).JSON(fiber.Map{
            "error": "Invalid credentials",
        })
    }

    return c.JSON(fiber.Map{
        "token": token,
    })
}

// Register handles user registration
func Register(c *fiber.Ctx) error {
    // TODO: Implement registration logic
    return c.JSON(fiber.Map{
        "message": "Registration endpoint",
    })
}
```

---

### 3.5 - `internal/handlers/verify.go` (Verification Handler)

```go
package handlers

import (
    "github.com/gofiber/fiber/v2"
    "github.com/yourusername/humanity-guardian-backend/internal/services"
)

// VerifyLayer handles layer parsing verification
func VerifyLayer(c *fiber.Ctx) error {
    // Get uploaded file
    file, err := c.FormFile("file")
    if err != nil {
        return c.Status(400).JSON(fiber.Map{
            "error": "No file uploaded",
        })
    }

    // Open file
    src, err := file.Open()
    if err != nil {
        return c.Status(500).JSON(fiber.Map{
            "error": "Failed to open file",
        })
    }
    defer src.Close()

    // Read file content
    fileBytes := make([]byte, file.Size)
    if _, err := src.Read(fileBytes); err != nil {
        return c.Status(500).JSON(fiber.Map{
            "error": "Failed to read file",
        })
    }

    // Call layer parser service
    score, err := services.ParseLayers(fileBytes, file.Filename)
    if err != nil {
        return c.Status(422).JSON(fiber.Map{
            "error": "Layer parsing failed",
            "details": err.Error(),
        })
    }

    return c.JSON(fiber.Map{
        "authenticity_score": score,
        "method": "layer_parsing",
    })
}

// GetUserCertificates returns user's certificates
func GetUserCertificates(c *fiber.Ctx) error {
    // TODO: Implement certificate listing
    return c.JSON(fiber.Map{
        "certificates": []string{},
    })
}
```

---

### 3.6 - `internal/services/layer_parser.go` (Business Logic)

```go
package services

import (
    "errors"
    "strings"
)

// ParseLayers analyzes file layers and returns authenticity score
func ParseLayers(fileData []byte, filename string) (int, error) {
    // Check file extension
    if !strings.HasSuffix(filename, ".psd") {
        return 0, errors.New("only .psd files supported")
    }

    // TODO: Implement actual PSD parsing using github.com/oov/psd
    // This is a placeholder implementation

    // Simulate layer analysis
    score := 85 // Placeholder score

    return score, nil
}
```

---

### 3.7 - `internal/services/auth.go` (Auth Service)

```go
package services

import (
    "errors"
)

// AuthenticateUser validates credentials and returns JWT
func AuthenticateUser(email, password string) (string, error) {
    // TODO: Implement actual authentication
    // 1. Query database for user
    // 2. Compare password hash
    // 3. Generate JWT token

    if email == "" || password == "" {
        return "", errors.New("email and password required")
    }

    // Placeholder token
    token := "jwt_token_placeholder"
    
    return token, nil
}
```

---

### 3.8 - `internal/middleware/auth.go` (JWT Middleware)

```go
package middleware

import (
    "github.com/gofiber/fiber/v2"
)

// JWTAuth validates JWT tokens
func JWTAuth() fiber.Handler {
    return func(c *fiber.Ctx) error {
        // Get token from header
        token := c.Get("Authorization")

        if token == "" {
            return c.Status(401).JSON(fiber.Map{
                "error": "Missing authorization header",
            })
        }

        // TODO: Validate JWT token
        // For now, just pass through

        return c.Next()
    }
}
```

---

### 3.9 - `.env.example` (Environment Template)

```bash
# Server Configuration
PORT=8080
ALLOWED_ORIGINS=http://localhost:3000

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=humanity_guardian

# Redis Configuration
REDIS_URL=redis://localhost:6379

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRY=24h

# File Storage
MAX_FILE_SIZE=104857600  # 100MB in bytes

# External APIs
CLOUDINARY_URL=cloudinary://your_api_key:your_api_secret@your_cloud_name
```

---

### 3.10 - `.gitignore`

```
# Binaries
*.exe
*.exe~
*.dll
*.so
*.dylib
*.test
*.out

# Build output
/bin/
/dist/

# Environment files
.env
.env.local
.env.production

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Dependencies
/vendor/

# Logs
*.log
```

---

## ▶️ Step 4: Run the Backend

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your actual database credentials
# (Use VSCode, nano, or any text editor)

# Run the application
go run cmd/main.go

# Or build and run
go build -o bin/backend cmd/main.go
./bin/backend  # Windows: .\bin\backend.exe
```

**Expected Output:**
```
✅ Database connected successfully
✅ Database migration completed
🚀 Server starting on port 8080
```

**Test:**
```bash
curl http://localhost:8080/health
```

**Response:**
```json
{
  "status": "healthy",
  "version": "1.0.0"
}
```

---

## 🧪 Step 5: Test the Structure

```bash
# Test file upload endpoint
curl -X POST http://localhost:8080/api/v1/verify/layer \
  -H "Authorization: Bearer test_token" \
  -F "file=@/path/to/artwork.psd"
```

---

## 📚 Next Steps

1. **Implement actual PSD parsing** in `internal/services/layer_parser.go`
2. **Add JWT generation/validation** in `internal/services/auth.go` & `internal/middleware/auth.go`
3. **Create database migrations** in `migrations/` folder
4. **Add unit tests** in `tests/unit/`
5. **Add integration tests** in `tests/integration/`

---

## 🗂️ Final Folder Structure

```
humanity-guardian-backend/
├── cmd/
│   └── main.go                    ✅ Entry point
├── internal/
│   ├── handlers/
│   │   ├── auth.go                ✅ Auth endpoints
│   │   └── verify.go              ✅ Verification endpoints
│   ├── services/
│   │   ├── auth.go                ✅ Auth business logic
│   │   └── layer_parser.go        ✅ Layer parsing logic
│   ├── models/
│   │   └── user.go                ✅ Database models
│   ├── middleware/
│   │   └── auth.go                ✅ JWT middleware
│   └── utils/
├── config/
│   └── database.go                ✅ DB configuration
├── migrations/                    📁 SQL migrations (empty)
├── tests/
│   ├── unit/                      📁 Unit tests (empty)
│   └── integration/               📁 Integration tests (empty)
├── docs/                          📁 Documentation (empty)
├── .env.example                   ✅ Environment template
├── .gitignore                     ✅ Git ignore rules
├── go.mod                         ✅ Go dependencies
└── go.sum                         ✅ Dependency hashes
```

---

**🎉 Setup Complete! Backend siap untuk development.**

Next: Implement business logic di `internal/services/` sesuai Trinity of Authenticity specification.
