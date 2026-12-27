Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

[System.Windows.Forms.Application]::EnableVisualStyles()

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoDir = Split-Path -Parent $ScriptDir
$SenderScript = Join-Path $ScriptDir "live-sender.js"
$IconPath = Join-Path $RepoDir "public\jmf-radio.ico"
$ConfigDir = Join-Path $env:APPDATA "JMF-Live"
$ConfigFile = Join-Path $ConfigDir "config.json"

function Load-SavedConfig {
  $cfg = [ordered]@{
    serverUrl = "http://192.168.0.103:3000"
    device    = "Voicemeeter Out B2 (VB-Audio Voicemeeter VAIO)"
    title     = "Live PC / Spotify Set"
    artist    = "JMF Live"
    bitrate   = "160k"
    djKey     = ""
  }
  if (Test-Path $ConfigFile) {
    try {
      $loaded = Get-Content $ConfigFile -Raw -Encoding UTF8 | ConvertFrom-Json
      foreach ($k in @("serverUrl", "device", "title", "artist", "bitrate", "djKey")) {
        if ($null -ne $loaded.$k -and [string]$loaded.$k -ne "") {
          $cfg[$k] = [string]$loaded.$k
        }
      }
    } catch {}
  }
  $envPath = Join-Path $RepoDir ".env"
  if (-not $cfg.djKey -and (Test-Path $envPath)) {
    foreach ($line in (Get-Content $envPath -Encoding UTF8)) {
      $t = $line.Trim()
      if ($t -match '^DJ_PASSWORD=(.+)$') {
        $cfg.djKey = $Matches[1].Trim().Trim('"').Trim("'")
      }
    }
  }
  return $cfg
}

function Save-Config($cfg) {
  try {
    if (-not (Test-Path $ConfigDir)) {
      New-Item -ItemType Directory -Path $ConfigDir -Force | Out-Null
    }
    ($cfg | ConvertTo-Json -Depth 2) | Set-Content -Path $ConfigFile -Encoding UTF8
  } catch {}
}

function Get-DshowAudioDevices {
  $devices = New-Object System.Collections.Generic.List[string]
  try {
    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = "ffmpeg"
    $psi.Arguments = "-hide_banner -list_devices true -f dshow -i dummy"
    $psi.UseShellExecute = $false
    $psi.RedirectStandardError = $true
    $psi.RedirectStandardOutput = $true
    $psi.StandardErrorEncoding = [System.Text.Encoding]::UTF8
    $psi.CreateNoWindow = $true
    $p = [System.Diagnostics.Process]::Start($psi)
    $errText = $p.StandardError.ReadToEnd()
    $p.WaitForExit(5000) | Out-Null
    foreach ($line in ($errText -split "`r?`n")) {
      if ($line -match '"([^"]+)"\s*\(audio\)') {
        $name = $Matches[1]
        if (-not $devices.Contains($name)) {
          $devices.Add($name)
        }
      }
    }
  } catch {}

  $sorted = $devices | Sort-Object {
    if ($_ -match "Voicemeeter Out B2") { 0 }
    elseif ($_ -match "CABLE Output") { 1 }
    elseif ($_ -match "Voicemeeter Out B1") { 2 }
    elseif ($_ -match "Voicemeeter Out B3") { 3 }
    elseif ($_ -match "Voicemeeter Out") { 4 }
    elseif ($_ -match "HD-II") { 5 }
    else { 10 }
  }
  return @($sorted)
}

function Send-LiveStop($serverUrl, $djKey) {
  try {
    $headers = @{}
    if ($djKey) { $headers["x-dj-key"] = $djKey }
    $url = ($serverUrl.TrimEnd("/")) + "/api/live/stop"
    Invoke-RestMethod -Uri $url -Method Post -Headers $headers -TimeoutSec 3 -ErrorAction SilentlyContinue | Out-Null
  } catch {}
}

$cfg = Load-SavedConfig
$script:SenderProc = $null
$script:StartTime = $null
$script:IsLive = $false

# Theme colors (matching JMF Radio dark cyberpunk UI)
$bgMain   = [System.Drawing.Color]::FromArgb(10, 14, 24)
$bgCard   = [System.Drawing.Color]::FromArgb(18, 24, 40)
$fgText   = [System.Drawing.Color]::FromArgb(232, 242, 255)
$fgMuted  = [System.Drawing.Color]::FromArgb(138, 154, 178)
$accentCy = [System.Drawing.Color]::FromArgb(0, 224, 255)
$accentPk = [System.Drawing.Color]::FromArgb(255, 0, 85)
$accentGn = [System.Drawing.Color]::FromArgb(0, 230, 130)

