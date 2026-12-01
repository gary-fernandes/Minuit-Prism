$ErrorActionPreference = 'Stop'
Push-Location (Split-Path $PSScriptRoot)
try {
    $compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework\v4.0.30319\csc.exe'
    $files = 'skin.json', 'Minuit.css', 'Contacts.css', 'Profile.css', 'palette.js'
    $resources = foreach ($file in $files) { "/resource:$file,$file" }
    & $compiler /nologo /target:winexe /optimize+ /win32manifest:installer\setup.manifest /reference:System.Windows.Forms.dll /out:installer\Minuit-Prism-Setup.exe @resources installer\Setup.cs
    if ($LASTEXITCODE) { throw 'Compilation failed.' }
} finally {
    Pop-Location
}
