cd /home/claude/sureowl-web/reel-kit
one(){ n=$1; d=$2; if grep -q selesai /home/claude/h20/c/$n.log 2>/dev/null && [ -s /home/claude/h20/c/$n.mp4 ]; then echo "skip $n"; return; fi; NT=D PRES=B node kota_shot.js $n $d /home/claude/h20/c/$n.mp4 > /home/claude/h20/c/$n.log 2>&1; }
export -f one
printf "%s\n" "h20-bangun 7.7" "h20-dalam 4.4" "h20-baru 5.2" "h20-nama 5.3" "h20-arjuna 5.0" "h20-tari 5.1" "h20-tutup 4.9" "h20-voting 4.5" "h20-lantai2 4.4" "h20-drum5 4.2" "h20-antre 3.8" "h20-aman 3.4" "h20-bass4 2.3" "h20-judul 1.8" | xargs -P 4 -L 1 bash -c 'one $0 $1'
echo ALLDONE
