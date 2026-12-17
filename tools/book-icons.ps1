# Rebuild the launch icons with the installed FFmpeg. Keep the masked image within radius 40%.
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
foreach ($icon in @(@('180',180,176),@('192',192,188),@('512',512,502),@('maskable-512',512,356))) {
    $name,$canvas,$width = $icon
    $filter = "color=0x124d50:s=${canvas}x${canvas},format=rgb24[bg];[0:v]scale=${width}:${width}:flags=lanczos[art];[bg][art]overlay=(W-w)/2:(H-h)/2:format=rgb:shortest=1,format=rgb24,split[colors][pixels];[colors]palettegen=reserve_transparent=0[palette];[pixels][palette]paletteuse=dither=bayer:bayer_scale=3"
    ffmpeg -v error -y -i "$root/assets/mascot.webp" -filter_complex $filter -frames:v 1 -update 1 "$root/icons/book-$name.png"
    if ($LASTEXITCODE) {throw "Could not render $name"}
}
