set -e
cd /home/claude/ks5
python3 sub.py >/dev/null
cat r_head.txt r_helpers.js r_draw.txt r_ep.js r_tail.txt > r.html
rm -rf fr; N=$(ls bg | wc -l) node render.js
ffmpeg -y -loglevel error -framerate 30 -i fr/%05d.jpg -i mix.wav -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart DiKotaSeni_04_GitarPojokKamar.mp4
echo BUILD_OK