$fontTitle = New-Object System.Drawing.Font("Segoe UI", 13, [System.Drawing.FontStyle]::Bold)
$fontLabel = New-Object System.Drawing.Font("Segoe UI", 8.5, [System.Drawing.FontStyle]::Bold)
$fontInput = New-Object System.Drawing.Font("Segoe UI", 9.5)
$fontBtn   = New-Object System.Drawing.Font("Segoe UI", 11, [System.Drawing.FontStyle]::Bold)
$fontStat  = New-Object System.Drawing.Font("Consolas", 9.5)

$form = New-Object System.Windows.Forms.Form
$form.Text = "JMF Radio - LIVE Broadcaster"
$form.Size = New-Object System.Drawing.Size(420, 488)
$form.MinimumSize = $form.Size
$form.MaximumSize = $form.Size
$form.StartPosition = "CenterScreen"
$form.BackColor = $bgMain
$form.ForeColor = $fgText
$form.FormBorderStyle = "FixedSingle"
$form.MaximizeBox = $false
if (Test-Path $IconPath) {
  try { $form.Icon = New-Object System.Drawing.Icon($IconPath) } catch {}
}

# Header title
$lblTitle = New-Object System.Windows.Forms.Label
$lblTitle.Text = "JMF RADIO  //  LIVE"
$lblTitle.Font = $fontTitle
$lblTitle.ForeColor = $accentCy
$lblTitle.Location = New-Object System.Drawing.Point(20, 16)
$lblTitle.Size = New-Object System.Drawing.Size(250, 28)
$form.Controls.Add($lblTitle)

# Status badge
$lblBadge = New-Object System.Windows.Forms.Label
$lblBadge.Text = "OFFLINE"
$lblBadge.Font = New-Object System.Drawing.Font("Segoe UI", 8.5, [System.Drawing.FontStyle]::Bold)
$lblBadge.ForeColor = $fgMuted
$lblBadge.BackColor = $bgCard
$lblBadge.TextAlign = "MiddleCenter"
$lblBadge.Location = New-Object System.Drawing.Point(295, 18)
$lblBadge.Size = New-Object System.Drawing.Size(92, 24)
$form.Controls.Add($lblBadge)

function Add-FieldLabel($text, $y) {
  $lbl = New-Object System.Windows.Forms.Label
  $lbl.Text = $text
  $lbl.Font = $fontLabel
  $lbl.ForeColor = $fgMuted
  $lbl.Location = New-Object System.Drawing.Point(20, $y)
  $lbl.Size = New-Object System.Drawing.Size(366, 18)
  $form.Controls.Add($lbl)
}

function Style-TextBox($tb) {
  $tb.Font = $fontInput
  $tb.BackColor = $bgCard
  $tb.ForeColor = $fgText
  $tb.BorderStyle = "FixedSingle"
}

# Audio input dropdown
Add-FieldLabel "AUDIO INPUT (Voicemeeter Out B2 = Spotify only)" 58
$cmbDevice = New-Object System.Windows.Forms.ComboBox
$cmbDevice.Location = New-Object System.Drawing.Point(20, 77)
$cmbDevice.Size = New-Object System.Drawing.Size(328, 28)
$cmbDevice.DropDownStyle = "DropDownList"
$cmbDevice.Font = $fontInput
$cmbDevice.BackColor = $bgCard
$cmbDevice.ForeColor = $fgText
$form.Controls.Add($cmbDevice)

$btnRefreshDev = New-Object System.Windows.Forms.Button
$btnRefreshDev.Text = "R"
$btnRefreshDev.Font = $fontLabel
$btnRefreshDev.Location = New-Object System.Drawing.Point(354, 76)
$btnRefreshDev.Size = New-Object System.Drawing.Size(32, 26)
$btnRefreshDev.BackColor = $bgCard
$btnRefreshDev.ForeColor = $accentCy
$btnRefreshDev.FlatStyle = "Flat"
$form.Controls.Add($btnRefreshDev)

function Populate-Devices($preferred) {
  $cmbDevice.Items.Clear()
  $list = Get-DshowAudioDevices
  foreach ($d in $list) { [void]$cmbDevice.Items.Add($d) }
  if ($cmbDevice.Items.Count -gt 0) {
    $idx = $cmbDevice.Items.IndexOf($preferred)
    $cmbDevice.SelectedIndex = if ($idx -ge 0) { $idx } else { 0 }
  }
}
Populate-Devices $cfg.device
$btnRefreshDev.Add_Click({ Populate-Devices ([string]$cmbDevice.SelectedItem) })

