# 🧪 VRAIS Backend Testing

This folder contains all automated tests for the VRAIS backend.

## 📂 Folder Structure

```
testing/
├── unit/                    # Unit tests (no external dependencies)
│   ├── verification_test.go # Verification logic tests
│   └── utils_test.go        # Utility function tests
│
├── integration/             # Integration tests (requires running server)
│   └── api_test.go          # API endpoint tests
│
└── scripts/                 # Test automation scripts
    └── run_tests.ps1        # PowerShell automated test runner
```

## 🚀 Quick Start

### Run All Tests
```bash
# From vrais-backend directory
go test -v ./testing/... -count=1

# Or use Makefile
make test
```

### Run Unit Tests Only
```bash
go test -v ./testing/unit/... -count=1

# Or use Makefile
make test-unit
```

### Run Integration Tests
> ⚠️ Requires Docker services to be running (`docker-compose up -d`)

```bash
go test -v ./testing/integration/... -count=1

# Or use Makefile
make test-integration
```

### Run Automated Test Suite (PowerShell)
```powershell
# From vrais-backend directory
powershell -ExecutionPolicy Bypass -File .\testing\scripts\run_tests.ps1
```

This script will:
1. ✅ Check Docker services are running
2. ✅ Verify health endpoint
3. ✅ Run unit tests
4. ✅ Run integration tests
5. ✅ Measure performance metrics

## 📊 Test Coverage

Generate a coverage report:
```bash
go test -coverprofile=coverage.out ./internal/...
go tool cover -html=coverage.out -o coverage.html

# Open coverage.html in browser
```

## 📝 Writing New Tests

### Unit Tests
Place in `testing/unit/` directory. Import packages from `vrais-backend/internal/...`

```go
package unit

import (
    "testing"
    "vrais-backend/internal/utils"
)

func TestMyFunction(t *testing.T) {
    result := utils.MyFunction()
    // assertions...
}
```

### Integration Tests
Place in `testing/integration/` directory. These should make HTTP requests to the running API.

```go
package integration

import (
    "net/http"
    "testing"
)

func TestMyEndpoint(t *testing.T) {
    resp, err := http.Get("http://localhost:8080/api/v1/myendpoint")
    // assertions...
}
```

## ✅ Test Categories

| Type | Folder | Dependencies | Speed |
|------|--------|--------------|-------|
| Unit | `unit/` | None | Fast |
| Integration | `integration/` | Docker (Postgres, Redis, Backend) | Medium |
| Performance | `integration/` | Docker | Slow |
