set -e
cd "$(dirname "$0")"
FF="/c/Users/User/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg"
for pair in "TutorialVertical:9x16" "TutorialHorizontal:16x9"; do
  c=${pair%%:*}; n=${pair##*:}
  npx remotion render src/remotion/index.ts $c out/raw-$n.mp4 --codec h264 > out/render_$n.log 2>&1
  "$FF" -y -v error -i out/raw-$n.mp4 -vf "scale=in_range=full:out_range=tv,format=yuv420p" -c:v libx264 -preset medium -crf 20 -profile:v high -level 4.1 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart -c:a copy out/laporjalan-tutorial-$n.mp4
  rm out/raw-$n.mp4
done
echo ALLDONE > out/render_done.txt
