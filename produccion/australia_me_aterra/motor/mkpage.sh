#!/bin/bash
# uso: bash mkpage.sh <parte> <escenas.js>
LIST=$(ls ../img | sed 's/\.png$//' | tr '\n' ' ')
SEQ=$(ls ../img_seq 2>/dev/null | sed 's/\.jpg$//' | tr '\n' ' ')
sed -e "s/__PART__/$1/" -e "s/__SC__/$2/" -e "s|__IMGS__|$LIST|" -e "s|__SEQ__|$SEQ|" page.tpl > $1.html
