#!/bin/bash
# uso: bash parte3.sh <parte> <sc.js>   escenas a mano v3: render + efectos + encode -> /tmp/out/<parte>.mkv
set -e; P=$1; SCF=$2; FR=/tmp/fr/$P
bash mkpage.sh $P $SCF; node tl3.mjs $P
rm -rf $FR; bash renderparte.sh $P $FR
python3 sfx.py $P
mkdir -p /tmp/out
ffmpeg -y -v error -framerate 30 -i $FR/%05d.jpg -i ../voz/$P.mp3 -i /tmp/fr/sfx_$P.wav \
 -filter_complex "[1:a]aresample=48000,aformat=channel_layouts=stereo[v];[2:a]aresample=48000,aformat=channel_layouts=stereo[s];[v][s]amix=inputs=2:normalize=0:duration=first[a]" \
 -map 0:v -map "[a]" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a pcm_s16le -shortest /tmp/out/$P.mkv
rm -rf $FR; echo "OK $P"
