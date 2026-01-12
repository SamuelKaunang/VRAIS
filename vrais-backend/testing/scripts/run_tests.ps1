# VRAIS Backend - Automated Test Runner
# =====================================
# Run with: powershell -ExecutionPolicy Bypass -File .\testing\scripts\run_tests.ps1

Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "   VRAIS Backend - Automated Test Suite" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""

$ErrorCount = 0
$StartTime = Get-Date

# Function to log result
function Log-Result {
    param($TestName, $Passed, $Duration)
    if ($Passed) {
        Write-Host "  ✅ $TestName" -ForegroundColor Green -NoNewline
    } else {
        Write-Host "  ❌ $TestName" -ForegroundColor Red -NoNewline
        $script:ErrorCount++
    }
    Write-Host " ($Duration)" -ForegroundColor DarkGray
}

# 1. Check Docker Services
Write-Host "[1/5] Checking Docker Services..." -ForegroundColor Yellow
$DockerStart = Get-Date
$containers = docker ps --format "{{.Names}}"
$postgresRunning = $containers -match "vrais-postgres"
$redisRunning = $containers -match "vrais-redis"
$backendRunning = $containers -match "vrais-backend"
$DockerDuration = (Get-Date) - $DockerStart

Log-Result "PostgreSQL Container" $postgresRunning $DockerDuration
Log-Result "Redis Container" $redisRunning $DockerDuration
Log-Result "Backend Container" $backendRunning $DockerDuration
$aiRunning = $containers -match "vrais-ai"
Log-Result "AI Service Container" $aiRunning $DockerDuration
Write-Host ""

# 2. Health Checks
Write-Host "[2/6] Running Health Checks..." -ForegroundColor Yellow
$HealthStart = Get-Date

# Backend Health
try {
    $health = Invoke-RestMethod -Uri http://localhost:8080/health -TimeoutSec 5
    $healthPassed = $health.status -eq "healthy"
} catch {
    $healthPassed = $false
}
Log-Result "Backend Health Endpoint" $healthPassed "1ms"

# AI Health
try {
    $aiHealth = Invoke-RestMethod -Uri http://localhost:8000/health -TimeoutSec 5
    $aiHealthPassed = $aiHealth.status -eq "healthy"
} catch {
    $aiHealthPassed = $false
}
Log-Result "AI Service Health Endpoint" $aiHealthPassed "1ms"
Write-Host ""

# 3. AI Service Tests (Pytest)
Write-Host "[3/6] Running AI Service Tests (Pytest)..." -ForegroundColor Yellow
$AiTestStart = Get-Date
$aiTestResult = docker exec vrais-ai pytest test_main.py
$aiTestsPassed = $LASTEXITCODE -eq 0
$AiTestDuration = (Get-Date) - $AiTestStart
Log-Result "AI Service Unit Tests" $aiTestsPassed $AiTestDuration
if (-not $aiTestsPassed) {
    Write-Host $aiTestResult -ForegroundColor DarkGray
}
Write-Host "" 

# 4. Backend Unit Tests
Write-Host "[4/6] Running Backend Unit Tests..." -ForegroundColor Yellow
$UnitStart = Get-Date
Push-Location "$PSScriptRoot\..\.."
$unitResult = go test ./testing/unit/... -v -count=1 2>&1
$unitPassed = $LASTEXITCODE -eq 0
Pop-Location
$UnitDuration = (Get-Date) - $UnitStart
Log-Result "Unit Tests (internal packages)" $unitPassed $UnitDuration
Write-Host ""

# 5. Integration Tests
Write-Host "[5/6] Running Integration Tests..." -ForegroundColor Yellow
$IntStart = Get-Date
Push-Location "$PSScriptRoot\..\.."
$intResult = go test ./testing/integration/... -v -count=1 2>&1
$intPassed = $LASTEXITCODE -eq 0
Pop-Location
$IntDuration = (Get-Date) - $IntStart
Log-Result "Integration Tests (API tests)" $intPassed $IntDuration
Write-Host ""

# 6. Performance Metrics
Write-Host "[6/6] Collecting Performance Metrics..." -ForegroundColor Yellow
$iterations = 50
$totalTime = 0

for ($i = 0; $i -lt $iterations; $i++) {
    $start = Get-Date
    try {
        $null = Invoke-RestMethod -Uri http://localhost:8080/health -TimeoutSec 5
    } catch {}
    $totalTime += ((Get-Date) - $start).TotalMilliseconds
}

$avgResponseTime = [math]::Round($totalTime / $iterations, 2)
$perfPassed = $avgResponseTime -lt 100

Log-Result "Avg Response Time: ${avgResponseTime}ms (target < 100ms)" $perfPassed "50 requests"
Write-Host ""

# Summary
$TotalDuration = (Get-Date) - $StartTime
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "                  SUMMARY" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan
Write-Host ""

if ($ErrorCount -eq 0) {
    Write-Host "  🎉 ALL TESTS PASSED!" -ForegroundColor Green
} else {
    Write-Host "  ⚠️ $ErrorCount TEST(S) FAILED" -ForegroundColor Red
}

Write-Host ""
Write-Host "  Total Duration: $($TotalDuration.TotalSeconds.ToString('F2'))s" -ForegroundColor DarkGray
Write-Host ""
Write-Host "  Performance Metrics:" -ForegroundColor White
Write-Host "    - Avg Health Response: ${avgResponseTime}ms" -ForegroundColor DarkGray
Write-Host ""
Write-Host "===============================================" -ForegroundColor Cyan

exit $ErrorCount
