set -e
cd /home/claude/ks3
python3 tl.py >/dev/null && python3 sub.py && python3 build_bg.py
cat r_head.txt r_helpers.js r_draw.txt r_ep.js r_tail.txt > r.html
rm -rf fr; N=$(ls bg | wc -l) node render.js
ffmpeg -y -loglevel error -framerate 30 -i fr/%05d.jpg -i mix.wav -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart KotaSeni_GameRilis.mp4
echo BUILD_OK
