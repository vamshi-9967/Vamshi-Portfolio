$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
Set-Location -Path $PSScriptRoot
Write-Host "Starting Vamshi Chandra Portfolio Development Server..." -ForegroundColor Cyan
& "C:\Program Files\nodejs\npm.cmd" run dev

