Add-Type -AssemblyName System.Drawing

$rootDir = Split-Path -Parent $PSScriptRoot
$srcLogoPath = Join-Path $rootDir "assets\logo\appicon1.png"
$resDir = Join-Path $rootDir "android\app\src\main\res"

if (-not (Test-Path $srcLogoPath)) {
    Write-Error "Source logo not found at $srcLogoPath"
    exit 1
}

$srcImg = [System.Drawing.Bitmap]::FromFile($srcLogoPath)

# Helper function to resize an image and save
function Resize-Image($source, $targetPath, $targetWidth, $targetHeight, $bgColor = $null, $drawCentered = $false) {
    $bmp = New-Object System.Drawing.Bitmap($targetWidth, $targetHeight, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

    if ($bgColor -ne $null) {
        $brush = New-Object System.Drawing.SolidBrush($bgColor)
        $g.FillRectangle($brush, 0, 0, $targetWidth, $targetHeight)
        $brush.Dispose()
    } else {
        $g.Clear([System.Drawing.Color]::Transparent)
    }

    if ($drawCentered) {
        # Scale icon to fit nicely inside canvas (72% of smallest dimension to stay inside adaptive safe zone)
        $maxDimension = [Math]::Min($targetWidth, $targetHeight) * 0.72
        $scale = $maxDimension / [Math]::Max($source.Width, $source.Height)
        $destW = [int]($source.Width * $scale)
        $destH = [int]($source.Height * $scale)
        $destX = [int](($targetWidth - $destW) / 2)
        $destY = [int](($targetHeight - $destH) / 2)
        $g.DrawImage($source, $destX, $destY, $destW, $destH)
    } else {
        $g.DrawImage($source, 0, 0, $targetWidth, $targetHeight)
    }

    $g.Dispose()
    
    $parentDir = [System.IO.Path]::GetDirectoryName($targetPath)
    if (-not (Test-Path $parentDir)) {
        New-Item -ItemType Directory -Path $parentDir -Force | Out-Null
    }
    
    $bmp.Save($targetPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Host "Generated: $targetPath ($($targetWidth)x$($targetHeight))"
}

# 1. Launcher icons
$iconSizes = @{
    "mipmap-mdpi" = 48
    "mipmap-hdpi" = 72
    "mipmap-xhdpi" = 96
    "mipmap-xxhdpi" = 144
    "mipmap-xxxhdpi" = 192
}

$darkBg = [System.Drawing.Color]::FromArgb(255, 12, 6, 2)

foreach ($entry in $iconSizes.GetEnumerator()) {
    $folder = $entry.Key
    $size = $entry.Value
    
    # Standard square icon with rounded dark background
    $iconPath = Join-Path $resDir "$folder\ic_launcher.png"
    Resize-Image $srcImg $iconPath $size $size $null $false

    # Round icon
    $roundPath = Join-Path $resDir "$folder\ic_launcher_round.png"
    Resize-Image $srcImg $roundPath $size $size $null $false

    # Adaptive foreground (scaled with padding inside 108dp canvas)
    $fgSize = [int]($size * 2.25)
    $fgPath = Join-Path $resDir "$folder\ic_launcher_foreground.png"
    Resize-Image $srcImg $fgPath $fgSize $fgSize $null $true
}

# 2. Splash screens
$splashSizes = @{
    "drawable" = @{ w = 480; h = 800 }
    "drawable-port-mdpi" = @{ w = 320; h = 480 }
    "drawable-port-hdpi" = @{ w = 480; h = 800 }
    "drawable-port-xhdpi" = @{ w = 720; h = 1280 }
    "drawable-port-xxhdpi" = @{ w = 960; h = 1600 }
    "drawable-port-xxxhdpi" = @{ w = 1280; h = 1920 }
    "drawable-land-mdpi" = @{ w = 480; h = 320 }
    "drawable-land-hdpi" = @{ w = 800; h = 480 }
    "drawable-land-xhdpi" = @{ w = 1280; h = 720 }
    "drawable-land-xxhdpi" = @{ w = 1600; h = 960 }
    "drawable-land-xxxhdpi" = @{ w = 1920; h = 1280 }
}

foreach ($entry in $splashSizes.GetEnumerator()) {
    $folder = $entry.Key
    $w = $entry.Value.w
    $h = $entry.Value.h
    $splashPath = Join-Path $resDir "$folder\splash.png"
    Resize-Image $srcImg $splashPath $w $h $darkBg $true
}

$srcImg.Dispose()
Write-Host "All icons and splash screens generated successfully!"
