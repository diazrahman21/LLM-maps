# Google Maps LLM Integration - Startup Script
# Starts backend API and opens interfaces

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Google Maps LLM Integration" -ForegroundColor Cyan
Write-Host "  Startup Script" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

$workingDir = $PSScriptRoot
Set-Location $workingDir

# 1. Check Node.js
Write-Host "[1/3] Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "      Node.js $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "      ERROR: Node.js not found!" -ForegroundColor Red
    Write-Host "      Please install Node.js 18+ from https://nodejs.org" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# 2. Start Backend
Write-Host ""
Write-Host "[2/3] Starting Backend API..." -ForegroundColor Yellow

$backendRunning = $false
try {
    $health = Invoke-RestMethod "http://localhost:3000/health" -TimeoutSec 3 -ErrorAction Stop
    Write-Host "      Backend already running" -ForegroundColor Green
    $backendRunning = $true
} catch {
    Write-Host "      Starting backend..." -ForegroundColor Cyan
    
    # Install dependencies if needed
    if (-not (Test-Path "node_modules")) {
        Write-Host "      Installing dependencies..." -ForegroundColor Cyan
        npm install --silent
    }
    
    # Start backend in new window
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$workingDir'; Write-Host 'Backend API Server' -ForegroundColor Cyan; Write-Host '==================' -ForegroundColor Cyan; Write-Host ''; npm start" -WindowStyle Normal
    
    Write-Host "      Waiting for backend to start..." -ForegroundColor Gray
    Start-Sleep -Seconds 8
    
    try {
        $health = Invoke-RestMethod "http://localhost:3000/health" -ErrorAction Stop
        Write-Host "      Backend started successfully!" -ForegroundColor Green
        $backendRunning = $true
    } catch {
        Write-Host "      ERROR: Backend failed to start" -ForegroundColor Red
        Write-Host "      Check .env file and Google Maps API key" -ForegroundColor Yellow
    }
}

# 3. Open Interfaces
Write-Host ""
Write-Host "[3/3] Opening interfaces..." -ForegroundColor Yellow

if ($backendRunning) {
    Write-Host "      Opening Test Frontend..." -ForegroundColor Cyan
    Start-Process "$workingDir\test-frontend.html"
    Start-Sleep -Seconds 1
    
    Write-Host "      Opening Open WebUI..." -ForegroundColor Cyan
    Start-Process "http://localhost:3001"
}

Write-Host ""
Write-Host "============================================" -ForegroundColor Green
Write-Host "  System Ready!" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green
Write-Host ""

if ($backendRunning) {
    Write-Host "Available Interfaces:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "1. Test Frontend (Instant Maps)" -ForegroundColor White
    Write-Host "   - Type queries in Indonesian or English" -ForegroundColor Gray
    Write-Host "   - Example: 'ramen Tugu' or 'cafe Malioboro'" -ForegroundColor Gray
    Write-Host "   - Embedded Google Maps display" -ForegroundColor Gray
    Write-Host ""
    Write-Host "2. Open WebUI (LLM Conversation)" -ForegroundColor White
    Write-Host "   - URL: http://localhost:3001" -ForegroundColor Gray
    Write-Host "   - Upload tool: openwebui-tool-v3.py" -ForegroundColor Gray
    Write-Host "   - Enable tool in chat settings" -ForegroundColor Gray
    Write-Host "   - Use English queries with LLM" -ForegroundColor Gray
    Write-Host ""
    Write-Host "3. Backend API" -ForegroundColor White
    Write-Host "   - URL: http://localhost:3000" -ForegroundColor Gray
    Write-Host "   - Health: http://localhost:3000/health" -ForegroundColor Gray
    Write-Host "   - API Docs: See README.md" -ForegroundColor Gray
} else {
    Write-Host "ERROR: Backend not running" -ForegroundColor Red
    Write-Host ""
    Write-Host "Troubleshooting:" -ForegroundColor Yellow
    Write-Host "1. Check .env file exists (copy from .env.example)" -ForegroundColor White
    Write-Host "2. Add Google Maps API key to .env" -ForegroundColor White
    Write-Host "3. Ensure port 3000 is not in use" -ForegroundColor White
    Write-Host "4. Check logs for errors" -ForegroundColor White
}

Write-Host ""
Write-Host "Documentation: README.md" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Enter to close..." -ForegroundColor Gray
Read-Host
