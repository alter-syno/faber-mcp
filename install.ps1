<#
.SYNOPSIS
  Faber SQL - Universal MCP installer, updater, and uninstaller for Windows (PowerShell 5.1+ / 7+).
.DESCRIPTION
  Installs, updates, or uninstalls the Faber SQL MCP server and registers it with
  Antigravity, Claude Code, Claude Desktop, Cursor, Windsurf, Gemini CLI, Codex CLI,
  GitHub Copilot (VS Code), Cline, Roo Code, Devin, OpenCode, Continue, Zed, or a custom config file.
.EXAMPLE
  .\install.ps1
.EXAMPLE
  .\install.ps1 -Action install -Agent antigravity -Yes
.EXAMPLE
  .\install.ps1 -Action install -Agent all -Port 3306 -User root
.EXAMPLE
  .\install.ps1 -Action uninstall -Agent cursor
#>
[CmdletBinding()]
param(
    [ValidateSet('install', 'update', 'uninstall', '')]
    [string]$Action = '',

    [ValidateSet('antigravity', 'claude-code', 'claude-desktop', 'cursor', 'windsurf', 'gemini', 'codex', 'copilot', 'cline', 'roo-code', 'devin', 'opencode', 'continue', 'zed', 'custom', 'all', '')]
    [string]$Agent = '',

    [string]$InstallDir = '',
    [string]$ConfigPath = '',
    [string]$DbHost = '127.0.0.1',
    [string]$DbPort = '3306',
    [string]$DbUser = 'root',
    [string]$DbPassword = '',
    [string]$Database = '',
    [switch]$Plugin,
    [switch]$DryRun,
    [switch]$Yes
)

$ErrorActionPreference = 'Stop'

$RepoSlug = if ($env:FABER_SQL_REPO) { $env:FABER_SQL_REPO } else { 'alter-syno/faber-sql' }
$Branch   = if ($env:FABER_SQL_BRANCH) { $env:FABER_SQL_BRANCH } else { 'main' }

if (-not $InstallDir) {
    $scriptDir = if ($PSScriptRoot) { $PSScriptRoot } else { '' }
    if ($scriptDir -and (Test-Path (Join-Path $scriptDir 'package.json'))) {
        $InstallDir = $scriptDir
    } else {
        $InstallDir = Join-Path $HOME '.faber-sql'
    }
}

$AllAgents = @(
    'antigravity', 'claude-code', 'claude-desktop', 'cursor', 'windsurf',
    'gemini', 'codex', 'copilot', 'cline', 'roo-code',
    'devin', 'opencode', 'continue', 'zed'
)

function Read-Choice {
    param([string]$Prompt, [string]$Default)
    if ($Yes) { return $Default }
    $ans = Read-Host $Prompt
    if ([string]::IsNullOrWhiteSpace($ans)) { return $Default }
    return $ans.Trim()
}

function Get-AgentConfigInfo {
    param([string]$Name)
    $appData = $env:APPDATA
    switch ($Name) {
        'antigravity'    { return @{ Path = (Join-Path $HOME '.gemini\config\mcp_config.json'); Format = 'mcpServers' } }
        'claude-code'    { return @{ Path = (Join-Path $HOME '.claude.json'); Format = 'mcpServers' } }
        'claude-desktop' { return @{ Path = (Join-Path $appData 'Claude\claude_desktop_config.json'); Format = 'mcpServers' } }
        'cursor'         { return @{ Path = (Join-Path $HOME '.cursor\mcp.json'); Format = 'mcpServers' } }
        'windsurf'       { return @{ Path = (Join-Path $HOME '.codeium\windsurf\mcp_config.json'); Format = 'mcpServers' } }
        'gemini'         { return @{ Path = (Join-Path $HOME '.gemini\settings.json'); Format = 'mcpServers' } }
        'codex'          { return @{ Path = (Join-Path $HOME '.codex\config.toml'); Format = 'toml' } }
        'copilot'        { return @{ Path = (Join-Path $appData 'Code\User\mcp.json'); Format = 'vscodeServers' } }
        'cline'          { return @{ Path = (Join-Path $appData 'Code\User\globalStorage\saoudrizwan.claude-dev\settings\cline_mcp_settings.json'); Format = 'cline' } }
        'roo-code'       { return @{ Path = (Join-Path $appData 'Code\User\globalStorage\rooveterinaryinc.roo-cline\settings\mcp_settings.json'); Format = 'cline' } }
        'devin'          { return @{ Path = (Join-Path $appData 'devin\mcp_config.json'); Format = 'mcpServers'; ExtraPaths = @((Join-Path $HOME '.codeium\windsurf\mcp_config.json')) } }
        'opencode'       { return @{ Path = (Join-Path $HOME '.config\opencode\opencode.json'); Format = 'opencode' } }
        'continue'       { return @{ Path = (Join-Path $HOME '.continue\config.json'); Format = 'continue' } }
        'zed'            { return @{ Path = (Join-Path $appData 'Zed\settings.json'); Format = 'zed' } }
        'custom'         { return @{ Path = $ConfigPath; Format = 'mcpServers' } }
    }
    throw "Unknown agent: $Name"
}

