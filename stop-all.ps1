# stop-all.ps1
# Kills all running microservice processes by port.

$ports = @(8080, 8081, 8082, 8083, 8084, 8085)

Write-Host "Stopping all services..." -ForegroundColor Yellow
foreach ($port in $ports) {
    $lines = netstat -ano | Select-String ":${port}\s" | Select-String "LISTENING"
    foreach ($line in $lines) {
        $pid = ($line -split '\s+')[-1]
        if ($pid -match '^\d+$' -and $pid -ne '0') {
            Write-Host "  Killing PID $pid on port $port"
            Start-Process -FilePath "taskkill" -ArgumentList "/PID $pid /F" -NoNewWindow -Wait
        }
    }
}
Write-Host "Done." -ForegroundColor Green
