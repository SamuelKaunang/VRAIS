package middleware

import (
	"context"
	"fmt"
	"os"
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/redis/go-redis/v9"
)

var redisClient *redis.Client
var ctx = context.Background()

// InitRedis initializes Redis client
func InitRedis() error {
	redisURL := os.Getenv("REDIS_URL")
	if redisURL == "" {
		redisURL = "redis://localhost:6379"
	}

	opt, err := redis.ParseURL(redisURL)
	if err != nil {
		return err
	}

	redisClient = redis.NewClient(opt)
	
	// Test connection
	_, err = redisClient.Ping(ctx).Result()
	return err
}

// GetRedis returns the Redis client
func GetRedis() *redis.Client {
	return redisClient
}

// RateLimiter creates a rate limiter middleware
// maxRequests: maximum requests allowed in the time window
// window: time window duration
func RateLimiter(maxRequests int, window time.Duration) fiber.Handler {
	return func(c *fiber.Ctx) error {
		if redisClient == nil {
			// Redis not available, skip rate limiting
			return c.Next()
		}

		// Use IP + path as key
		ip := c.IP()
		path := c.Path()
		key := fmt.Sprintf("ratelimit:%s:%s", ip, path)

		// Get current count
		count, err := redisClient.Get(ctx, key).Int()
		if err != nil && err != redis.Nil {
			// Redis error, allow request
			return c.Next()
		}

		if count >= maxRequests {
			return c.Status(429).JSON(fiber.Map{
				"error":   "RATE_LIMIT_EXCEEDED",
				"message": fmt.Sprintf("Too many requests. Please try again in %v", window),
				"retry_after": window.Seconds(),
			})
		}

		// Increment counter
		pipe := redisClient.Pipeline()
		pipe.Incr(ctx, key)
		pipe.Expire(ctx, key, window)
		_, _ = pipe.Exec(ctx)

		// Add rate limit headers
		c.Set("X-RateLimit-Limit", fmt.Sprintf("%d", maxRequests))
		c.Set("X-RateLimit-Remaining", fmt.Sprintf("%d", maxRequests-count-1))

		return c.Next()
	}
}

// VerificationRateLimiter limits verification requests
// 10 verifications per hour for free users
func VerificationRateLimiter() fiber.Handler {
	return RateLimiter(10, time.Hour)
}

// AuthRateLimiter limits auth attempts
// 5 login attempts per minute to prevent brute force
func AuthRateLimiter() fiber.Handler {
	return RateLimiter(5, time.Minute)
}

// GlobalRateLimiter for general API protection
// 100 requests per minute
func GlobalRateLimiter() fiber.Handler {
	return RateLimiter(100, time.Minute)
}
