$ErrorActionPreference = "SilentlyContinue"

while ($true) {
    # Check if any process is listening on port 3000
    $conn = Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue
    
    if (-not $conn) {
        Write-Output "$(Get-Date): Port 3000 is not listening. Restarting Next.js..."
        # Launch Next.js dev server on port 3000 and wait for it
        npm run dev -- -p 3000
    }
    
    Start-Sleep -Seconds 10
}
