param(
    [string]$TargetPath = "."
)

$ErrorActionPreference = "Stop"
$target = [System.IO.Path]::GetFullPath($TargetPath)

if (-not (Test-Path -LiteralPath $target)) {
    New-Item -ItemType Directory -Path $target | Out-Null
}

if (-not (Get-Item -LiteralPath $target).PSIsContainer) {
    throw "Target path must be a directory: $target"
}

if (Get-ChildItem -LiteralPath $target -Force | Select-Object -First 1) {
    throw "Target directory must be empty: $target"
}

foreach ($commandName in @("git", "node", "npm")) {
    if (-not (Get-Command $commandName -ErrorAction SilentlyContinue)) {
        throw "Required command is missing: $commandName"
    }
}

$nodeVersion = [Version](node -p "process.versions.node")
$supportedNode = ($nodeVersion.Major -eq 22 -and $nodeVersion -ge [Version]"22.22.3") -or
    ($nodeVersion.Major -eq 24 -and $nodeVersion -ge [Version]"24.15.0") -or
    ($nodeVersion.Major -ge 26)

if (-not $supportedNode) {
    throw "Triangle requires Node.js ^22.22.3, ^24.15.0, or >=26.0.0."
}

$release = Invoke-RestMethod `
    -Uri "https://api.github.com/repos/localzet/Triangle/releases/latest" `
    -Headers @{ "User-Agent" = "Triangle-installer" } `
    -TimeoutSec 30
$tag = [string]$release.tag_name

if ($tag -notmatch '^v?[0-9]+\.[0-9]+\.[0-9]+([.-][0-9A-Za-z.-]+)?$') {
    throw "GitHub returned an invalid Triangle release tag."
}

$temporaryDirectory = Join-Path ([System.IO.Path]::GetTempPath()) ("triangle-install-" + [guid]::NewGuid())
$source = Join-Path $temporaryDirectory "source"

try {
    New-Item -ItemType Directory -Path $temporaryDirectory | Out-Null
    git clone --quiet --depth 1 --single-branch --branch $tag `
        "https://github.com/localzet/Triangle.git" $source
    if ($LASTEXITCODE -ne 0) {
        throw "Could not download Triangle release $tag."
    }

    Remove-Item -LiteralPath (Join-Path $source ".git") -Recurse -Force
    Get-ChildItem -LiteralPath $source -Force | ForEach-Object {
        Copy-Item -LiteralPath $_.FullName -Destination $target -Recurse -Force
    }

    Push-Location $target
    try {
        npm exec --yes --package=pnpm@12.21.0 -- pnpm install --frozen-lockfile
        if ($LASTEXITCODE -ne 0) {
            throw "pnpm install failed with exit code $LASTEXITCODE."
        }
    } finally {
        Pop-Location
    }

    Write-Host "Triangle $tag installed in $target"
} finally {
    if (Test-Path -LiteralPath $temporaryDirectory) {
        Remove-Item -LiteralPath $temporaryDirectory -Recurse -Force
    }
}
