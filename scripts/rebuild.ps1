param(
  [string]$CliPath = "npx @nerviq/cli"
)

$ErrorActionPreference = "Stop"

function Invoke-Nerviq {
  param(
    [string]$WorkingDir,
    [string[]]$Arguments,
    [string]$OutFile = ""
  )

  if (Test-Path $CliPath) {
    $cmd = @("node", $CliPath) + $Arguments
  } else {
    $cmd = $CliPath.Split(" ") + $Arguments
  }

  Push-Location $WorkingDir
  try {
    if ($OutFile) {
      & $cmd[0] $cmd[1..($cmd.Length - 1)] | Out-File -FilePath $OutFile -Encoding utf8
    } else {
      & $cmd[0] $cmd[1..($cmd.Length - 1)]
    }
  } finally {
    Pop-Location
  }
}

$root = Split-Path -Parent $MyInvocation.MyCommand.Path | Split-Path -Parent
$archetypes = @(
  "node-api-service",
  "python-ml-service",
  "go-payments-service",
  "flutter-mobile-app",
  "platform-monorepo"
)

foreach ($name in $archetypes) {
  $base = Join-Path $root "archetypes\$name"
  $before = Join-Path $base "before"
  $after = Join-Path $base "after"
  $reports = Join-Path $base "reports"

  if (Test-Path $after) { Remove-Item -Recurse -Force $after }
  if (Test-Path $reports) { Remove-Item -Recurse -Force $reports }

  New-Item -ItemType Directory -Path $reports | Out-Null
  Copy-Item -Recurse $before $after

  Invoke-Nerviq -WorkingDir $before -Arguments @("audit", "--full", "--json") -OutFile (Join-Path $reports "audit-before.json")
  Invoke-Nerviq -WorkingDir $before -Arguments @("harmony-audit", "--json") -OutFile (Join-Path $reports "harmony-before.json")
  Invoke-Nerviq -WorkingDir $before -Arguments @("benchmark", "--out", (Join-Path $reports "benchmark.md"))

  Invoke-Nerviq -WorkingDir $after -Arguments @("setup", "--auto")
  Invoke-Nerviq -WorkingDir $after -Arguments @("fix", "--all-critical", "--auto")
  Invoke-Nerviq -WorkingDir $after -Arguments @("audit", "--full", "--json") -OutFile (Join-Path $reports "audit-after.json")
  Invoke-Nerviq -WorkingDir $after -Arguments @("harmony-audit", "--json") -OutFile (Join-Path $reports "harmony-after.json")

  $afterState = Join-Path $after ".nerviq"
  if (Test-Path $afterState) {
    Remove-Item -Recurse -Force $afterState
  }
}
