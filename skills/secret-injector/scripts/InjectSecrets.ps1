# Usage: .\InjectSecrets.ps1 -InputFile <file> [-Root .] [-DeleteInput]
# Holds no secrets and never prints values.
param([Parameter(Mandatory)][string]$InputFile, [string]$Root = '.', [switch]$DeleteInput)
$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)   # no BOM
$problems = $false

function Read-Pairs($path) {
    foreach ($line in (Get-Content -LiteralPath $path -Encoding UTF8)) {
        if (($line -replace '^\s*export ', '') -match '^([A-Za-z_][A-Za-z0-9_]*)=(.*)$') {
            [pscustomobject]@{ Key = $Matches[1]; Value = $Matches[2] }
        }
    }
}

try {
    $pairs = @(Read-Pairs $InputFile)
    $matched = @{}
    $examples = Get-ChildItem -LiteralPath $Root -Recurse -Force -File |
        Where-Object { $_.Name -in '.env.example', '.env.local.example', '.env.template' -and
                       $_.FullName -notmatch '[\\/](node_modules|vendor|\.git)[\\/]' }
    foreach ($example in $examples) {
        $dir = $example.DirectoryName
        $name = '.env'
        if ($example.Name -eq '.env.local.example' -or (Test-Path (Join-Path $dir 'next.config.*'))) { $name = '.env.local' }
        $target = Join-Path $dir $name
        if (Get-Command git -ErrorAction SilentlyContinue) {
            $ErrorActionPreference = 'Continue'
            git -C $dir rev-parse --is-inside-work-tree 2>$null | Out-Null
            $inRepo = $LASTEXITCODE -eq 0
            if ($inRepo) { git -C $dir check-ignore -q $name 2>$null; $ignored = $LASTEXITCODE -eq 0 }
            $ErrorActionPreference = 'Stop'
            if ($inRepo -and -not $ignored) { Write-Host "SKIPPED ${target}: not git-ignored"; $problems = $true; continue }
        }
        $wanted = @(Read-Pairs $example.FullName | ForEach-Object Key)
        $lines = New-Object System.Collections.Generic.List[string]
        if (Test-Path -LiteralPath $target) { foreach ($l in (Get-Content -LiteralPath $target -Encoding UTF8)) { $lines.Add($l) } }
        $changed = $false
        foreach ($p in $pairs) {
            if ($wanted -cnotcontains $p.Key) { continue }
            $new = "$($p.Key)=$($p.Value)"
            $found = $false
            for ($i = 0; $i -lt $lines.Count; $i++) {
                if ($lines[$i].StartsWith("$($p.Key)=")) { $lines[$i] = $new; $found = $true }
            }
            if (-not $found) { $lines.Add($new) }
            $matched[$p.Key] = $true; $changed = $true
            Write-Host "SET $($p.Key) -> $target"
        }
        if ($changed) { [System.IO.File]::WriteAllLines($target, $lines, $utf8) }
    }
    foreach ($p in $pairs) {
        if (-not $matched.ContainsKey($p.Key)) { Write-Host "NOT SET $($p.Key): not listed in any example file (or target skipped)"; $problems = $true }
    }
    if ($DeleteInput -and -not $problems) { Remove-Item -LiteralPath $InputFile -Force; Write-Host 'Input file deleted' }
}
finally {
    if ((Split-Path -Leaf $PSCommandPath) -like 'inject-secrets-tmp*') { Remove-Item -LiteralPath $PSCommandPath -Force }
}
if ($problems) { exit 1 }
