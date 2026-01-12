# VRAIS Security Audit Runner
# ===========================

Write-Host "🕵️  Starting Automated Security Audit..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$ErrorCount = 0
$StartTime = Get-Date

# Run Security Tests
Push-Location "$PSScriptRoot\..\.."
$testResult = go test ./testing/security/... -v -count=1 2>&1
$passed = $LASTEXITCODE -eq 0
Pop-Location

# Parse output for critical alerts
$criticals = $testResult | Select-String "CRITICAL"
$warnings = $testResult | Select-String "⚠️"

if ($passed) {
    if ($criticals) {
        Write-Host "❌ CRITICAL VULNERABILITIES FOUND:" -ForegroundColor Red
        $criticals | ForEach-Object { Write-Host $_ -ForegroundColor Red }
        $ErrorCount++
    } else {
        Write-Host "✅ No Critical Vulnerabilities Found" -ForegroundColor Green
    }
    
    if ($warnings) {
        Write-Host "⚠️  Warnings:" -ForegroundColor Yellow
        $warnings | ForEach-Object { Write-Host $_ -ForegroundColor Yellow }
    }
} else {
    Write-Host "❌ Security Tests Failed to Execute" -ForegroundColor Red
    $testResult | ForEach-Object { Write-Host $_ }
    $ErrorCount++
}

Write-Host ""
Write-Host "Audit Duration: $((Get-Date) - $StartTime)" -ForegroundColor DarkGray
Write-Host "========================================" -ForegroundColor Cyan

exit $ErrorCount
