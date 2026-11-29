param(
  [switch]$InstallAgentTools,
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

# 4. Optional AI agent tools & skills (Playwright MCP + Playwright CLI + OpenAI playwright skill)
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

# 6. Run the automator
Write-Host 'Launching Testpad Automator (visible Chromium)...' -ForegroundColor Cyan
node (Join-Path $PSScriptRoot 'automator.js') @AutomatorArgs