function ConvertTo-ForwardPath {
    param([string]$P)
    return ($P -replace '\\', '/')
}

function Ensure-ServerSource {
    param([string]$TargetDir, [bool]$IsUpdate)
    if (Test-Path (Join-Path $TargetDir 'package.json')) {
        if ($IsUpdate -and (Test-Path (Join-Path $TargetDir '.git')) -and (Get-Command git -ErrorAction SilentlyContinue)) {
            Write-Host "  Updating repository in $TargetDir ..." -ForegroundColor Cyan
            if (-not $DryRun) {
                Push-Location $TargetDir
                try { git pull --ff-only } finally { Pop-Location }
            }
        }
        return
    }

    Write-Host "  Downloading Faber SQL to $TargetDir ..." -ForegroundColor Cyan
    if ($DryRun) { return }

    if (Get-Command git -ErrorAction SilentlyContinue) {
        git clone --depth 1 --branch $Branch "https://github.com/$RepoSlug.git" $TargetDir
    } else {
        $zipPath = Join-Path ([System.IO.Path]::GetTempPath()) "faber-sql-$([guid]::NewGuid().ToString('N')).zip"
        $extractDir = Join-Path ([System.IO.Path]::GetTempPath()) "faber-sql-$([guid]::NewGuid().ToString('N'))"
        $url = "https://github.com/$RepoSlug/archive/refs/heads/$Branch.zip"
        Invoke-WebRequest -Uri $url -OutFile $zipPath -UseBasicParsing
        Expand-Archive -Path $zipPath -DestinationPath $extractDir -Force
        $inner = Get-ChildItem $extractDir -Directory | Select-Object -First 1
        New-Item -ItemType Directory -Force -Path (Split-Path $TargetDir -Parent) | Out-Null
        Move-Item -Path $inner.FullName -Destination $TargetDir -Force
        Remove-Item $zipPath, $extractDir -Recurse -Force -ErrorAction SilentlyContinue
    }
}

function Build-Server {
    param([string]$TargetDir)
    Write-Host "  Installing dependencies and building..." -ForegroundColor Cyan
    if ($DryRun) { return }

    Push-Location $TargetDir
    try {
        if (Get-Command bun -ErrorAction SilentlyContinue) {
            bun install
        } else {
            npm install
        }
        if ($LASTEXITCODE -ne 0) {
            throw "Dependency installation failed (exit code $LASTEXITCODE)."
        }
        node node_modules/typescript/bin/tsc
        if ($LASTEXITCODE -ne 0) {
            throw "TypeScript build failed (exit code $LASTEXITCODE)."
        }
    } finally {
        Pop-Location
    }
}

