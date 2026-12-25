param(
    [string]$SkillsDir = (Join-Path $PSScriptRoot "..\skills"),
    [string]$OutDir = (Join-Path $PSScriptRoot "downloads"),
    [switch]$IncludeLocal
)

$ErrorActionPreference = "Stop"

# Keep in sync with server/src/skills.ts LOCAL_ONLY_SKILLS
$LocalOnly = @(
    "faber-api",
    "faber-docker",
    "faber-env",
    "faber-logs",
    "faber-mail",
    "faber-migrate",
    "faber-nosql",
    "faber-ports",
    "faber-run-dev",
    "faber-seed",
    "faber-sql",
    "secret-injector"
)

if (!(Test-Path $SkillsDir)) {
    throw "Skills directory not found: $SkillsDir"
}

if (Test-Path $OutDir) {
    Remove-Item -Path (Join-Path $OutDir "*.zip") -Force -ErrorAction SilentlyContinue
} else {
    New-Item -ItemType Directory -Path $OutDir -Force | Out-Null
}

$StagingBundle = Join-Path ([System.IO.Path]::GetTempPath()) ("faber-web-skills-" + [System.Guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $StagingBundle -Force | Out-Null

Add-Type -AssemblyName System.IO.Compression.FileSystem

$Count = 0
Get-ChildItem -Path $SkillsDir -Directory | Sort-Object Name | ForEach-Object {
    $Name = $_.Name
    if (-not $IncludeLocal -and ($LocalOnly -contains $Name)) {
        return
    }
    $SkillMd = Join-Path $_.FullName "SKILL.md"
    if (!(Test-Path $SkillMd)) {
        return
    }

    $SkillStage = Join-Path ([System.IO.Path]::GetTempPath()) ("faber-skill-" + $Name + "-" + [System.Guid]::NewGuid().ToString("N"))
    New-Item -ItemType Directory -Path (Join-Path $SkillStage $Name) -Force | Out-Null
    Copy-Item -Path (Join-Path $_.FullName "*") -Destination (Join-Path $SkillStage $Name) -Recurse -Force
    $ZipPath = Join-Path $OutDir "$Name.zip"
    if (Test-Path $ZipPath) { Remove-Item $ZipPath -Force }
    [System.IO.Compression.ZipFile]::CreateFromDirectory($SkillStage, $ZipPath, [System.IO.Compression.CompressionLevel]::Optimal, $false)
    Remove-Item -Path $SkillStage -Recurse -Force -ErrorAction SilentlyContinue

    Copy-Item -Path $_.FullName -Destination (Join-Path $StagingBundle $Name) -Recurse -Force
    $Count++
}

$BundleZip = Join-Path $OutDir "faber-web-skills.zip"
if (Test-Path $BundleZip) { Remove-Item $BundleZip -Force }
[System.IO.Compression.ZipFile]::CreateFromDirectory($StagingBundle, $BundleZip, [System.IO.Compression.CompressionLevel]::Optimal, $false)
Remove-Item -Path $StagingBundle -Recurse -Force -ErrorAction SilentlyContinue

Write-Host "Packaged $Count skill zip(s) + faber-web-skills.zip into $OutDir"