# Title
Add-FieldLabel "BROADCAST TITLE" 118
$txtTitle = New-Object System.Windows.Forms.TextBox
$txtTitle.Location = New-Object System.Drawing.Point(20, 137)
$txtTitle.Size = New-Object System.Drawing.Size(366, 26)
$txtTitle.Text = $cfg.title
Style-TextBox $txtTitle
$form.Controls.Add($txtTitle)

# Artist
Add-FieldLabel "ARTIST / DJ NAME" 174
$txtArtist = New-Object System.Windows.Forms.TextBox
$txtArtist.Location = New-Object System.Drawing.Point(20, 193)
$txtArtist.Size = New-Object System.Drawing.Size(366, 26)
$txtArtist.Text = $cfg.artist
Style-TextBox $txtArtist
$form.Controls.Add($txtArtist)

# Server URL
Add-FieldLabel "SERVER URL (Termux LAN)" 230
$txtServer = New-Object System.Windows.Forms.TextBox
$txtServer.Location = New-Object System.Drawing.Point(20, 249)
$txtServer.Size = New-Object System.Drawing.Size(366, 26)
$txtServer.Text = $cfg.serverUrl
Style-TextBox $txtServer
$form.Controls.Add($txtServer)

# DJ Password
Add-FieldLabel "DJ PASSWORD" 286
$txtKey = New-Object System.Windows.Forms.TextBox
$txtKey.Location = New-Object System.Drawing.Point(20, 305)
$txtKey.Size = New-Object System.Drawing.Size(366, 26)
$txtKey.PasswordChar = "*"
$txtKey.Text = $cfg.djKey
Style-TextBox $txtKey
$form.Controls.Add($txtKey)

# Main toggle button
$btnToggle = New-Object System.Windows.Forms.Button
$btnToggle.Text = "GO LIVE"
$btnToggle.Font = $fontBtn
$btnToggle.Location = New-Object System.Drawing.Point(20, 348)
$btnToggle.Size = New-Object System.Drawing.Size(270, 44)
$btnToggle.BackColor = $accentCy
$btnToggle.ForeColor = [System.Drawing.Color]::FromArgb(5, 10, 18)
$btnToggle.FlatStyle = "Flat"
$btnToggle.FlatAppearance.BorderSize = 0
$btnToggle.Cursor = [System.Windows.Forms.Cursors]::Hand
$form.Controls.Add($btnToggle)

# Open site button
$btnOpen = New-Object System.Windows.Forms.Button
$btnOpen.Text = "OPEN SITE"
$btnOpen.Font = $fontLabel
$btnOpen.Location = New-Object System.Drawing.Point(298, 348)
$btnOpen.Size = New-Object System.Drawing.Size(88, 44)
$btnOpen.BackColor = $bgCard
$btnOpen.ForeColor = $fgText
$btnOpen.FlatStyle = "Flat"
$btnOpen.Cursor = [System.Windows.Forms.Cursors]::Hand
$btnOpen.Add_Click({ Start-Process "https://jmf-radio.pages.dev/?host=1" })
$form.Controls.Add($btnOpen)

# Status bar line
$lblStatus = New-Object System.Windows.Forms.Label
$lblStatus.Text = "Ready. OPEN SITE launches silent 3D monitor (?host=1)."
$lblStatus.Font = $fontStat
$lblStatus.ForeColor = $fgMuted
$lblStatus.Location = New-Object System.Drawing.Point(20, 404)
$lblStatus.Size = New-Object System.Drawing.Size(366, 36)
$form.Controls.Add($lblStatus)

function Set-LiveUI($live) {
  $script:IsLive = $live
  if ($live) {
    $btnToggle.Text = "STOP BROADCAST"
    $btnToggle.BackColor = $accentPk
    $btnToggle.ForeColor = [System.Drawing.Color]::White
    $lblBadge.Text = "ON AIR"
    $lblBadge.ForeColor = [System.Drawing.Color]::White
    $lblBadge.BackColor = $accentPk
    $cmbDevice.Enabled = $false
    $btnRefreshDev.Enabled = $false
  } else {
    $btnToggle.Text = "GO LIVE"
    $btnToggle.BackColor = $accentCy
    $btnToggle.ForeColor = [System.Drawing.Color]::FromArgb(5, 10, 18)
    $lblBadge.Text = "OFFLINE"
    $lblBadge.ForeColor = $fgMuted
    $lblBadge.BackColor = $bgCard
    $cmbDevice.Enabled = $true
    $btnRefreshDev.Enabled = $true
  }
}

