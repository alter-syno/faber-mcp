<#
.SYNOPSIS
  Faber MCP - Centralized, selectable installer, updater, and uninstaller for Windows (PowerShell 5.1+ / 7+).
.DESCRIPTION
  Lets you choose which Faber MCP server(s) to install (faber-sql, faber-nosql, faber-api,
  faber-env, faber-seed, or all) and register them with Antigravity, Claude Code, Claude Desktop,
  Cursor, Windsurf, Gemini CLI, Codex CLI, GitHub Copilot (VS Code), Cline, Roo Code, Devin,
  OpenCode, Continue, Zed, or a custom config file.
.EXAMPLE
  .\install.ps1
.EXAMPLE
  .\install.ps1 -Action install -Servers faber-sql -Agent antigravity -Yes
.EXAMPLE
  .\install.ps1 -Action install -Servers faber-sql,faber-env -Agent cursor -DryRun
.EXAMPLE
  .\install.ps1 -Action uninstall -Servers faber-sql -Agent cursor
#>
[CmdletBinding()]
param(
    [ValidateSet('install', 'update', 'uninstall', '')]
    [string]$Action = '',

    [string[]]$Servers = @(),

    [string[]]$Agent = @(),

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

$RepoSlug = if ($env:FABER_MCP_REPO) { $env:FABER_MCP_REPO } else { 'alter-syno/faber-mcp' }
$Branch   = if ($env:FABER_MCP_BRANCH) { $env:FABER_MCP_BRANCH } else { 'main' }

if (-not $InstallDir) {
    $scriptDir = if ($PSScriptRoot) { $PSScriptRoot } else { '' }
    if ($scriptDir -and (Test-Path (Join-Path $scriptDir 'mcp'))) {
        $InstallDir = $scriptDir
    } else {
        $InstallDir = Join-Path $HOME '.faber-mcp'
    }
}

$ServerCatalog = @(
    @{ Name = 'faber-sql';       Alias = 'sql';       Desc = 'Local SQL (MySQL, MariaDB, PostgreSQL & SQLite)' }
    @{ Name = 'faber-nosql';     Alias = 'nosql';     Desc = 'Local NoSQL (MongoDB Compass/Shell, Redis/Valkey, KV)' }
    @{ Name = 'faber-api';       Alias = 'api';       Desc = 'Local HTTP / REST / GraphQL endpoint tester' }
    @{ Name = 'faber-env';       Alias = 'env';       Desc = 'Safe local .env & secrets manager (masked reads)' }
    @{ Name = 'faber-seed';      Alias = 'seed';      Desc = 'Local DB backup, snapshot, diff & fake data seeder' }
    @{ Name = 'faber-optimizer'; Alias = 'optimizer'; Desc = 'Agent token estimator, context audit & phase planner' }
    @{ Name = 'faber-anti-slop'; Alias = 'anti-slop'; Desc = 'Codebase scanner for AI slop, leftovers & placeholders' }
    @{ Name = 'faber-web';       Alias = 'web';       Desc = 'Unified web stack detector & hygiene auditor' }
    @{ Name = 'faber-utility';   Alias = 'utility';   Desc = 'Git readiness, CI/CD workflow & SEO auditing tools' }
)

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

function ConvertTo-ForwardPath {
    param([string]$P)
    return ($P -replace '\\', '/')
}

function Get-ServerPackageDir {
    param([string]$ServerName)
    return (Join-Path (Join-Path $InstallDir 'mcp') $ServerName)
}

function Test-ServerReady {
    param([string]$ServerName)
    $pkgDir = Get-ServerPackageDir -ServerName $ServerName
    return (Test-Path (Join-Path $pkgDir 'package.json'))
}

function Resolve-ServerSelection {
    param([string]$Raw)
    $tokens = $Raw -split '[,\s]+' | Where-Object { $_ -ne '' }
    $resolved = @()
    foreach ($t in $tokens) {
        $low = $t.ToLower()
        if ($low -eq 'all') {
            return @($ServerCatalog | ForEach-Object { $_.Name })
        }
        $idx = 0
        if ([int]::TryParse($low, [ref]$idx) -and $idx -ge 1 -and $idx -le $ServerCatalog.Count) {
            $name = $ServerCatalog[$idx - 1].Name
            if ($resolved -notcontains $name) { $resolved += $name }
            continue
        }
        $match = $ServerCatalog | Where-Object { $_.Name -eq $low -or $_.Alias -eq $low } | Select-Object -First 1
        if ($match) {
            if ($resolved -notcontains $match.Name) { $resolved += $match.Name }
        } else {
            Write-Warning "Unknown server '$t' - skipping."
        }
    }
    return $resolved
}

function Resolve-AgentSelection {
    param([string]$Raw)
    $tokens = $Raw -split '[,\s]+' | Where-Object { $_ -ne '' }
    $resolved = @()
    $map = @{
        '1' = 'antigravity'; '2' = 'claude-code'; '3' = 'claude-desktop'; '4' = 'cursor'
        '5' = 'windsurf'; '6' = 'gemini'; '7' = 'codex'; '8' = 'copilot'
        '9' = 'cline'; '10' = 'roo-code'; '11' = 'devin'; '12' = 'opencode'
        '13' = 'continue'; '14' = 'zed'; '15' = 'all'
    }
    foreach ($t in $tokens) {
        $low = $t.ToLower()
        if ($map.ContainsKey($low)) { $low = $map[$low] }
        if ($low -eq 'all') { return $AllAgents }
        if (($AllAgents -contains $low) -or ($low -eq 'custom')) {
            if ($resolved -notcontains $low) { $resolved += $low }
        } else {
            Write-Warning "Unknown agent '$t' - skipping."
        }
    }
    return $resolved
}

function Get-ServerEnvVars {
    param([string]$ServerName)
    if ($ServerName -eq 'faber-sql') {
        $vars = [ordered]@{
            FABER_SQL_HOST     = $DbHost
            FABER_SQL_PORT     = $DbPort
            FABER_SQL_USER     = $DbUser
            FABER_SQL_PASSWORD = $DbPassword
        }
        if ($Database) { $vars['FABER_SQL_DATABASE'] = $Database }
        return $vars
    }
    return [ordered]@{}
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

function Ensure-RepoSource {
    param([string]$TargetDir, [bool]$IsUpdate)
    if (Test-Path (Join-Path $TargetDir 'mcp')) {
        if ($IsUpdate -and (Test-Path (Join-Path $TargetDir '.git')) -and (Get-Command git -ErrorAction SilentlyContinue)) {
            Write-Host "  Updating repository in $TargetDir ..." -ForegroundColor Cyan
            if (-not $DryRun) {
                Push-Location $TargetDir
                try { git pull --ff-only } finally { Pop-Location }
            }
        }
        return
    }

    Write-Host "  Downloading Faber MCP to $TargetDir ..." -ForegroundColor Cyan
    if ($DryRun) { return }

    if (Get-Command git -ErrorAction SilentlyContinue) {
        git clone --depth 1 --branch $Branch "https://github.com/$RepoSlug.git" $TargetDir
    } else {
        $zipPath = Join-Path ([System.IO.Path]::GetTempPath()) "faber-mcp-$([guid]::NewGuid().ToString('N')).zip"
        $extractDir = Join-Path ([System.IO.Path]::GetTempPath()) "faber-mcp-$([guid]::NewGuid().ToString('N'))"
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
    param([string]$ServerName)
    $pkgDir = Get-ServerPackageDir -ServerName $ServerName
    Write-Host "  [$ServerName] Installing dependencies and building..." -ForegroundColor Cyan
    if ($DryRun) { return }

    Push-Location $pkgDir
    try {
        if (Get-Command bun -ErrorAction SilentlyContinue) {
            bun install
            if ($LASTEXITCODE -ne 0) {
                throw "[$ServerName] Dependency installation failed (exit code $LASTEXITCODE)."
            }
            bun run build
        } else {
            npm install
            if ($LASTEXITCODE -ne 0) {
                throw "[$ServerName] Dependency installation failed (exit code $LASTEXITCODE)."
            }
            npm run build
        }
        if ($LASTEXITCODE -ne 0) {
            throw "[$ServerName] TypeScript build failed (exit code $LASTEXITCODE)."
        }
    } finally {
        Pop-Location
    }
}

function Ensure-OrderedHashtable {
    param($Obj)
    $ht = [ordered]@{}
    if ($null -eq $Obj) { return $ht }
    if ($Obj -is [System.Collections.IDictionary]) {
        foreach ($k in $Obj.Keys) { $ht[$k] = $Obj[$k] }
    } elseif ($Obj -is [pscustomobject]) {
        foreach ($p in $Obj.PSObject.Properties) { $ht[$p.Name] = $p.Value }
    }
    return $ht
}

function Update-JsonConfig {
    param(
        [string]$FilePath,
        [string]$Format,
        [string[]]$ServerNames,
        [bool]$Remove
    )
    if ($DryRun) {
        $verb = if ($Remove) { 'Remove' } else { 'Write' }
        Write-Host "  [dry-run] $verb [$($ServerNames -join ', ')] in $FilePath ($Format)"
        return
    }

    $parent = Split-Path $FilePath -Parent
    if ($parent -and -not (Test-Path $parent)) {
        New-Item -ItemType Directory -Force -Path $parent | Out-Null
    }

    $data = [ordered]@{}
    if (Test-Path $FilePath) {
        $raw = Get-Content $FilePath -Raw -ErrorAction SilentlyContinue
        if (-not [string]::IsNullOrWhiteSpace($raw)) {
            $parsed = $raw | ConvertFrom-Json
            foreach ($prop in $parsed.PSObject.Properties) {
                $data[$prop.Name] = $prop.Value
            }
        }
    }

    switch ($Format) {
        'mcpServers' {
            $section = Ensure-OrderedHashtable $data['mcpServers']
            foreach ($srv in $ServerNames) {
                if ($Remove) {
                    $section.Remove($srv)
                } else {
                    $entryForward = ConvertTo-ForwardPath (Join-Path (Get-ServerPackageDir $srv) 'dist\index.js')
                    $section[$srv] = [ordered]@{
                        command = 'node'
                        args    = @($entryForward)
                        env     = (Get-ServerEnvVars $srv)
                    }
                }
            }
            $data['mcpServers'] = $section
        }
        'cline' {
            $section = Ensure-OrderedHashtable $data['mcpServers']
            foreach ($srv in $ServerNames) {
                if ($Remove) {
                    $section.Remove($srv)
                } else {
                    $entryForward = ConvertTo-ForwardPath (Join-Path (Get-ServerPackageDir $srv) 'dist\index.js')
                    $section[$srv] = [ordered]@{
                        command     = 'node'
                        args        = @($entryForward)
                        env         = (Get-ServerEnvVars $srv)
                        disabled    = $false
                        autoApprove = @()
                    }
                }
            }
            $data['mcpServers'] = $section
        }
        'vscodeServers' {
            $section = Ensure-OrderedHashtable $data['servers']
            foreach ($srv in $ServerNames) {
                if ($Remove) {
                    $section.Remove($srv)
                } else {
                    $entryForward = ConvertTo-ForwardPath (Join-Path (Get-ServerPackageDir $srv) 'dist\index.js')
                    $section[$srv] = [ordered]@{
                        type    = 'stdio'
                        command = 'node'
                        args    = @($entryForward)
                        env     = (Get-ServerEnvVars $srv)
                    }
                }
            }
            $data['servers'] = $section
        }
        'opencode' {
            $section = Ensure-OrderedHashtable $data['mcp']
            foreach ($srv in $ServerNames) {
                if ($Remove) {
                    $section.Remove($srv)
                } else {
                    $entryForward = ConvertTo-ForwardPath (Join-Path (Get-ServerPackageDir $srv) 'dist\index.js')
                    $section[$srv] = [ordered]@{
                        type        = 'local'
                        command     = @('node', $entryForward)
                        enabled     = $true
                        environment = (Get-ServerEnvVars $srv)
                    }
                }
            }
            $data['mcp'] = $section
        }
        'zed' {
            $section = Ensure-OrderedHashtable $data['context_servers']
            foreach ($srv in $ServerNames) {
                if ($Remove) {
                    $section.Remove($srv)
                } else {
                    $entryForward = ConvertTo-ForwardPath (Join-Path (Get-ServerPackageDir $srv) 'dist\index.js')
                    $section[$srv] = [ordered]@{
                        command = [ordered]@{
                            path = 'node'
                            args = @($entryForward)
                            env  = (Get-ServerEnvVars $srv)
                        }
                    }
                }
            }
            $data['context_servers'] = $section
        }
        'continue' {
            $list = @()
            if ($data.Contains('mcpServers') -and $null -ne $data['mcpServers']) {
                $list = @($data['mcpServers'] | Where-Object { $ServerNames -notcontains $_.name })
            }
            if (-not $Remove) {
                foreach ($srv in $ServerNames) {
                    $entryForward = ConvertTo-ForwardPath (Join-Path (Get-ServerPackageDir $srv) 'dist\index.js')
                    $list += [ordered]@{
                        name    = $srv
                        command = 'node'
                        args    = @($entryForward)
                        env     = (Get-ServerEnvVars $srv)
                    }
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
        [string[]]$ServerNames,
        [bool]$Remove
    )
    if ($DryRun) {
        $verb = if ($Remove) { 'Remove' } else { 'Write' }
        Write-Host "  [dry-run] $verb [$($ServerNames -join ', ')] in $FilePath (toml)"
        return
    }

    $parent = Split-Path $FilePath -Parent
    if ($parent -and -not (Test-Path $parent)) {
        New-Item -ItemType Directory -Force -Path $parent | Out-Null
    }

    $content = if (Test-Path $FilePath) { Get-Content $FilePath -Raw -ErrorAction SilentlyContinue } else { '' }
    if ($null -eq $content) { $content = '' }

    foreach ($srv in $ServerNames) {
        $esc = [regex]::Escape($srv)
        $content = [regex]::Replace($content, "(?ms)\r?\n?\[mcp_servers\.$esc\].*?(?=\r?\n\[(?!mcp_servers\.$esc\.env)|\z)", '')
        $content = [regex]::Replace($content, "(?ms)\r?\n?\[mcp_servers\.$esc\.env\].*?(?=\r?\n\[|\z)", '')
    }

    if (-not $Remove) {
        $blocks = @()
        foreach ($srv in $ServerNames) {
            $entryForward = ConvertTo-ForwardPath (Join-Path (Get-ServerPackageDir $srv) 'dist\index.js')
            $envVars = Get-ServerEnvVars $srv
            $block = "[mcp_servers.$srv]`ncommand = `"node`"`nargs = [`"$entryForward`"]"
            if ($envVars.Count -gt 0) {
                $envLines = ($envVars.GetEnumerator() | ForEach-Object { "$($_.Key) = `"$($_.Value)`"" }) -join "`n"
                $block += "`n`n[mcp_servers.$srv.env]`n$envLines"
            }
            $blocks += $block
        }
        $content = $content.TrimEnd() + "`n" + ($blocks -join "`n`n") + "`n"
    }

    [System.IO.File]::WriteAllText($FilePath, $content.TrimStart(), (New-Object System.Text.UTF8Encoding($false)))
    Write-Host "  Updated $FilePath" -ForegroundColor Green
}

function Update-AntigravityPlugin {
    param(
        [string[]]$ServerNames,
        [bool]$Remove
    )
    $pluginDir = Join-Path $HOME '.gemini\config\plugins\faber-mcp'
    $legacyDir = Join-Path $HOME '.gemini\config\plugins\faber-sql'
    if ($Remove) {
        if ($DryRun) {
            Write-Host "  [dry-run] Remove Antigravity plugin $pluginDir"
            return
        }
        foreach ($d in @($pluginDir, $legacyDir)) {
            if (Test-Path $d) {
                Remove-Item -Path $d -Recurse -Force
                Write-Host "  Removed Antigravity plugin $d" -ForegroundColor Green
            }
        }
        return
    }

    if ($DryRun) {
        Write-Host "  [dry-run] Install Antigravity plugin [$($ServerNames -join ', ')] to $pluginDir"
        return
    }

    if (Test-Path $legacyDir) {
        Remove-Item -Path $legacyDir -Recurse -Force
    }
    if (Test-Path $pluginDir) {
        Remove-Item -Path $pluginDir -Recurse -Force
    }
    New-Item -ItemType Directory -Force -Path $pluginDir | Out-Null

    foreach ($item in @('plugin.json', 'README.md', 'PROMPTS.md', 'skills', 'rules', 'icons')) {
        $src = Join-Path $InstallDir $item
        if (Test-Path $src) {
            Copy-Item -Path $src -Destination (Join-Path $pluginDir $item) -Recurse -Force
        }
    }

    $mcpServers = [ordered]@{}
    foreach ($srv in $ServerNames) {
        $entryForward = ConvertTo-ForwardPath (Join-Path (Get-ServerPackageDir $srv) 'dist\index.js')
        $mcpServers[$srv] = [ordered]@{
            command = 'node'
            args    = @($entryForward)
            env     = (Get-ServerEnvVars $srv)
        }
    }
    $mcpJson = ([ordered]@{ mcpServers = $mcpServers }) | ConvertTo-Json -Depth 12
    [System.IO.File]::WriteAllText((Join-Path $pluginDir 'mcp_config.json'), $mcpJson + "`n", (New-Object System.Text.UTF8Encoding($false)))
    Write-Host "  Installed Antigravity plugin (with all skills) to $pluginDir" -ForegroundColor Green
}

function Sync-AgentSkills {
    param([string[]]$AgentTargets, [bool]$Remove)
    $srcSkills = Join-Path $InstallDir 'skills'
    if (-not (Test-Path $srcSkills)) { return }
    $skillDirs = Get-ChildItem -Path $srcSkills -Directory | Where-Object { Test-Path (Join-Path $_.FullName 'SKILL.md') }
    $destRoots = @()
    if ($AgentTargets -contains 'claude-code') { $destRoots += (Join-Path $HOME '.claude\skills') }
    if ($AgentTargets -contains 'codex')       { $destRoots += (Join-Path $HOME '.agents\skills') }
    foreach ($root in $destRoots) {
        if ($DryRun) {
            $verb = if ($Remove) { 'Remove' } else { 'Copy' }
            Write-Host "  [dry-run] $verb $($skillDirs.Count) skill(s) in $root"
            continue
        }
        if (-not $Remove) { New-Item -ItemType Directory -Force -Path $root | Out-Null }
        foreach ($sd in $skillDirs) {
            $target = Join-Path $root $sd.Name
            if ($Remove) {
                if (Test-Path $target) { Remove-Item -Path $target -Recurse -Force }
            } else {
                if (Test-Path $target) { Remove-Item -Path $target -Recurse -Force }
                Copy-Item -Path $sd.FullName -Destination $target -Recurse -Force
            }
        }
        $verb = if ($Remove) { 'Removed' } else { 'Synced' }
        Write-Host "  $verb $($skillDirs.Count) skill(s) in $root" -ForegroundColor Green
    }
}

# --- 1. Action ---
if (-not $Action) {
    if ($Yes) {
        $Action = 'install'
    } else {
        Write-Host ""
        Write-Host "  Faber MCP - Centralized Local MCP Installer" -ForegroundColor Cyan
        Write-Host "  -------------------------------------------"
        Write-Host "  1) Install & register selected MCP server(s)"
        Write-Host "  2) Update repository & rebuild selected server(s)"
        Write-Host "  3) Uninstall selected MCP server(s)"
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

$remove = ($Action -eq 'uninstall')

# --- 2. Source ---
if (-not $remove) {
    Ensure-RepoSource -TargetDir $InstallDir -IsUpdate ($Action -eq 'update')
}

# --- 3. Select Server(s) ---
if (-not $Servers -or $Servers.Count -eq 0) {
    if ($Yes) {
        $selectedServers = @($ServerCatalog | Where-Object { Test-ServerReady $_.Name } | ForEach-Object { $_.Name })
        if ($selectedServers.Count -eq 0) { $selectedServers = @('faber-sql') }
    } else {
        Write-Host ""
        Write-Host "  Select Faber MCP server(s) (comma-separated, e.g. 1,4 or all):" -ForegroundColor Cyan
        for ($i = 0; $i -lt $ServerCatalog.Count; $i++) {
            $srv = $ServerCatalog[$i]
            $ready = Test-ServerReady $srv.Name
            $badge = if ($ready) { '[ready]  ' } else { '[planned]' }
            Write-Host ("   {0}) {1,-12} {2} - {3}" -f ($i + 1), $srv.Name, $badge, $srv.Desc)
        }
        Write-Host "   A) All ready servers"
        $sc = Read-Choice "  Choice [1]" "1"
        if ($sc.ToLower() -eq 'a') {
            $selectedServers = @($ServerCatalog | Where-Object { Test-ServerReady $_.Name } | ForEach-Object { $_.Name })
        } else {
            $selectedServers = @(Resolve-ServerSelection -Raw $sc)
        }
    }
} else {
    $selectedServers = @(Resolve-ServerSelection -Raw ($Servers -join ','))
}

if ($selectedServers.Count -eq 0) {
    throw "No valid MCP servers selected."
}

# Filter unbuilt/planned servers during install/update
if (-not $remove) {
    $readyServers = @()
    foreach ($srv in $selectedServers) {
        if (Test-ServerReady $srv) {
            $readyServers += $srv
        } else {
            Write-Warning "Skipping '$srv' (scaffolded/planned - no package.json yet)."
        }
    }
    if ($readyServers.Count -eq 0) {
        Write-Host ""
        Write-Host "  None of the selected servers are implemented yet." -ForegroundColor Yellow
        exit 0
    }
    $selectedServers = $readyServers
}

# --- 4. Select Agent(s) ---
if (-not $Agent -or $Agent.Count -eq 0) {
    if ($ConfigPath) {
        $targets = @('custom')
    } elseif ($Yes) {
        $targets = @('antigravity')
    } else {
        Write-Host ""
        Write-Host "  Select target AI agent(s) (comma-separated, e.g. 1,4 or 15 for all):" -ForegroundColor Cyan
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
        $targets = @(Resolve-AgentSelection -Raw $ac)
    }
} else {
    $targets = @(Resolve-AgentSelection -Raw ($Agent -join ','))
}

if ($targets.Count -eq 0) {
    throw "No valid AI agents selected."
}

# --- 5. Build selected servers ---
if (-not $remove) {
    foreach ($srv in $selectedServers) {
        Build-Server -ServerName $srv
    }
}

# --- 6. Register with selected agents ---
if ($Plugin -or ($targets -contains 'antigravity')) {
    Update-AntigravityPlugin -ServerNames $selectedServers -Remove $remove
}

Sync-AgentSkills -AgentTargets $targets -Remove $remove

foreach ($target in $targets) {
    if ($target -eq 'antigravity') {
        $info = Get-AgentConfigInfo -Name 'antigravity'
        if (Test-Path $info.Path) {
            Update-JsonConfig -FilePath $info.Path -Format $info.Format -ServerNames $selectedServers -Remove $true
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
            Update-TomlConfig -FilePath $cfgFile -ServerNames $selectedServers -Remove $remove
        } else {
            Update-JsonConfig -FilePath $cfgFile -Format $info.Format -ServerNames $selectedServers -Remove $remove
        }
    }
}

Write-Host ""
if ($remove) {
    Write-Host "  Removed [$($selectedServers -join ', ')] from selected agent config(s)." -ForegroundColor Green
} else {
    Write-Host "  Installed [$($selectedServers -join ', ')]! Restart your AI agent to load the tools." -ForegroundColor Green
}
Write-Host ""
