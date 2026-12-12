#!/usr/bin/env bash
# Renders the Lora and Market Intelligence pages' videos to ../public/video/<id>.mp4 and .jpg (poster).
# No webm: for these flat screens it comes out larger than the mp4.
# Usage: ./render-lora.sh            (all)   ./render-lora.sh lora-ads   (one)
set -euo pipefail
cd "$(dirname "$0")"
OUT=../public/video
IDS=${1:-"lora-social lora-ads lora-search lora-brief lora-competitors lora-email lora-plan lora-own-ai lora-how-plan lora-how-create lora-how-improve lora-how-schedule market-viral market-reviews market-answers market-rival via-chatgpt via-claude via-grok via-muse shop-answers shop-ads shop-tiktok shop-launch"}
for id in $IDS; do
  npx remotion render src/index.ts "$id" "$OUT/$id.mp4" --scale=1.5 --codec=h264 --crf=26 --x264-preset=veryslow --pixel-format=yuv420p --color-space=bt709 --jpeg-quality=94 --muted --log=error
  npx remotion still src/index.ts "$id" "$OUT/$id.jpg" --scale=1 --frame=0 --image-format=jpeg --jpeg-quality=80 --log=error
done
