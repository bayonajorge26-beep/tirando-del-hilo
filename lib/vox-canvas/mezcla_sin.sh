#!/bin/bash
# voz + efectos (sin música), ducking suave de efectos bajo la voz, master -16 LUFS
# uso: bash mezcla_sin.sh voz.wav sfx.wav DURACION salida.m4a
V=$1;S=$2;D=$3;O=$4
ffmpeg -v error -y -i "$V" -i "$S" -filter_complex "\
[1:a]aformat=channel_layouts=stereo,volume=0.7[s];[0:a]aformat=channel_layouts=stereo,apad,atrim=0:$D,asplit=2[v][k];\
[s][k]sidechaincompress=threshold=0.05:ratio=2.5:attack=10:release=250[sd];\
[v][sd]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-16:TP=-1.5:LRA=11[o]" -map "[o]" -ar 44100 -c:a aac -b:a 192k "$O"
