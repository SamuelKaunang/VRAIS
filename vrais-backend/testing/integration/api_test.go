package integration

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"mime/multipart"
	"net/http"
	"os"
	"testing"
	"time"
)

const baseURL = "http://localhost:8080/api/v1"

var authToken string

// TestMain runs before all tests
func TestMain(m *testing.M) {
	// Wait for services to be ready
	fmt.Println("⏳ Waiting for services...")
	time.Sleep(2 * time.Second)
	
	// Run tests
	code := m.Run()
	os.Exit(code)
}

// Helper function to make HTTP requests
func makeRequest(method, url string, body io.Reader, contentType string) (*http.Response, error) {
	req, err := http.NewRequest(method, baseURL+url, body)
	if err != nil {
		return nil, err
	}
	
	if contentType != "" {
		req.Header.Set("Content-Type", contentType)
	}
	if authToken != "" {
		req.Header.Set("Authorization", "Bearer "+authToken)
	}
	
	client := &http.Client{Timeout: 30 * time.Second}
	return client.Do(req)
}

// ============== HEALTH CHECK ==============

func TestHealthEndpoint(t *testing.T) {
	resp, err := http.Get("http://localhost:8080/health")
	if err != nil {
		t.Fatalf("Failed to connect to health endpoint: %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != 200 {
		t.Errorf("Expected status 200, got %d", resp.StatusCode)
	}

	var result map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&result)

	if result["status"] != "healthy" {
		t.Errorf("Expected status 'healthy', got '%v'", result["status"])
	}
	
	t.Log("✅ Health check passed")
}

// ============== AUTH TESTS ==============

func TestRegisterUser(t *testing.T) {
	payload := map[string]string{
		"email":     fmt.Sprintf("test_%d@example.com", time.Now().Unix()),
		"password":  "testpassword123",
		"username":  fmt.Sprintf("testuser_%d", time.Now().Unix()),
		"full_name": "Test User",
	}
	
	jsonBody, _ := json.Marshal(payload)
	resp, err := makeRequest("POST", "/auth/register", bytes.NewBuffer(jsonBody), "application/json")
	if err != nil {
		t.Fatalf("Failed to register: %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != 201 {
		body, _ := io.ReadAll(resp.Body)
		t.Errorf("Expected status 201, got %d. Body: %s", resp.StatusCode, string(body))
		return
	}
	
	var result map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&result)
	
	if result["message"] != "User registered successfully" {
		t.Errorf("Unexpected response: %v", result)
	}
	
	t.Log("✅ User registration passed")
}

func TestLoginUser(t *testing.T) {
	// First register a user
	email := fmt.Sprintf("login_test_%d@example.com", time.Now().Unix())
	password := "testpassword123"
	
	registerPayload := map[string]string{
		"email":     email,
		"password":  password,
		"username":  fmt.Sprintf("logintest_%d", time.Now().Unix()),
		"full_name": "Login Test User",
	}
	
	jsonBody, _ := json.Marshal(registerPayload)
	resp, _ := makeRequest("POST", "/auth/register", bytes.NewBuffer(jsonBody), "application/json")
	resp.Body.Close()
	
	// Now login
	loginPayload := map[string]string{
		"email":    email,
		"password": password,
	}
	
	jsonBody, _ = json.Marshal(loginPayload)
	resp, err := makeRequest("POST", "/auth/login", bytes.NewBuffer(jsonBody), "application/json")
	if err != nil {
		t.Fatalf("Failed to login: %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != 200 {
		body, _ := io.ReadAll(resp.Body)
		t.Errorf("Expected status 200, got %d. Body: %s", resp.StatusCode, string(body))
		return
	}
	
	var result map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&result)
	
	if result["access_token"] == nil {
		t.Errorf("Expected access_token in response")
		return
	}
	
	// Store token for subsequent tests
	authToken = result["access_token"].(string)
	
	t.Log("✅ User login passed")
}

