package security

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"mime/multipart"
	"net/http"
	"testing"
	"time"
)

const baseURL = "http://localhost:8080/api/v1"

// Helper function to make HTTP requests
func makeRequest(method, url string, body io.Reader, contentType string, token string) (*http.Response, error) {
	req, err := http.NewRequest(method, baseURL+url, body)
	if err != nil {
		return nil, err
	}
	
	if contentType != "" {
		req.Header.Set("Content-Type", contentType)
	}
	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}
	
	client := &http.Client{Timeout: 10 * time.Second}
	return client.Do(req)
}

// Shared token for tests to avoid hitting rate limits
var sharedToken string

func TestMain(m *testing.M) {
	// Wait for services
	time.Sleep(2 * time.Second)
	
	// Get token once
	sharedToken = generateToken()
	
	m.Run()
}

func generateToken() string {
	email := fmt.Sprintf("sec_master_%d@example.com", time.Now().Unix())
	payload := map[string]string{
		"email":     email,
		"password":  "testpassword123",
		"username":  fmt.Sprintf("sec_master_%d", time.Now().Unix()),
		"full_name": "Security Master",
	}
	jsonBody, _ := json.Marshal(payload)
	makeRequest("POST", "/auth/register", bytes.NewBuffer(jsonBody), "application/json", "")
	
	loginPayload := map[string]string{
		"email":     email,
		"password":  "testpassword123",
	}
	jsonBody, _ = json.Marshal(loginPayload)
	resp, err := makeRequest("POST", "/auth/login", bytes.NewBuffer(jsonBody), "application/json", "")
	if err != nil {
		fmt.Printf("Login failed: %v\n", err)
		return ""
	}
	defer resp.Body.Close()
	
	if resp.StatusCode != 200 {
		return ""
	}
	
	var result map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&result)
	return result["access_token"].(string)
}

func getAuthToken(t *testing.T) string {
	if sharedToken == "" {
		t.Fatal("Failed to generate shared token in TestMain")
	}
	return sharedToken
}

// 1. SQL Injection Tests
func TestSQLInjection(t *testing.T) {
	payloads := []string{
		"' OR '1'='1",
		"admin' --",
		"' UNION SELECT 1,2,3--",
	}

	for _, p := range payloads {
		t.Run("Login SQLi", func(t *testing.T) {
			loginPayload := map[string]string{
				"email":     p,
				"password":  "anything",
			}
			jsonBody, _ := json.Marshal(loginPayload)
			resp, _ := makeRequest("POST", "/auth/login", bytes.NewBuffer(jsonBody), "application/json", "")
			
			if resp.StatusCode == 200 {
				t.Errorf("🚨 CRITICAL: Possible SQL Injection vulnerability with payload: %s", p)
			}
		})
	}
}

// 2. XSS Tests (Stored)
func TestXSSStored(t *testing.T) {
	token := getAuthToken(t)
	xssPayload := "<script>alert(1)</script>"
	
	// Try to update profile with XSS
	profilePayload := map[string]string{
		"full_name": "Test " + xssPayload,
		"bio":       xssPayload,
	}
	jsonBody, _ := json.Marshal(profilePayload)
	
	// Request should effectively allow it to be stored (DB usually doesn't care), 
	// but the output encoding on Frontend is the real defense.
	// For API, we check if it sanitizes or rejects. 
	// Note: Modern APIs often accept HTML but rely on client sanitization. 
	// However, stricter APIs might reject it.
	resp, _ := makeRequest("PUT", "/profile", bytes.NewBuffer(jsonBody), "application/json", token)
	if resp.StatusCode == 500 {
		t.Errorf("Server error on XSS payload (potential crash)")
	}
	// Warning log only as API storage of XSS is not necessarily a vulnarability if frontend escapes it
	t.Log("ℹ️ XSS payload stored. Ensure Frontend uses sanitization (React does this by default).")
}



// 4. Broken Access Control (IDOR & Admin Access)
func TestBrokenAccessControl(t *testing.T) {
	userToken := getAuthToken(t)
	
	// Try accessing Admin Endpoint
	resp, _ := makeRequest("GET", "/admin/stats", nil, "", userToken)
	if resp.StatusCode != 403 {
		t.Errorf("🚨 CRITICAL: Regular user accessed admin endpoint! Status: %d", resp.StatusCode)
	} else {
		t.Log("✅ Admin endpoint protected (403 Forbidden)")
	}
}

// 5. Malicious File Upload
func TestMaliciousFileUpload(t *testing.T) {
	token := getAuthToken(t)
	
	// Fake .exe file
	body := &bytes.Buffer{}
	writer := multipart.NewWriter(body)
	part, _ := writer.CreateFormFile("file", "malicious.exe")
	part.Write([]byte("MZ...fakebinarycontent"))
	writer.Close()
	
	resp, _ := makeRequest("POST", "/verify/layer", body, writer.FormDataContentType(), token)
	
	if resp.StatusCode == 200 {
		t.Errorf("🚨 CRITICAL: Server accepted .exe file upload!")
	} else if resp.StatusCode == 422 || resp.StatusCode == 400 {
		t.Log("✅ Malicious file rejected")
	} else {
		t.Logf("ℹ️ File upload returned status %d (check if this is expected)", resp.StatusCode)
	}
}

// 6. JWT Weakness (None Algo)
func TestJWTNoneAlgorithm(t *testing.T) {
	// Craft a JWT with "none" alg
	// This requires manual construction as standard libraries usually prevent this
	header := "eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0" // {"alg":"none","typ":"JWT"}
	payload := "eyJ1c2VyX2lkIjoiMTIzNCIsInJvbGUiOiJhZG1pbiJ9" // {"user_id":"1234","role":"admin"}
	token := header + "." + payload + "."
	
	resp, _ := makeRequest("GET", "/profile", nil, "", token)
	
	if resp.StatusCode == 200 {
		t.Errorf("🚨 CRITICAL: Server accepted JWT with 'none' algorithm!")
	} else {
		t.Log("✅ 'none' algorithm JWT rejected")
	}
}

// 99. Brute Force / Rate Limiting (Last to avoid blocking other tests)
func TestRateLimiting(t *testing.T) {
	// Attempt 10 logins rapidly
	for i := 0; i < 10; i++ {
		loginPayload := map[string]string{
			"email":     "admin@example.com",
			"password":  "wrongpassword",
		}
		jsonBody, _ := json.Marshal(loginPayload)
		resp, _ := makeRequest("POST", "/auth/login", bytes.NewBuffer(jsonBody), "application/json", "")
		defer resp.Body.Close()
		
		if resp.StatusCode == 429 { // Too Many Requests
			t.Log("✅ Rate limiting active (429 received)")
			return
		}
	}
	t.Error("⚠️ Rate limiting NOT triggered after 10 failed login attempts. Check Redis config.")
}
