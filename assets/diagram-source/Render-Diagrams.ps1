<#
.SYNOPSIS
    Regenerates the figures (assets/*.png) from the HTML pages in this folder with a locally installed
    Microsoft Edge or Google Chrome in headless mode. Nothing is installed or downloaded.
.PARAMETER Name
    One or more figure names (the HTML file name without extension). Default: every *.html in this folder
    and its subfolders.
.PARAMETER OutDir
    Folder for the PNG files. Defaults to the parent folder (assets), where the Markdown files read them.
.PARAMETER Browser
    Path to msedge.exe or chrome.exe. Defaults to the first one found in the standard install folders.
.EXAMPLE
    powershell -NoProfile -ExecutionPolicy Bypass -File assets/diagram-source/Render-Diagrams.ps1
.EXAMPLE
    powershell -NoProfile -ExecutionPolicy Bypass -File assets/diagram-source/Render-Diagrams.ps1 -Name routing -OutDir $env:TEMP
#>
param(
    [string[]]$Name,
    [string]$OutDir = (Join-Path $PSScriptRoot '..'),
    [string]$Browser
)
$ErrorActionPreference = 'Stop'
$Width = 1000   # CSS width of every page; the PNG is rendered at 2x.

function Quote([string]$s) { '"' + $s + '"' }

# Pages in a subfolder (for example case-study) render to the same subfolder of OutDir.
$pages = @(Get-ChildItem -LiteralPath $PSScriptRoot -Filter *.html -Recurse | Sort-Object FullName | ForEach-Object {
    [pscustomobject]@{ Name = $_.BaseName; Rel = $_.DirectoryName.Substring($PSScriptRoot.TrimEnd('\').Length).Trim('\') }
})
if ($Name) {
    $Name = @($Name | ForEach-Object { $_ -split ',' } | ForEach-Object { $_.Trim() } | Where-Object { $_ })   # -File passes "a,b" as one string
    foreach ($n in $Name) { if ($pages.Name -notcontains $n) { throw "No figure named '$n' under $PSScriptRoot." } }
    $pages = @($pages | Where-Object { $Name -contains $_.Name })
}

if (-not $Browser) {
    $Browser = @(
        "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
        "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
        "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
        "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
        "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
    ) | Where-Object { $_ -and (Test-Path -LiteralPath $_) } | Select-Object -First 1
}
if (-not $Browser -or -not (Test-Path -LiteralPath $Browser)) { throw 'Microsoft Edge or Google Chrome was not found; pass -Browser <path to msedge.exe or chrome.exe>.' }

$work = Join-Path ([IO.Path]::GetTempPath()) ('figures-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $work | Out-Null
try {
    Copy-Item -Path (Join-Path $PSScriptRoot '*') -Destination $work -Recurse
    $common = @('--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
                '--disable-background-networking', '--disable-component-update', '--disable-sync', '--allow-file-access-from-files')
    $i = 0
    foreach ($page in $pages) {
        $i++
        $n = $page.Name
        $url = ([Uri](Join-Path (Join-Path $work $page.Rel) "$n.html")).AbsoluteUri

        # Pass 1: the page reports its own height (data-h on <html>, set by diagram.js).
        $dom = Join-Path $work "$n.dom.html"
        $a = $common + @("--user-data-dir=$(Quote (Join-Path $work "profile-measure-$i"))", "--window-size=$Width,200", '--dump-dom', $url)
        $p = Start-Process -FilePath $Browser -ArgumentList $a -RedirectStandardOutput $dom -RedirectStandardError (Join-Path $work "$n.dom.err") -PassThru -WindowStyle Hidden
        if (-not $p.WaitForExit(60000)) { $p.Kill(); throw "The browser did not finish measuring '$n' within 60 seconds." }
        # Browser helper processes can keep the redirected output open after the main process exits.
        $fs = [IO.File]::Open($dom, 'Open', 'Read', 'ReadWrite'); $sr = New-Object IO.StreamReader($fs); $html = $sr.ReadToEnd(); $sr.Dispose()
        $m = [regex]::Match($html, 'data-h="(\d+)"')
        if (-not $m.Success) { throw "Could not read the page height of '$n' from the rendered page." }
        $height = [int]$m.Groups[1].Value

        # Pass 2: screenshot at exactly the page size, 2x device scale.
        $png = Join-Path $work "$n.png"
        $a = $common + @("--user-data-dir=$(Quote (Join-Path $work "profile-shot-$i"))", '--force-device-scale-factor=2', "--window-size=$Width,$height", "--screenshot=$(Quote $png)", $url)
        $p = Start-Process -FilePath $Browser -ArgumentList $a -PassThru -WindowStyle Hidden -RedirectStandardError (Join-Path $work "$n.shot.err")
        if (-not $p.WaitForExit(60000)) { $p.Kill(); throw "The browser did not finish the screenshot of '$n' within 60 seconds." }
        if (-not (Test-Path -LiteralPath $png)) { throw "The browser did not write a screenshot of '$n'." }

        $outFolder = Join-Path ([IO.Path]::GetFullPath($OutDir)) $page.Rel
        if (-not (Test-Path -LiteralPath $outFolder)) { New-Item -ItemType Directory -Path $outFolder | Out-Null }
        $target = Join-Path $outFolder "$n.png"
        Copy-Item -LiteralPath $png -Destination $target -Force
        $b = [IO.File]::ReadAllBytes($target)
        $w = [int]$b[16] * 16777216 + [int]$b[17] * 65536 + [int]$b[18] * 256 + [int]$b[19]
        $h = [int]$b[20] * 16777216 + [int]$b[21] * 65536 + [int]$b[22] * 256 + [int]$b[23]
        Write-Host "Wrote $target ($w x $h px, $($b.Length) bytes)"
    }
} finally {
    Remove-Item -LiteralPath $work -Recurse -Force -ErrorAction SilentlyContinue
}
