#!/bin/bash
# Installs everything the renderer needs on a fresh GitHub Actions ubuntu runner.
set -e
sudo apt-get update -qq
sudo apt-get install -y -qq ffmpeg fontconfig
sudo mkdir -p /home/claude && sudo chown -R "$USER" /home/claude
# Poppins (the video font)
mkdir -p ~/.fonts
for w in Light LightItalic Regular Italic Medium MediumItalic SemiBold SemiBoldItalic Bold BoldItalic ExtraBold; do
  curl -fsSL -o ~/.fonts/Poppins-$w.ttf "https://github.com/google/fonts/raw/main/ofl/poppins/Poppins-$w.ttf"
done
fc-cache -f >/dev/null
# node tools, installed where the scripts expect them
npm config set prefix /home/claude/.npm-global
npm install -g tsx react react-dom playwright typescript
/home/claude/.npm-global/bin/playwright install --with-deps chromium
pip install --quiet numpy scipy
echo "deps ok"
