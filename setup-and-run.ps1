[CmdletBinding(PositionalBinding = $false)]
param(
  [switch]$InstallAgentTools,
  [string]$Mode = '',
  [string]$Speed = '',
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$AutomatorArgs
)

$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

function Refresh-Path {
  $machinePath = [System.Environment]::GetEnvironmentVariable('Path', 'Machine')
  $userPath = [System.Environment]::GetEnvironmentVariable('Path', 'User')
  $env:Path = "$machinePath;$userPath"
}

function Resolve-ModeValue([string]$raw) {
  if ([string]::IsNullOrWhiteSpace($raw)) { return '' }
  switch ($raw.Trim().ToLowerInvariant()) {
    '1'      { return 'system' }
    'system' { return 'system' }
    '2'      { return 'algo' }
    'algo'   { return 'algo' }
    default  { throw "Invalid subject '$raw'. Expected 'system' or 'algo' (or 1 / 2)." }
  }
}

function Resolve-SpeedValue([string]$raw) {
  if ([string]::IsNullOrWhiteSpace($raw)) { return '' }
  switch ($raw.Trim().ToLowerInvariant()) {
    '1'      { return 'normal' }
    'normal' { return 'normal' }
    '2'      { return 'fast' }
    'fast'   { return 'fast' }
    default  { throw "Invalid speed '$raw'. Expected 'normal' or 'fast' (or 1 / 2)." }
  }
}

# Extract --mode / --speed / --fast / --normal so both PowerShell and CLI flags work
$forwardedArgs = @()
$parsedMode = Resolve-ModeValue $Mode
$parsedSpeed = Resolve-SpeedValue $Speed
if ($AutomatorArgs) {
  for ($i = 0; $i -lt $AutomatorArgs.Count; $i++) {
    $arg = $AutomatorArgs[$i]
    if ($arg -eq '--mode') {
      if ($i + 1 -ge $AutomatorArgs.Count) {
        throw 'Missing value after --mode. Expected system or algo.'
      }
      $parsedMode = Resolve-ModeValue $AutomatorArgs[++$i]
    } elseif ($arg -like '--mode=*') {
      $parsedMode = Resolve-ModeValue ($arg.Substring('--mode='.Length))
    } elseif ($arg -eq '--speed') {
      if ($i + 1 -ge $AutomatorArgs.Count) {
        throw 'Missing value after --speed. Expected normal or fast.'
      }
      $parsedSpeed = Resolve-SpeedValue $AutomatorArgs[++$i]
    } elseif ($arg -like '--speed=*') {
      $parsedSpeed = Resolve-SpeedValue ($arg.Substring('--speed='.Length))
    } elseif ($arg -eq '--fast') {
      $parsedSpeed = 'fast'
    } elseif ($arg -eq '--normal') {
      $parsedSpeed = 'normal'
    } else {
      $forwardedArgs += $arg
    }
  }
}

Write-Host '=== Testpad Automator Setup & Launcher ===' -ForegroundColor Cyan

# 1. Ensure Node.js & npm are installed
if (-not (Get-Command node -ErrorAction SilentlyContinue) -or -not (Get-Command npm -ErrorAction SilentlyContinue)) {
  Write-Host 'Node.js / npm not found. Installing OpenJS.NodeJS.LTS via winget...' -ForegroundColor Yellow
  if (Get-Command winget -ErrorAction SilentlyContinue) {
    winget install -e --id OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
    Refresh-Path
  }
  if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    throw 'Node.js installation failed or requires restarting your terminal. Install Node.js LTS from https://nodejs.org/ and re-run.'
  }
}

Write-Host ("Node: {0} | npm: {1}" -f (node -v), (npm -v)) -ForegroundColor Green

# 2. Ensure npm dependencies are installed
if (-not (Test-Path (Join-Path $PSScriptRoot 'node_modules\playwright'))) {
  Write-Host 'Installing npm dependencies (playwright)...' -ForegroundColor Yellow
  npm install
}

# 3. Ensure Playwright Chromium binary is installed
Write-Host 'Verifying Playwright Chromium browser binary...' -ForegroundColor Yellow
npx playwright install chromium

# 4. Optional AI agent tools & skills
if ($InstallAgentTools) {
  & (Join-Path $PSScriptRoot 'install-agent-tools.ps1')
}

# 5. Ensure .env exists from .env.example
$envPath = Join-Path $PSScriptRoot '.env'
$examplePath = Join-Path $PSScriptRoot '.env.example'
if (-not (Test-Path $envPath) -and (Test-Path $examplePath)) {
  Copy-Item $examplePath $envPath
  Write-Host 'Created .env from .env.example (you can edit .env anytime or enter credentials at prompt).' -ForegroundColor Yellow
}

# 6. Select target subject (interactive prompt unless -Mode / --mode was provided)
if ([string]::IsNullOrWhiteSpace($parsedMode)) {
  Write-Host ''
  Write-Host 'Choose which Testpad automator to run:' -ForegroundColor Cyan
  Write-Host '  [1] System Design MCQs (24CSE0318)'
  Write-Host '  [2] Algorithm Design Assignments (24CSE0317)'
  $choice = Read-Host 'Enter 1 or 2'
  $parsedMode = Resolve-ModeValue $choice
}

# 7. Select execution speed mode (Normal vs Fast)
if ([string]::IsNullOrWhiteSpace($parsedSpeed)) {
  Write-Host ''
  Write-Host 'Choose execution speed mode:' -ForegroundColor Cyan
  Write-Host '  [1] Normal mode (1 Chrome window, sequential)'
  if ($parsedMode -eq 'algo') {
    Write-Host '  [2] Fast mode (4 parallel Chrome windows: W1=A1, W2=A3, W3=A5, W4=A2+A4)'
  } else {
    Write-Host '  [2] Fast mode (4 parallel Chrome windows across questions)'
  }
  $speedChoice = Read-Host 'Enter 1 or 2'
  $parsedSpeed = Resolve-SpeedValue $speedChoice
}

if ($parsedSpeed -eq 'fast') {
  $forwardedArgs += '--fast'
}

$speedLabel = if ($parsedSpeed -eq 'fast') { 'Fast Mode (4 Chrome windows)' } else { 'Normal Mode' }

if ($parsedMode -eq 'system') {
  $targetScript = Join-Path $PSScriptRoot 'automator.js'
  Write-Host "Launching System Design MCQ Automator (24CSE0318) - $speedLabel..." -ForegroundColor Cyan
} else {
  $targetScript = Join-Path $PSScriptRoot 'algo-automator.js'
  Write-Host "Launching Algorithm Design Automator (24CSE0317) - $speedLabel..." -ForegroundColor Cyan
}

node $targetScript @forwardedArgs
if ($LASTEXITCODE -ne 0) {
  exit $LASTEXITCODE
}
