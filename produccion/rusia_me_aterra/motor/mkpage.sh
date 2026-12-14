#!/bin/bash
# uso: bash mkpage.sh <parte> <escenas.js>
sed -e "s/__PART__/$1/" -e "s/__SC__/$2/" -e "s/__SEQS__/[]/" page.tpl > $1.html
