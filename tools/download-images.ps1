# Download professional stock photography from Pexels (free license)
# Each line: pexels photo id | destination file (relative to assets/img)
$images = @(
  '39057090|products/batteries-banner.jpg'
  '39057093|products/inverter-battery.jpg'
  '37177070|products/automotive-battery.jpg'
  '11951153|products/ebike-battery.jpg'
  '36085816|products/solar-battery.jpg'
  '8853502|products/solar-panel.jpg'
  '37929911|products/home-inverter.jpg'
  '38171111|products/solar-inverter.jpg'
  '17489163|products/online-ups.jpg'
  '4597280|products/offline-ups.jpg'
  '19810744|products/battery-charger.jpg'
  '33751679|products/inverter-banner.jpg'
  '6961088|products/solar-banner.jpg'

  '39057090|gallery/battery-inverter-stock.jpg'
  '6473244|gallery/exide-car-battery.jpg'
  '39057093|gallery/powerzone-tall-tubular.jpg'
  '33751679|gallery/ams-battery.jpg'
  '37177072|gallery/exide-automobile-battery.jpg'
  '11951153|gallery/ipower-ebike-battery.jpg'
  '37807346|gallery/amptek-ebike-battery.jpg'
  '8853502|gallery/solar-rooftop-1.jpg'
  '6961088|gallery/solar-rooftop-2.jpg'
  '38171130|gallery/eastman-solar-inverter.jpg'
  '36085816|gallery/eastman-solar-battery.jpg'
  '17489163|gallery/numeric-ups.jpg'
  '33751638|gallery/commercial-inverter.jpg'
  '19810744|gallery/battery-charger.jpg'
  '37929911|gallery/powerzone-battery.jpg'
  '36085778|gallery/ams-solar-eastman-inverter.jpg'

  '36594160|showroom-real.jpg'
  '33751679|hero-real.jpg'
)

$root = Join-Path $PSScriptRoot '..\assets\img'
$ok = 0
$fail = @()
foreach ($line in $images) {
  $parts = $line -split '\|', 2
  $id = $parts[0]
  $rel = $parts[1]
  $dest = Join-Path $root $rel
  $dir = Split-Path $dest -Parent
  if (!(Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
  $url = "https://images.pexels.com/photos/$id/pexels-photo-$id.jpeg?auto=compress&cs=tinysrgb&w=1600"
  try {
    Invoke-WebRequest -Uri $url -OutFile $dest -UseBasicParsing -TimeoutSec 60
    $bytes = [IO.File]::ReadAllBytes($dest)
    if ($bytes.Length -lt 10000 -or $bytes[0] -ne 0xFF -or $bytes[1] -ne 0xD8) {
      throw "Not a valid JPEG ($($bytes.Length) bytes)"
    }
    $ok++
    Write-Output ("OK   {0,-45} {1,8:N0} KB" -f $rel, ($bytes.Length / 1KB))
  } catch {
    $fail += "$rel : $($_.Exception.Message)"
    Write-Output ("FAIL {0,-45} {1}" -f $rel, $_.Exception.Message)
  }
}
Write-Output ""
Write-Output "Downloaded: $ok / $($images.Count)"
if ($fail.Count) { Write-Output ($fail -join "`n") }