func TestLoginInvalidCredentials(t *testing.T) {
	payload := map[string]string{
		"email":    "nonexistent@example.com",
		"password": "wrongpassword",
	}
	
	jsonBody, _ := json.Marshal(payload)
	resp, err := makeRequest("POST", "/auth/login", bytes.NewBuffer(jsonBody), "application/json")
	if err != nil {
		t.Fatalf("Failed to make request: %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != 401 {
		t.Errorf("Expected status 401, got %d", resp.StatusCode)
		return
	}
	
	t.Log("✅ Invalid credentials rejection passed")
}

// ============== VERIFICATION TESTS ==============

func TestVerifyLayerWithoutAuth(t *testing.T) {
	// Clear auth token
	savedToken := authToken
	authToken = ""
	defer func() { authToken = savedToken }()
	
	resp, err := makeRequest("POST", "/verify/layer", nil, "")
	if err != nil {
		t.Fatalf("Failed to make request: %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != 401 {
		t.Errorf("Expected status 401, got %d", resp.StatusCode)
		return
	}
	
	t.Log("✅ Unauthenticated verification rejection passed")
}

func TestVerifyLayerMissingFile(t *testing.T) {
	// Make sure we have a token
	if authToken == "" {
		t.Skip("Skipping: No auth token available")
	}
	
	resp, err := makeRequest("POST", "/verify/layer", nil, "multipart/form-data")
	if err != nil {
		t.Fatalf("Failed to make request: %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != 400 {
		t.Errorf("Expected status 400, got %d", resp.StatusCode)
		return
	}
	
	t.Log("✅ Missing file rejection passed")
}



// ============== NOTIFICATION TESTS ==============

func TestGetNotifications(t *testing.T) {
	if authToken == "" {
		t.Skip("Skipping: No auth token available")
	}

	resp, err := makeRequest("GET", "/notifications", nil, "")
	if err != nil {
		t.Fatalf("Failed to make request: %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != 200 {
		t.Errorf("Expected status 200, got %d", resp.StatusCode)
		return
	}

	t.Log("✅ Get notifications passed")
}

// ============== ADMIN TESTS ==============

func TestAdminAccessDenied(t *testing.T) {
	if authToken == "" {
		t.Skip("Skipping: No auth token available")
	}

	// Normal user should be denied
	resp, err := makeRequest("GET", "/admin/stats", nil, "")
	if err != nil {
		t.Fatalf("Failed to make request: %v", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != 403 {
		t.Errorf("Expected status 403 (Forbidden) for normal user, got %d", resp.StatusCode)
		return
	}

	t.Log("✅ Admin access protection passed")
}

// ============== PERFORMANCE TESTS ==============

func TestHealthPerformance(t *testing.T) {
	iterations := 100
	var totalDuration time.Duration
	
	for i := 0; i < iterations; i++ {
		start := time.Now()
		resp, err := http.Get("http://localhost:8080/health")
		if err != nil {
			t.Fatalf("Request failed: %v", err)
		}
		resp.Body.Close()
		totalDuration += time.Since(start)
	}
	
	avgDuration := totalDuration / time.Duration(iterations)
	t.Logf("📊 Health endpoint avg response time: %v (over %d requests)", avgDuration, iterations)
	
	// Should respond in under 50ms on average
	if avgDuration > 50*time.Millisecond {
		t.Errorf("Performance warning: avg response time %v exceeds 50ms threshold", avgDuration)
	} else {
		t.Log("✅ Health performance passed")
	}
}

func TestLoginPerformance(t *testing.T) {
	email := fmt.Sprintf("perf_test_%d@example.com", time.Now().Unix())
	password := "testpassword123"
	
	// Register user first
	registerPayload := map[string]string{
		"email":     email,
		"password":  password,
		"username":  fmt.Sprintf("perftest_%d", time.Now().Unix()),
		"full_name": "Perf Test User",
	}
	jsonBody, _ := json.Marshal(registerPayload)
	resp, _ := makeRequest("POST", "/auth/register", bytes.NewBuffer(jsonBody), "application/json")
	resp.Body.Close()
	
	// Measure login performance
	iterations := 10
	var totalDuration time.Duration
	
	loginPayload := map[string]string{
		"email":    email,
		"password": password,
	}
	
	for i := 0; i < iterations; i++ {
		jsonBody, _ := json.Marshal(loginPayload)
		start := time.Now()
		resp, err := makeRequest("POST", "/auth/login", bytes.NewBuffer(jsonBody), "application/json")
		if err != nil {
			t.Fatalf("Request failed: %v", err)
		}
		resp.Body.Close()
		totalDuration += time.Since(start)
	}
	
	avgDuration := totalDuration / time.Duration(iterations)
	t.Logf("📊 Login endpoint avg response time: %v (over %d requests)", avgDuration, iterations)
	
	// Login should respond in under 200ms on average (includes bcrypt)
	if avgDuration > 200*time.Millisecond {
		t.Errorf("Performance warning: avg login time %v exceeds 200ms threshold", avgDuration)
	} else {
		t.Log("✅ Login performance passed")
	}
}

// ============== HELPER FOR FILE UPLOAD TESTS ==============

func createMultipartFile(fieldName, fileName string, content []byte) (*bytes.Buffer, string, error) {
	body := &bytes.Buffer{}
	writer := multipart.NewWriter(body)
	
	part, err := writer.CreateFormFile(fieldName, fileName)
	if err != nil {
		return nil, "", err
	}
	part.Write(content)
	
	writer.Close()
	return body, writer.FormDataContentType(), nil
}
