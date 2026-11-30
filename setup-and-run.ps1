[CmdletBinding(PositionalBinding = $false)]
param(
  [switch]$InstallAgentTools,
  [string]$Mode = '',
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
    default  { throw "Invalid mode '$raw'. Expected 'system' or 'algo' (or 1 / 2)." }
  }
}

# Extract --mode / --mode=... from remaining args so both -Mode and --mode work
$forwardedArgs = @()
$parsedMode = Resolve-ModeValue $Mode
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

# 6. Select target automator mode (interactive prompt unless -Mode / --mode was provided)
if ([string]::IsNullOrWhiteSpace($parsedMode)) {
  Write-Host ''
  Write-Host 'Choose which Testpad automator to run:' -ForegroundColor Cyan
  Write-Host '  [1] System Design MCQs (24CSE0318)'
  Write-Host '  [2] Algorithm Design Assignments (24CSE0317)'
  $choice = Read-Host 'Enter 1 or 2'
  $parsedMode = Resolve-ModeValue $choice
}

if ($parsedMode -eq 'system') {
  $targetScript = Join-Path $PSScriptRoot 'automator.js'
  Write-Host 'Launching System Design MCQ Automator (24CSE0318)...' -ForegroundColor Cyan
} else {
  $targetScript = Join-Path $PSScriptRoot 'algo-automator.js'
  Write-Host 'Launching Algorithm Design Automator (24CSE0317)...' -ForegroundColor Cyan
}

node $targetScript @forwardedArgs
if ($LASTEXITCODE -ne 0) {
  exit $LASTEXITCODE
}