function Update-JsonConfig {
    param(
        [string]$FilePath,
        [string]$Format,
        [string]$EntryJs,
        [hashtable]$EnvVars,
        [bool]$Remove
    )
    if ($DryRun) {
        $verb = if ($Remove) { 'Remove' } else { 'Write' }
        Write-Host "  [dry-run] $verb faber-sql in $FilePath ($Format)"
        return
    }

    $parent = Split-Path $FilePath -Parent
    if ($parent -and -not (Test-Path $parent)) {
        New-Item -ItemType Directory -Force -Path $parent | Out-Null
    }

    $data = @{}
    if (Test-Path $FilePath) {
        $raw = Get-Content $FilePath -Raw -ErrorAction SilentlyContinue
        if (-not [string]::IsNullOrWhiteSpace($raw)) {
            $parsed = $raw | ConvertFrom-Json
            foreach ($prop in $parsed.PSObject.Properties) {
                $data[$prop.Name] = $prop.Value
            }
        }
    }

    $entryForward = ConvertTo-ForwardPath $EntryJs

    switch ($Format) {
        'mcpServers' {
            if (-not $data.ContainsKey('mcpServers') -or $null -eq $data['mcpServers']) {
                $data['mcpServers'] = [ordered]@{}
            } elseif ($data['mcpServers'] -is [pscustomobject]) {
                $ht = [ordered]@{}
                foreach ($p in $data['mcpServers'].PSObject.Properties) { $ht[$p.Name] = $p.Value }
                $data['mcpServers'] = $ht
            }
            if ($Remove) {
                $data['mcpServers'].Remove('faber-sql')
            } else {
                $data['mcpServers']['faber-sql'] = [ordered]@{
                    command = 'node'
                    args    = @($entryForward)
                    env     = $EnvVars
                }
            }
        }
        'cline' {
            if (-not $data.ContainsKey('mcpServers') -or $null -eq $data['mcpServers']) {
                $data['mcpServers'] = [ordered]@{}
            } elseif ($data['mcpServers'] -is [pscustomobject]) {
                $ht = [ordered]@{}
                foreach ($p in $data['mcpServers'].PSObject.Properties) { $ht[$p.Name] = $p.Value }
                $data['mcpServers'] = $ht
            }
            if ($Remove) {
                $data['mcpServers'].Remove('faber-sql')
            } else {
                $data['mcpServers']['faber-sql'] = [ordered]@{
                    command     = 'node'
                    args        = @($entryForward)
                    env         = $EnvVars
                    disabled    = $false
                    autoApprove = @()
                }
            }
        }
        'vscodeServers' {
            if (-not $data.ContainsKey('servers') -or $null -eq $data['servers']) {
                $data['servers'] = [ordered]@{}
            } elseif ($data['servers'] -is [pscustomobject]) {
                $ht = [ordered]@{}
                foreach ($p in $data['servers'].PSObject.Properties) { $ht[$p.Name] = $p.Value }
                $data['servers'] = $ht
            }
            if ($Remove) {
                $data['servers'].Remove('faber-sql')
            } else {
                $data['servers']['faber-sql'] = [ordered]@{
                    type    = 'stdio'
                    command = 'node'
                    args    = @($entryForward)
                    env     = $EnvVars
                }
            }
        }
        'opencode' {
            if (-not $data.ContainsKey('mcp') -or $null -eq $data['mcp']) {
                $data['mcp'] = [ordered]@{}
            } elseif ($data['mcp'] -is [pscustomobject]) {
                $ht = [ordered]@{}
                foreach ($p in $data['mcp'].PSObject.Properties) { $ht[$p.Name] = $p.Value }
                $data['mcp'] = $ht
            }
            if ($Remove) {
                $data['mcp'].Remove('faber-sql')
            } else {
                $data['mcp']['faber-sql'] = [ordered]@{
                    type        = 'local'
                    command     = @('node', $entryForward)
                    enabled     = $true
                    environment = $EnvVars
                }
            }
        }
        'zed' {
            if (-not $data.ContainsKey('context_servers') -or $null -eq $data['context_servers']) {
                $data['context_servers'] = [ordered]@{}
            } elseif ($data['context_servers'] -is [pscustomobject]) {
                $ht = [ordered]@{}
                foreach ($p in $data['context_servers'].PSObject.Properties) { $ht[$p.Name] = $p.Value }
                $data['context_servers'] = $ht
            }
            if ($Remove) {
                $data['context_servers'].Remove('faber-sql')
            } else {
                $data['context_servers']['faber-sql'] = [ordered]@{
                    command = [ordered]@{
                        path = 'node'
                        args = @($entryForward)
                        env  = $EnvVars
                    }
                }
            }
        }
        'continue' {
            $list = @()
            if ($data.ContainsKey('mcpServers') -and $null -ne $data['mcpServers']) {
                $list = @($data['mcpServers'] | Where-Object { $_.name -ne 'faber-sql' })
            }
            if (-not $Remove) {
                $list += [ordered]@{
                    name    = 'faber-sql'
                    command = 'node'
                    args    = @($entryForward)
                    env     = $EnvVars
                }
            }
            $data['mcpServers'] = $list
        }
    }

    $json = $data | ConvertTo-Json -Depth 12
    [System.IO.File]::WriteAllText($FilePath, $json + "`n", (New-Object System.Text.UTF8Encoding($false)))
    Write-Host "  Updated $FilePath" -ForegroundColor Green
}