function Stop-Broadcast {
  if ($null -ne $script:SenderProc) {
    try {
      if (-not $script:SenderProc.HasExited) {
        # Kill entire process tree (node + ffmpeg child)
        & taskkill /PID $script:SenderProc.Id /T /F | Out-Null
      }
    } catch {}
    $script:SenderProc = $null
  }
  Send-LiveStop $txtServer.Text.Trim() $txtKey.Text.Trim()
  $script:StartTime = $null
  Set-LiveUI $false
  $lblStatus.ForeColor = $fgMuted
  $lblStatus.Text = "Stopped. Radio returned to AutoDJ."
}

function Start-Broadcast {
  $device = [string]$cmbDevice.SelectedItem
  if (-not $device) {
    $lblStatus.ForeColor = $accentPk
    $lblStatus.Text = "Error: No audio input selected."
    return
  }
  if (-not (Test-Path $SenderScript)) {
    $lblStatus.ForeColor = $accentPk
    $lblStatus.Text = "Error: live-sender.js not found."
    return
  }

  $newCfg = [ordered]@{
    serverUrl = $txtServer.Text.Trim()
    device    = $device
    title     = if ($txtTitle.Text.Trim()) { $txtTitle.Text.Trim() } else { "Live PC / Spotify Set" }
    artist    = if ($txtArtist.Text.Trim()) { $txtArtist.Text.Trim() } else { "JMF Live" }
    bitrate   = $cfg.bitrate
    djKey     = $txtKey.Text.Trim()
  }
  Save-Config $newCfg

  $argList = @(
    "`"$SenderScript`"",
    "--yes",
    "--url", "`"$($newCfg.serverUrl)`"",
    "--device", "`"$($newCfg.device)`"",
    "--title", "`"$($newCfg.title)`"",
    "--artist", "`"$($newCfg.artist)`"",
    "--bitrate", "`"$($newCfg.bitrate)`""
  )
  if ($newCfg.djKey) {
    $argList += @("--key", "`"$($newCfg.djKey)`"")
  }

  try {
    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = "node"
    $psi.Arguments = ($argList -join " ")
    $psi.WorkingDirectory = $RepoDir
    $psi.UseShellExecute = $false
    $psi.CreateNoWindow = $true
    $script:SenderProc = [System.Diagnostics.Process]::Start($psi)
    $script:StartTime = Get-Date
    Set-LiveUI $true
    $lblStatus.ForeColor = $accentGn
    $lblStatus.Text = "Connecting to $($newCfg.serverUrl)..."
  } catch {
    $lblStatus.ForeColor = $accentPk
    $lblStatus.Text = "Launch error: $($_.Exception.Message)"
  }
}

$btnToggle.Add_Click({
  if ($script:IsLive) { Stop-Broadcast } else { Start-Broadcast }
})

# Periodic UI timer (elapsed duration + server live check every ~4s)
$timer = New-Object System.Windows.Forms.Timer
$timer.Interval = 1000
$script:TickCount = 0
$timer.Add_Tick({
  $script:TickCount++
  if ($script:IsLive -and $null -ne $script:SenderProc) {
    if ($script:SenderProc.HasExited) {
      $code = $script:SenderProc.ExitCode
      $script:SenderProc = $null
      $script:StartTime = $null
      Set-LiveUI $false
      $lblStatus.ForeColor = $accentPk
      $lblStatus.Text = "Sender stopped (code $code). Check DJ password/server."
      return
    }
    $elapsed = (Get-Date) - $script:StartTime
    $timeStr = "{0:mm\:ss}" -f $elapsed
    if ($elapsed.TotalHours -ge 1) {
      $timeStr = "{0:hh\:mm\:ss}" -f $elapsed
    }
    if ($script:TickCount % 4 -eq 0) {
      try {
        $url = ($txtServer.Text.Trim().TrimEnd("/")) + "/api/track"
        $resp = Invoke-RestMethod -Uri $url -TimeoutSec 2 -ErrorAction SilentlyContinue
        if ($resp -and $resp.live) {
          $listeners = [int]$resp.live.listeners
          $lblStatus.ForeColor = $accentGn
          $lblStatus.Text = "ON AIR  $timeStr  |  Live listeners: $listeners"
        }
      } catch {}
    } else {
      if ($lblStatus.Text -match '^ON AIR\s+\S+') {
        $lblStatus.Text = ($lblStatus.Text -replace '^ON AIR\s+\S+', "ON AIR  $timeStr")
      } else {
        $lblStatus.ForeColor = $accentGn
        $lblStatus.Text = "ON AIR  $timeStr  |  Streaming..."
      }
    }
  }
})
$timer.Start()

$form.Add_FormClosing({
  $timer.Stop()
  if ($script:IsLive) { Stop-Broadcast }
})

[void]$form.ShowDialog()
