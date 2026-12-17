#!/bin/bash
# uso: bash mkpage.sh <parte> <escenas.js>
LIST=$(ls ../img | grep -v '_alt' | sed 's/\.png$//' | tr '\n' ' ')
sed -e "s/__PART__/$1/" -e "s/__SC__/$2/" -e "s|__IMGS__|$LIST|" page.tpl > $1.html
