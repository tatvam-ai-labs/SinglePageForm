<#
  Generates src/app/opengraph-image.png - the 1200x630 preview card that
  WhatsApp, Facebook and X show when the link is shared.

  Run it again whenever the event date or venue changes:

      powershell -ExecutionPolicy Bypass -File scripts/generate-og.ps1

  (A dynamic next/og route was the original plan, but @vercel/og cannot be
  prerendered on Windows when the project path contains a space, so the card is
  generated once and committed instead - which also makes builds faster.)
#>

param(
  [string]$EventDate = 'Sunday, 20 September 2026',
  [string]$Venue     = 'RBT Ground, Hyderabad'
)

Add-Type -AssemblyName System.Drawing

$W = 1200; $H = 630
$bmp = New-Object System.Drawing.Bitmap($W, $H)
$g   = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode     = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

# --- Background: deep burgundy gradient -------------------------------------
$rect  = New-Object System.Drawing.Rectangle(0, 0, $W, $H)
$brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  $rect,
  [System.Drawing.ColorTranslator]::FromHtml('#8F1720'),
  [System.Drawing.ColorTranslator]::FromHtml('#3D040B'),
  60.0)
$g.FillRectangle($brush, $rect)

# Warm lamp glow behind the title
$glowPath = New-Object System.Drawing.Drawing2D.GraphicsPath
$glowPath.AddEllipse(180, -220, 840, 700)
$glow = New-Object System.Drawing.Drawing2D.PathGradientBrush($glowPath)
$glow.CenterColor = [System.Drawing.Color]::FromArgb(70, 242, 199, 92)
$glow.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 242, 199, 92))
$g.FillPath($glow, $glowPath)

# --- Gold double border ------------------------------------------------------
$gold      = [System.Drawing.ColorTranslator]::FromHtml('#D4A437')
$goldBright= [System.Drawing.ColorTranslator]::FromHtml('#F2C75C')
$penOuter  = New-Object System.Drawing.Pen($gold, 3)
$penInner  = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(120, 242, 199, 92), 1)
$g.DrawRectangle($penOuter, 26, 26, $W - 52, $H - 52)
$g.DrawRectangle($penInner, 40, 40, $W - 80, $H - 80)

# --- Text --------------------------------------------------------------------
$centre = New-Object System.Drawing.StringFormat
$centre.Alignment     = [System.Drawing.StringAlignment]::Center
$centre.LineAlignment = [System.Drawing.StringAlignment]::Center

function Write-Line($text, $fontName, $size, $style, $color, $y, $height) {
  $font = New-Object System.Drawing.Font($fontName, $size, $style, [System.Drawing.GraphicsUnit]::Pixel)
  $b    = New-Object System.Drawing.SolidBrush($color)
  $box  = New-Object System.Drawing.RectangleF(0, $y, $W, $height)
  $script:g.DrawString($text, $font, $b, $box, $script:centre)
  $font.Dispose(); $b.Dispose()
}

# Om - Nirmala UI ships with Windows and covers Devanagari.
Write-Line ([char]0x0950) 'Nirmala UI' 78 ([System.Drawing.FontStyle]::Regular) $goldBright 74 90
Write-Line 'SRI LALITHA SAHASRANAMA' 'Georgia' 40 ([System.Drawing.FontStyle]::Regular) $gold 178 56
Write-Line 'PARAYANA MAHOTSAVAM' 'Georgia' 66 ([System.Drawing.FontStyle]::Bold) ([System.Drawing.ColorTranslator]::FromHtml('#FFF9ED')) 236 84

# Divider
$divider = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  (New-Object System.Drawing.Rectangle(390, 344, 420, 2)),
  [System.Drawing.Color]::FromArgb(0, 212, 164, 55),
  $gold, 0.0)
$g.FillRectangle($divider, 390, 344, 420, 2)

Write-Line $EventDate 'Georgia' 38 ([System.Drawing.FontStyle]::Regular) $goldBright 372 54
Write-Line $Venue     'Georgia' 32 ([System.Drawing.FontStyle]::Regular) ([System.Drawing.ColorTranslator]::FromHtml('#FFF3D9')) 428 48

# --- Register pill -----------------------------------------------------------
$pill = New-Object System.Drawing.Drawing2D.GraphicsPath
$px = 430; $py = 502; $pw = 340; $ph = 72; $r = 36
$pill.AddArc($px, $py, $r * 2, $ph, 90, 180)
$pill.AddArc($px + $pw - $r * 2, $py, $r * 2, $ph, 270, 180)
$pill.CloseFigure()
$pillBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  (New-Object System.Drawing.Rectangle($px, $py, $pw, $ph)), $goldBright, $gold, 60.0)
$g.FillPath($pillBrush, $pill)
Write-Line 'REGISTER NOW' 'Georgia' 30 ([System.Drawing.FontStyle]::Bold) ([System.Drawing.ColorTranslator]::FromHtml('#3D040B')) 518 44

# --- Save --------------------------------------------------------------------
$out = Join-Path $PSScriptRoot '..\src\app\opengraph-image.png'
$out = [System.IO.Path]::GetFullPath($out)
$bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
Write-Host "Open Graph image written to $out"
