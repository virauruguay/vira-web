#!/usr/bin/env bash
# Vuelve a hacer los videos de la portada desde la ciudad 3D (filmar/ciudad.js).
# Necesita node con Playwright y ffmpeg. Uso: bash filmar.sh [carpeta temporal]
set -euo pipefail
cd "$(dirname "$0")"
T=${1:-$(mktemp -d)}
[ -d "$T/ancha" ] || node filmar.js ancha "$T/ancha" 10 13 24 1 &
[ -d "$T/alta" ] || node filmar.js alta "$T/alta" 10 13 24 1 &
wait
mkdir -p ../video
for v in ancha:32 alta:32; do
  n=${v%:*}
  # el bucle dura 12 s: los 8 cuadros que siguen (288 a 295) se funden con los 8 primeros y no se nota el corte
  ffmpeg -v error -y -framerate 24 -i "$T/$n/%04d.jpg" -filter_complex \
    "[0]split[a][b];[a]trim=start_frame=8:end_frame=296,setpts=PTS-STARTPTS[m];[b]trim=end_frame=8,setpts=PTS-STARTPTS+(280/24)/TB[i];[m][i]xfade=duration=0.3333:offset=11.6667,format=yuv420p" \
    -an -c:v libx264 -preset slow -crf "${v#*:}" -profile:v high -movflags +faststart "../video/ciudad-$n.mp4"
  ffmpeg -v error -y -i "../video/ciudad-$n.mp4" -frames:v 1 -c:v libwebp -quality 74 "../img/ciudad-$n.webp" # la foto es el primer cuadro
done
ls -l ../video ../img/ciudad-*
