#!/bin/bash
# uso: bash renderparte.sh <parte> <carpeta_fotogramas>   (4 procesos en paralelo)
P=$1; FR=$2; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 ../voz/$P.mp3)
N=$(python3 -c "import math;print(math.ceil($D*30))"); Q=$(( (N+3)/4 ))
for i in 0 1 2 3; do A=$((i*Q)); B=$(( (i+1)*Q<N ? (i+1)*Q : N )); PAGE=$P.html FR=$FR CHROME=/opt/pw-browsers/chromium node rend.mjs $A $B & done; wait
echo "$P $N fotogramas"
