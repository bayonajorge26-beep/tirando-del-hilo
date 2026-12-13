cd /home/claude/espana_aterra
rm -rf frT frC
PAGE=talavera.html FR=frT node rend.mjs 0 1860 & PAGE=talavera.html FR=frT node rend.mjs 1860 3720 & PAGE=talavera.html FR=frT node rend.mjs 3720 5575 & wait
PAGE=canarias.html FR=frC node rend.mjs 0 2425 & PAGE=canarias.html FR=frC node rend.mjs 2425 4850 & PAGE=canarias.html FR=frC node rend.mjs 4850 7265 & wait
echo done $(ls frT|wc -l) $(ls frC|wc -l)
