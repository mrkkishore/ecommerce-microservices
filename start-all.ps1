# start-all.ps1
# Kills any existing processes on service ports, then starts all services in separate windows.

$root = Split-Path -Parent $MyInvocation.MyCommand.Path

$services = @(
    @{ name = "user-service";         port = 8081; jar = "user-service\target\user-service-1.0.0.jar" },
    @{ name = "product-service";      port = 8082; jar = "product-service\target\product-service-1.0.0.jar" },
    @{ name = "order-service";        port = 8083; jar = "order-service\target\order-service-1.0.0.jar" },
    @{ name = "payment-service";      port = 8084; jar = "payment-service\target\payment-service-1.0.0.jar" },
    @{ name = "notification-service"; port = 8085; jar = "notification-service\target\notification-service-1.0.0.jar" },
    @{ name = "api-gateway";          port = 8080; jar = "api-gateway\target\api-gateway-1.0.0.jar" }
)

# --- Kill existing processes on each port ---
Write-Host "Stopping any existing services..." -ForegroundColor Yellow
foreach ($svc in $services) {
    $lines = netstat -ano | Select-String ":$($svc.port)\s" | Select-String "LISTENING"
    foreach ($line in $lines) {
        $pid = ($line -split '\s+')[-1]
        if ($pid -match '^\d+$' -and $pid -ne '0') {
            Write-Host "  Killing PID $pid on port $($svc.port) ($($svc.name))"
            Start-Process -FilePath "taskkill" -ArgumentList "/PID $pid /F" -NoNewWindow -Wait
        }
    }
}

Start-Sleep -Seconds 1

# --- Start each service in its own window ---
Write-Host "`nStarting all services..." -ForegroundColor Green
foreach ($svc in $services) {
    $jarPath = Join-Path $root $svc.jar
    if (-Not (Test-Path $jarPath)) {
        Write-Host "  [SKIP] JAR not found: $jarPath" -ForegroundColor Red
        continue
    }
    Write-Host "  Starting $($svc.name) on port $($svc.port)..."
    Start-Process -FilePath "cmd" `
        -ArgumentList "/k title $($svc.name) && java -jar `"$jarPath`"" `
        -WindowStyle Normal
    Start-Sleep -Seconds 2
}

Write-Host "`nAll services launched. Check each window for startup logs." -ForegroundColor Cyan
Write-Host "Frontend: cd frontend && npm run dev" -ForegroundColor Cyan
