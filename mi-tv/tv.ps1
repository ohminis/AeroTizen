<#
.SYNOPSIS
  Atajos para iterar sobre el launcher de mi tele (fork ohminis/AeroTizen).

.DESCRIPTION
  .\mi-tv\tv.ps1 preview          Compila la demo escalada y la sirve en http://localhost:8021/demo/
  .\mi-tv\tv.ps1 check            Corre tipos, lint, tests de componentes y tests de Node
  .\mi-tv\tv.ps1 install          Compila el launcher y lo instala en la tele (mismo ID, Native Home sigue)
  .\mi-tv\tv.ps1 official         Reinstala el launcher oficial de AeroTizen (deshace "install")
  .\mi-tv\tv.ps1 status           Estado de la tele y del Home
  .\mi-tv\tv.ps1 home-restore     Vista previa de volver al Home de Samsung; agregar -Yes para aplicarlo

  La IP de la tele se toma de -Ip, de $env:AEROTIZEN_TV_IP o del archivo mi-tv\.tv-ip (excluido de git).
#>
param(
  [Parameter(Mandatory, Position = 0)]
  [ValidateSet('preview', 'check', 'install', 'official', 'status', 'home-restore')]
  [string]$Command,
  [string]$Ip,
  [switch]$Yes
)
$ErrorActionPreference = 'Stop'
$repo = Split-Path $PSScriptRoot -Parent
$cli = Join-Path $env:USERPROFILE '.config\aerotizen\cli-3.2.2\aerotizen.exe'
$ipFile = Join-Path $PSScriptRoot '.tv-ip'

function Get-TvIp {
  if ($Ip) { return $Ip }
  if ($env:AEROTIZEN_TV_IP) { return $env:AEROTIZEN_TV_IP }
  if (Test-Path $ipFile) { return (Get-Content $ipFile -Raw).Trim() }
  throw "Falta la IP de la tele: usá -Ip, `$env:AEROTIZEN_TV_IP o creá mi-tv\.tv-ip"
}

function Invoke-Step([string]$Name, [scriptblock]$Body) {
  Write-Host "== $Name" -ForegroundColor Cyan
  & $Body
  if ($LASTEXITCODE) { throw "$Name falló (código $LASTEXITCODE)" }
}

function Invoke-Cli([string[]]$Arguments) {
  if (-not (Test-Path $cli)) { throw "No encuentro AeroTizen CLI en $cli (ver mi-tv\README.md)" }
  & $cli --tv (Get-TvIp) @Arguments
  if ($LASTEXITCODE) { throw "aerotizen $($Arguments -join ' ') falló (código $LASTEXITCODE)" }
}

Push-Location $repo
try {
  switch ($Command) {
    'preview' {
      Invoke-Step 'Compilar demo' { npm run build:demo }
      Write-Host 'Demo en http://localhost:8021/demo/ (Ctrl+C para cortar). Elegí el diseño en engranaje > Apariencia.'
      python -m http.server 8021 --bind 127.0.0.1 --directory dist
    }
    'check' {
      Invoke-Step 'Tipos' { npm run typecheck }
      Invoke-Step 'Lint' { npm run lint }
      Invoke-Step 'Tests de componentes' { npx vitest run }
      Invoke-Step 'Build' { npm run build }
      Invoke-Step 'Tests de Node' { npm test }
      $changed = @(git diff --name-only HEAD) + @(git ls-files --others --exclude-standard) |
        Where-Object { $_ -match '\.(ts|tsx|css|json|md)$' }
      if ($changed) { Invoke-Step 'Formato (archivos cambiados)' { npx prettier --check --end-of-line auto $changed } }
    }
    'install' {
      Invoke-Step 'Build' { npm run build }
      Invoke-Cli @('install', (Join-Path $repo 'dist\launcher'))
    }
    'official' { Invoke-Cli @('install', 'launcher') }
    'status' {
      Invoke-Cli @('status')
      Invoke-Cli @('home', 'status')
    }
    'home-restore' {
      if ($Yes) { Invoke-Cli @('home', 'restore', '--yes') } else { Invoke-Cli @('home', 'restore') }
    }
  }
}
finally {
  Pop-Location
}
