cd /home/claude/sureowl-web/reel-kit
one(){ n=$1; d=$2; if grep -q selesai /home/claude/h19/c/$n.log 2>/dev/null && [ -s /home/claude/h19/c/$n.mp4 ]; then echo "skip $n"; return; fi; NT=D PRES=B node kota_shot.js $n $d /home/claude/h19/c/$n.mp4 > /home/claude/h19/c/$n.log 2>&1; }
export -f one
printf "%s\n" "h19-musisi 4.1" "h19-gempa 3.8" "h19-masuk 4.1" "h19-tutup 5.3" "h19-lahan 5.1" "h19-dateng 2.8" "h19-bas3 3.5" "h19-janji 4.2" "h19-judul 2.9" "h19-cta 3.8" "h19-auzan 3.5" "h19-tari 3.0" "h19-kaget 3.1" "h19-rebutan 2.4" "h19-hitung 2.1" "h19-papan 1.9" | xargs -P 4 -L 1 bash -c 'one $0 $1'
echo ALLDONE
