package main

import (
	"log"
	"os"
	"strconv"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"
	"github.com/joho/godotenv"

	"vrais-backend/config"
	"vrais-backend/internal/handlers"
	"vrais-backend/internal/middleware"
)

func main() {
	// Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("Warning: .env file not found, using system env")
	}

	// Initialize database
	config.ConnectDB()

	// Initialize Redis for rate limiting
	if err := middleware.InitRedis(); err != nil {
		log.Println("Warning: Redis not available, rate limiting disabled")
	} else {
		log.Println("✅ Redis connected for rate limiting")
	}

	// Initialize Protection Queue for Glaze/Nightshade processing
	workerCount := 2 // Default workers
	if wc := os.Getenv("PROTECTION_WORKERS"); wc != "" {
		if parsed, err := strconv.Atoi(wc); err == nil && parsed > 0 {
			workerCount = parsed
		}
	}
	handlers.InitProtectionQueue(workerCount)
	log.Printf("✅ Protection queue started with %d workers", workerCount)

	// Create Fiber app
	app := fiber.New(fiber.Config{
		AppName:      "VRAIS API v1.0",
		ServerHeader: "Fiber",
		BodyLimit:    100 * 1024 * 1024, // 100MB
	})

	// Global middleware
	app.Use(logger.New())
	app.Use(cors.New(cors.Config{
		AllowOrigins: os.Getenv("ALLOWED_ORIGINS"),
		AllowHeaders: "Origin, Content-Type, Accept, Authorization",
		AllowMethods: "GET, POST, PUT, DELETE, OPTIONS",
	}))

	// Health check
	app.Get("/health", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"status":  "healthy",
			"service": "vrais-backend",
			"version": "1.0.0",
		})
	})

	// API v1 routes
	v1 := app.Group("/api/v1")

	// Auth routes (public with rate limiting)
	auth := v1.Group("/auth")
	auth.Post("/login", middleware.AuthRateLimiter(), handlers.Login)
	auth.Post("/register", middleware.AuthRateLimiter(), handlers.Register)
	auth.Post("/refresh", handlers.RefreshToken)

	// Protected routes
	protected := v1.Group("/", middleware.JWTAuth())

	// Auth routes (protected)
	protected.Post("/auth/logout", handlers.Logout)
	protected.Post("/auth/change-password", handlers.ChangePassword)

	// Verification routes (with rate limiting)
	verify := protected.Group("/verify")
	verify.Use(middleware.VerificationRateLimiter())
	verify.Post("/layer", handlers.VerifyLayer)
	verify.Post("/wip", handlers.VerifyWIP)
	verify.Post("/c2pa", handlers.VerifyC2PA)

	// Certificate routes
	certs := protected.Group("/certificates")
	certs.Get("/", handlers.GetUserCertificates)
	certs.Get("/:id", handlers.GetCertificate)
	certs.Put("/:id", handlers.UpdateCertificate)
	certs.Delete("/:id", handlers.DeleteCertificate)
	certs.Put("/:id/visibility", handlers.ToggleCertificateVisibility)

	// Dashboard routes
	dashboard := protected.Group("/dashboard")
	dashboard.Get("/stats", handlers.GetDashboardStats)
	dashboard.Get("/activity", handlers.GetRecentActivity)

	// Profile routes
	protected.Get("/profile", handlers.GetUserProfile)
	protected.Put("/profile", handlers.UpdateUserProfile)

	// Notification routes
	notif := protected.Group("/notifications")
	notif.Get("/", handlers.GetNotifications)
	notif.Put("/:id/read", handlers.MarkNotificationRead)
	notif.Put("/read-all", handlers.MarkAllNotificationsRead)
	notif.Delete("/:id", handlers.DeleteNotification)

	// Admin routes (requires admin role)
	admin := protected.Group("/admin", middleware.AdminAuth())
	admin.Get("/stats", handlers.GetAdminStats)
	admin.Get("/users", handlers.GetAllUsers)
	admin.Put("/users/:id/ban", handlers.BanUser)
	admin.Get("/certificates/flagged", handlers.GetFlaggedCertificates)
	admin.Put("/certificates/:id/flag", handlers.FlagCertificate)

	// Protection routes (Glaze, Nightshade, etc.)
	protection := protected.Group("/protection")
	protection.Post("/submit", handlers.SubmitProtectionJob)
	protection.Get("/status/:jobId", handlers.GetProtectionJobStatus)
	protection.Get("/jobs", handlers.GetUserProtectionJobs)
	protection.Post("/toggle", handlers.ToggleGlazeProtection)
	admin.Get("/protection/stats", handlers.GetProtectionQueueStats)

	// Public routes (no auth needed)
	v1.Get("/certificate/:id/public", handlers.GetPublicCertificate)
	v1.Get("/og/:id", handlers.GenerateOGImage) // OG Image for social sharing

	// Start server
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("🚀 VRAIS Backend starting on port %s", port)
	if err := app.Listen(":" + port); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}
