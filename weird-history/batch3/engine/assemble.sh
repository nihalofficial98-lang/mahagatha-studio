#!/bin/bash
# usage: assemble.sh NN "Title"   -> NN/video_raw.mp4 and titled copy
cd "$(dirname "$0")/../$1" && ffmpeg -v error -y -framerate 30 -i frames/%05d.jpg -i mix.wav -c:v libx264 -pix_fmt yuv420p -crf 20 -c:a aac -b:a 192k -shortest video_raw.mp4 && /home/user/mahagatha-studio/studio/titled_copy.sh video_raw.mp4 "$2"
