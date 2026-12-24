param(
  [string]$HostIp = "192.168.0.103",
  [int]$Port = 8022,
  [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..\..\..")
Push-Location $repoRoot

try {
  if (-not $SkipBuild) {
    Write-Host "[1/5] Building frontend (npm run build)..."
    npm run build
    if ($LASTEXITCODE -ne 0) {
      throw "npm run build failed with exit code $LASTEXITCODE"
    }
  } else {
    Write-Host "[1/5] Skipping build (-SkipBuild)."
  }

  $distPath = Join-Path $repoRoot "dist"
  if (-not (Test-Path $distPath)) {
    throw "dist/ directory not found at $distPath"
  }

  $localBundle = Get-ChildItem (Join-Path $distPath "assets") -Filter "index-*.js" | Select-Object -First 1
  if (-not $localBundle) {
    throw "No index-*.js bundle found in dist/assets/"
  }

  Write-Host "[2/5] Packing dist/ ($($localBundle.Name))..."
  $archive = Join-Path $env:TEMP "jmf-dist.tar.gz"
  tar -czf $archive -C $distPath .
  if ($LASTEXITCODE -ne 0) {
    throw "tar failed with exit code $LASTEXITCODE"
  }

  Write-Host "[3/5] Uploading to ${HostIp}:${Port}..."
  scp -P $Port -o BatchMode=yes $archive "${HostIp}:~/jmf-dist.tar.gz"
  $scpExit = $LASTEXITCODE
  Remove-Item $archive -ErrorAction SilentlyContinue
  if ($scpExit -ne 0) {
    throw "scp failed with exit code $scpExit"
  }

  Write-Host "[4/5] Atomically replacing ~/jmf-radio/dist and restarting PM2..."
  $remoteCmd = "cd ~/jmf-radio && rm -rf dist_new && mkdir -p dist_new && tar -xzf ~/jmf-dist.tar.gz -C dist_new && rm -f ~/jmf-dist.tar.gz && rm -rf dist_old && mv dist dist_old && mv dist_new dist && rm -rf dist_old && pm2 restart jmf-radio"
  ssh -p $Port -o BatchMode=yes $HostIp $remoteCmd
  if ($LASTEXITCODE -ne 0) {
    throw "Remote deploy failed with exit code $LASTEXITCODE"
  }

  Write-Host "[5/5] Verifying served bundle on remote localhost:3000..."
  $served = ""
  for ($attempt = 1; $attempt -le 10; $attempt++) {
    $raw = ssh -p $Port -o BatchMode=yes $HostIp 'curl -fsS http://localhost:3000/ 2>/dev/null | grep -oE "index-[A-Za-z0-9_-]+\.js" | head -n 1'
    $served = ($raw | Out-String).Trim()
    if ($served) { break }
    Start-Sleep -Seconds 1
  }
  Write-Host "Local bundle : $($localBundle.Name)"
  Write-Host "Served bundle: $served"
  if ($served -ne $localBundle.Name) {
    throw "Bundle mismatch! Expected $($localBundle.Name), got $served"
  }

  Write-Host "Deploy OK."
} finally {
  Pop-Location
}
