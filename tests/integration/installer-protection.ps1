$ErrorActionPreference = 'Stop'

$repositoryRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\..'))
$installerPath = Join-Path $repositoryRoot 'install.ps1'
$tokens = $null
$parseErrors = $null

[System.Management.Automation.Language.Parser]::ParseFile(
    $installerPath,
    [ref]$tokens,
    [ref]$parseErrors
) | Out-Null

if ($parseErrors.Count -gt 0) {
    throw ($parseErrors | Out-String)
}

$target = Join-Path ([System.IO.Path]::GetTempPath()) ("triangle-installer-test-$([guid]::NewGuid())")
New-Item -ItemType Directory -Path $target | Out-Null
$marker = Join-Path $target 'keep.txt'
[System.IO.File]::WriteAllText($marker, 'user data')
$rejectedNonEmptyTarget = $false

try {
    try {
        & $installerPath -TargetPath $target
    }
    catch {
        if ($_.Exception.Message -match 'Target directory must be empty') {
            $rejectedNonEmptyTarget = $true
        }
        else {
            throw
        }
    }

    if (-not $rejectedNonEmptyTarget) {
        throw 'The installer did not reject a non-empty target.'
    }

    if ([System.IO.File]::ReadAllText($marker) -ne 'user data') {
        throw 'The installer changed data in the non-empty target.'
    }
}
finally {
    Remove-Item -LiteralPath $target -Recurse -Force
}

Write-Host 'PowerShell installer syntax and non-empty target guard passed.'