function Update-TomlConfig {
    param(
        [string]$FilePath,
        [string]$EntryJs,
        [hashtable]$EnvVars,
        [bool]$Remove
    )
    if ($DryRun) {
        $verb = if ($Remove) { 'Remove' } else { 'Write' }
        Write-Host "  [dry-run] $verb faber-sql in $FilePath (toml)"
        return
    }

    $parent = Split-Path $FilePath -Parent
    if ($parent -and -not (Test-Path $parent)) {
        New-Item -ItemType Directory -Force -Path $parent | Out-Null
    }

    $content = if (Test-Path $FilePath) { Get-Content $FilePath -Raw -ErrorAction SilentlyContinue } else { '' }
    if ($null -eq $content) { $content = '' }

    $cleaned = [regex]::Replace($content, '(?ms)\r?\n?\[mcp_servers\.faber-sql\].*?(?=\r?\n\[(?!mcp_servers\.faber-sql\.env)|\z)', '')
    $cleaned = [regex]::Replace($cleaned, '(?ms)\r?\n?\[mcp_servers\.faber-sql\.env\].*?(?=\r?\n\[|\z)', '')

    if (-not $Remove) {
        $entryForward = ConvertTo-ForwardPath $EntryJs
        $envLines = ($EnvVars.GetEnumerator() | ForEach-Object { "$($_.Key) = `"$($_.Value)`"" }) -join "`n"
        $block = @"

[mcp_servers.faber-sql]
command = "node"
args = ["$entryForward"]

[mcp_servers.faber-sql.env]
$envLines
"@
        $cleaned = $cleaned.TrimEnd() + "`n" + $block.TrimStart() + "`n"
    }

    [System.IO.File]::WriteAllText($FilePath, $cleaned.TrimStart(), (New-Object System.Text.UTF8Encoding($false)))
    Write-Host "  Updated $FilePath" -ForegroundColor Green
}

function Update-AntigravityPlugin {
    param(
        [string]$SourceDir,
        [string]$EntryJs,
        [hashtable]$EnvVars,
        [bool]$Remove
    )
    $pluginDir = Join-Path $HOME '.gemini\config\plugins\faber-sql'
    if ($Remove) {
        if ($DryRun) {
            Write-Host "  [dry-run] Remove Antigravity plugin $pluginDir"
            return
        }
        if (Test-Path $pluginDir) {
            Remove-Item -Path $pluginDir -Recurse -Force
            Write-Host "  Removed Antigravity plugin $pluginDir" -ForegroundColor Green
        }
        return
    }

    if ($DryRun) {
        Write-Host "  [dry-run] Install Antigravity plugin to $pluginDir"
        return
    }

    if (Test-Path $pluginDir) {
        Remove-Item -Path $pluginDir -Recurse -Force
    }
    New-Item -ItemType Directory -Force -Path $pluginDir | Out-Null

    foreach ($item in @('plugin.json', 'README.md', 'skills', 'rules', 'icons')) {
        $src = Join-Path $SourceDir $item
        if (Test-Path $src) {
            Copy-Item -Path $src -Destination (Join-Path $pluginDir $item) -Recurse -Force
        }
    }

    $entryForward = ConvertTo-ForwardPath $EntryJs
    $mcpObj = [ordered]@{
        mcpServers = [ordered]@{
            'faber-sql' = [ordered]@{
                command = 'node'
                args    = @($entryForward)
                env     = $EnvVars
            }
        }
    }
    $mcpJson = $mcpObj | ConvertTo-Json -Depth 12
    $mcpPath = Join-Path $pluginDir 'mcp_config.json'
    [System.IO.File]::WriteAllText($mcpPath, $mcpJson + "`n", (New-Object System.Text.UTF8Encoding($false)))
    Write-Host "  Installed Antigravity plugin to $pluginDir" -ForegroundColor Green
}

if (-not $Action) {
    if ($Yes) {
        $Action = 'install'
    } else {
        Write-Host ""
        Write-Host "  Faber SQL - Universal MySQL / MariaDB MCP" -ForegroundColor Cyan
        Write-Host "  -----------------------------------------"
        Write-Host "  1) Install & register with AI agent(s)"
        Write-Host "  2) Update Faber SQL"
        Write-Host "  3) Uninstall from AI agent(s)"
        $c = Read-Choice "  Select action [1]" "1"
        switch ($c) {
            '2'         { $Action = 'update' }
            'update'    { $Action = 'update' }
            '3'         { $Action = 'uninstall' }
            'uninstall' { $Action = 'uninstall' }
            default     { $Action = 'install' }
        }
    }
}

if (-not $Agent) {
    if ($ConfigPath) {
        $Agent = 'custom'
    } elseif ($Yes) {
        $Agent = 'antigravity'
    } else {
        Write-Host ""
        Write-Host "  Select target AI agent:" -ForegroundColor Cyan
        Write-Host "   1) Antigravity"
        Write-Host "   2) Claude Code"
        Write-Host "   3) Claude Desktop"
        Write-Host "   4) Cursor"
        Write-Host "   5) Windsurf"
        Write-Host "   6) Gemini CLI"
        Write-Host "   7) Codex CLI"
        Write-Host "   8) GitHub Copilot (VS Code)"
        Write-Host "   9) Cline"
        Write-Host "  10) Roo Code"
        Write-Host "  11) Devin"
        Write-Host "  12) OpenCode"
        Write-Host "  13) Continue"
        Write-Host "  14) Zed"
        Write-Host "  15) All agents"
        $ac = Read-Choice "  Choice [1]" "1"
        $map = @{
            '1' = 'antigravity'; '2' = 'claude-code'; '3' = 'claude-desktop'; '4' = 'cursor'
            '5' = 'windsurf'; '6' = 'gemini'; '7' = 'codex'; '8' = 'copilot'
            '9' = 'cline'; '10' = 'roo-code'; '11' = 'devin'; '12' = 'opencode'
            '13' = 'continue'; '14' = 'zed'; '15' = 'all'
        }
        $Agent = if ($map.ContainsKey($ac)) { $map[$ac] } else { 'antigravity' }
    }
}

$targets = if ($Agent -eq 'all') { $AllAgents } else { @($Agent) }
$entryJs = Join-Path $InstallDir 'dist\index.js'

if ($Action -ne 'uninstall') {
    Ensure-ServerSource -TargetDir $InstallDir -IsUpdate ($Action -eq 'update')
    Build-Server -TargetDir $InstallDir
}

$envVars = [ordered]@{
    FABER_SQL_HOST     = $DbHost
    FABER_SQL_PORT     = $DbPort
    FABER_SQL_USER     = $DbUser
    FABER_SQL_PASSWORD = $DbPassword
}
if ($Database) {
    $envVars['FABER_SQL_DATABASE'] = $Database
}

$remove = ($Action -eq 'uninstall')

if ($Plugin -or ($targets -contains 'antigravity')) {
    Update-AntigravityPlugin -SourceDir $InstallDir -EntryJs $entryJs -EnvVars $envVars -Remove $remove
}

foreach ($target in $targets) {
    if ($target -eq 'antigravity') {
        $info = Get-AgentConfigInfo -Name 'antigravity'
        if (Test-Path $info.Path) {
            Update-JsonConfig -FilePath $info.Path -Format $info.Format -EntryJs $entryJs -EnvVars $envVars -Remove $true
        }
        continue
    }
    $info = Get-AgentConfigInfo -Name $target
    if (-not $info.Path) {
        Write-Warning "Skipping $target (no config path specified)."
        continue
    }
    $pathsToUpdate = @($info.Path)
    if ($info.ContainsKey('ExtraPaths') -and $info.ExtraPaths) {
        $pathsToUpdate += $info.ExtraPaths
    }
    foreach ($cfgFile in $pathsToUpdate) {
        if ($info.Format -eq 'toml') {
            Update-TomlConfig -FilePath $cfgFile -EntryJs $entryJs -EnvVars $envVars -Remove $remove
        } else {
            Update-JsonConfig -FilePath $cfgFile -Format $info.Format -EntryJs $entryJs -EnvVars $envVars -Remove $remove
        }
    }
}

Write-Host ""
if ($remove) {
    Write-Host "  Faber SQL removed from selected agent config(s)." -ForegroundColor Green
} else {
    Write-Host "  Faber SQL is ready! Restart your AI agent to load the 39 SQL tools." -ForegroundColor Green
}
Write-Host ""
