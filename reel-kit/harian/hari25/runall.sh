#!/bin/bash
cd /home/claude/sureowl-web/reel-kit
one(){ n=$1; d=$2; if grep -q selesai /home/claude/h25w/c/$n.log 2>/dev/null && [ -s /home/claude/h25w/c/$n.mp4 ]; then return; fi; DPR=1.5 NT=D PRES=B node kota_shot.js $n $d /home/claude/h25w/c/$n.mp4 > /home/claude/h25w/c/$n.log 2>&1; }
export -f one
cat /home/claude/h25w/shots.txt | xargs -P 2 -L 1 bash -c 'one $0 $1'
echo ALLDONE
