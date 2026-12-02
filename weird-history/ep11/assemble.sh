#!/bin/bash
cd "$(dirname "$0")"
ffmpeg -v error -y -framerate 30 -i frames/%05d.jpg -i mix.wav -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -b:a 192k -shortest pilot_raw.mp4 && /home/user/mahagatha-studio/studio/titled_copy.sh pilot_raw.mp4 "How the Fuck Did This Happen - Ep10 He Bet a Million That Boring Beats Genius"
