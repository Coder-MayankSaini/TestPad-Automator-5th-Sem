$ErrorActionPreference = 'Stop'

Write-Host '=== Installing Playwright Agent Tools & Skills ===' -ForegroundColor Cyan

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  throw 'npm is required. Run setup-and-run.ps1 first to install Node.js.'
}

Write-Host 'Installing @playwright/mcp@latest and @playwright/cli@latest globally...' -ForegroundColor Yellow
npm install -g @playwright/mcp@latest @playwright/cli@latest

Write-Host 'Installing official OpenAI playwright skill...' -ForegroundColor Yellow
npx --yes skills add openai/skills --skill playwright -g -y

# Configure Antigravity mcp_config.json if present and missing playwright entry
$mcpConfigPath = Join-Path $env:USERPROFILE '.gemini\config\mcp_config.json'
if (Test-Path $mcpConfigPath) {
  $json = Get-Content $mcpConfigPath -Raw | ConvertFrom-Json
  if (-not $json.mcpServers) {
    $json | Add-Member -NotePropertyName mcpServers -NotePropertyValue ([pscustomobject]@{})
  }
  if (-not $json.mcpServers.playwright) {
    $pwEntry = [pscustomobject]@{
      command = 'npx'
      args    = @('-y', '@playwright/mcp@latest')
    }
    $json.mcpServers | Add-Member -NotePropertyName playwright -NotePropertyValue $pwEntry
    $json | ConvertTo-Json -Depth 10 | Set-Content $mcpConfigPath -Encoding UTF8
    Write-Host "Added Playwright MCP entry to $mcpConfigPath" -ForegroundColor Green
  } else {
    Write-Host "Playwright MCP entry already configured in $mcpConfigPath" -ForegroundColor Green
  }
}

Write-Host 'Agent tools and skills installation complete.' -ForegroundColor Green
