# Startup script for Multi-User Todo App
Write-Host "Cleaning up existing processes on ports 8000 and 3000..." -ForegroundColor Yellow
$ports = 8000, 3000
foreach ($port in $ports) {
    $conn = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
    if ($conn) {
        Write-Host "Killing process on port $port (PID: $($conn.OwningProcess))"
        Stop-Process -Id $conn.OwningProcess -Force -ErrorAction SilentlyContinue
    }
}

Write-Host "Starting Backend..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoProfile", "-NoExit", "-Command", "cd apps/api; pip install -r requirements.txt; uvicorn src.main:app --reload --port 8000"

Write-Host "Starting Frontend..." -ForegroundColor Cyan
Remove-Item -Path apps/web/.next -Recurse -Force -ErrorAction SilentlyContinue
Start-Process powershell -ArgumentList "-NoProfile", "-NoExit", "-Command", "cd apps/web; npm install; npm run dev"

Write-Host "Waiting for servers..."
Start-Sleep -Seconds 5
Start-Process "http://localhost:3000/login"
