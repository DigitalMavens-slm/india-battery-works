# Regenerates red-themed JPG placeholders for every referenced photo slot.
# Brand logos and the IBW logo are intentionally skipped.
# Run: powershell -ExecutionPolicy Bypass -File tools\generate-placeholders.ps1
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$sourceFiles = @(
  'index.html', 'about.html', 'products.html', 'services.html',
  'brands.html', 'gallery.html', 'contact.html', 'assets/css/style.css'
)

$text = ($sourceFiles | ForEach-Object { Get-Content -Raw (Join-Path $root $_) }) -join "`n"
$matches = [regex]::Matches($text, '(?:assets/img/|\.\./img/)[^"'')\s]+\.(?:jpg|jpeg|png|webp)')
$refs = @($matches | ForEach-Object { $_.Value -replace '^\.\./img/', 'assets/img/' } | Select-Object -Unique)

function Get-PlaceholderSize([string]$ref) {
  if ($ref -match 'hero-exide') { return @(1600, 900) }
  if ($ref -match '/products/') { return @(900, 700) }
  if ($ref -match '/gallery/') { return @(1200, 800) }
  return @(1000, 750)
}

function Get-PlaceholderLabel([string]$ref) {
  if ($ref -match 'hero-exide') { return 'HERO PHOTO' }
  if ($ref -match 'power-range-card') { return 'FEATURED PHOTO' }
  if ($ref -match 'power-range') { return 'ABOUT PHOTO' }
  if ($ref -match 'brand-authorised') { return 'SERVICE PHOTO' }
  if ($ref -match '/products/') { return 'PRODUCT PHOTO' }
  if ($ref -match '/gallery/') { return 'GALLERY PHOTO' }
  return 'PHOTO PLACEHOLDER'
}

function New-Placeholder {
  param(
    [string]$Path,
    [int]$Width,
    [int]$Height,
    [string]$Label,
    [string]$FileName
  )

  $bitmap = New-Object System.Drawing.Bitmap($Width, $Height)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.Clear([System.Drawing.Color]::FromArgb(255, 255, 240, 241))
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

  $pale = New-Object System.Drawing.SolidBrush -ArgumentList ([System.Drawing.Color]::FromArgb(255, 255, 255, 255))
  $red = New-Object System.Drawing.SolidBrush -ArgumentList ([System.Drawing.Color]::FromArgb(255, 236, 28, 36))
  $deep = New-Object System.Drawing.SolidBrush -ArgumentList ([System.Drawing.Color]::FromArgb(255, 165, 14, 22))
  $muted = New-Object System.Drawing.SolidBrush -ArgumentList ([System.Drawing.Color]::FromArgb(255, 109, 86, 90))

  $borderWidth = [Math]::Max(3, [int]($Width / 260))
  $pen = New-Object System.Drawing.Pen -ArgumentList ([System.Drawing.Color]::FromArgb(255, 236, 28, 36)), $borderWidth
  $pen.DashStyle = [System.Drawing.Drawing2D.DashStyle]::Dash
  $margin = [Math]::Max(14, [int]($Width * 0.025))
  $graphics.DrawRectangle($pen, $margin, $margin, $Width - (2 * $margin) - 1, $Height - (2 * $margin) - 1)

  # Simple camera/photo icon.
  $iconW = [Math]::Min([Math]::Max([int]($Width * 0.16), 90), 220)
  $iconH = [int]($iconW * 0.72)
  $cx = [single]($Width / 2)
  $cy = [single]($Height * 0.37)
  $x = [single]($cx - ($iconW / 2))
  $y = [single]($cy - ($iconH / 2))
  $graphics.FillRectangle($red, $x, $y, [single]$iconW, [single]$iconH)
  $graphics.FillRectangle($red, [single]($cx - ($iconW * 0.30)), [single]($y - ($iconH * 0.18)), [single]($iconW * 0.26), [single]($iconH * 0.22))
  $graphics.FillEllipse($pale, [single]($cx - ($iconW * 0.16)), [single]($cy - ($iconW * 0.12)), [single]($iconW * 0.32), [single]($iconW * 0.32))

  $format = New-Object System.Drawing.StringFormat
  $format.Alignment = [System.Drawing.StringAlignment]::Center
  $format.LineAlignment = [System.Drawing.StringAlignment]::Center

  $titleSize = [Math]::Min([Math]::Max([int]($Width / 26), 22), 56)
  $titleFont = New-Object System.Drawing.Font -ArgumentList 'Segoe UI', $titleSize, ([System.Drawing.FontStyle]::Bold)
  $titleRect = New-Object System.Drawing.RectangleF(0, [single]($Height * 0.55), [single]$Width, [single]($titleSize * 1.8))
  $graphics.DrawString($Label, $titleFont, $deep, $titleRect, $format)

  $subSize = [Math]::Min([Math]::Max([int]($Width / 58), 12), 24)
  $subFont = New-Object System.Drawing.Font -ArgumentList 'Segoe UI', $subSize, ([System.Drawing.FontStyle]::Regular)
  $subRect = New-Object System.Drawing.RectangleF(0, [single]($Height * 0.55 + ($titleSize * 1.7)), [single]$Width, [single]($subSize * 2.2))
  $graphics.DrawString("Replace with: $FileName", $subFont, $muted, $subRect, $format)

  $footSize = [Math]::Max(11, [int]($subSize * 0.82))
  $footFont = New-Object System.Drawing.Font -ArgumentList 'Segoe UI', $footSize, ([System.Drawing.FontStyle]::Italic)
  $footRect = New-Object System.Drawing.RectangleF(0, [single]($Height * 0.79), [single]$Width, [single]($footSize * 2))
  $graphics.DrawString('Upload your photo to replace this placeholder', $footFont, $muted, $footRect, $format)

  $bitmap.Save($Path, [System.Drawing.Imaging.ImageFormat]::Jpeg)

  $footFont.Dispose()
  $subFont.Dispose()
  $titleFont.Dispose()
  $format.Dispose()
  $pen.Dispose()
  $muted.Dispose()
  $deep.Dispose()
  $red.Dispose()
  $pale.Dispose()
  $graphics.Dispose()
  $bitmap.Dispose()
}

$count = 0
foreach ($ref in $refs) {
  if ($ref -match '^assets/img/(brands/|logo)') { continue }

  $rel = [IO.Path]::ChangeExtension($ref, '.jpg')
  $path = Join-Path $root $rel
  $dir = Split-Path -Parent $path
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }

  $size = Get-PlaceholderSize $ref
  $label = Get-PlaceholderLabel $ref
  $fileName = Split-Path -Leaf $rel
  New-Placeholder -Path $path -Width $size[0] -Height $size[1] -Label $label -FileName $fileName
  $count++
}

"Generated $count red photo placeholders. Brand logos and the IBW logo were skipped."
