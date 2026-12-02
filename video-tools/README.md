# video-tools

Three tools for making and processing videos. Notes only, no code copied from any video. Links are the official project pages.

## 1. yt-dlp
Command-line downloader for video and audio from many sites.
- Official: https://github.com/yt-dlp/yt-dlp
- Install guide: https://github.com/yt-dlp/yt-dlp/wiki/Installation

Install (from the official install page):
```
python3 -m pip install -U "yt-dlp[default]"
brew install yt-dlp                          # macOS
winget install --source winget --id yt-dlp.yt-dlp   # Windows
```
Examples:
```
yt-dlp "VIDEO_URL"                    # download best quality
yt-dlp -x --audio-format mp3 "URL"    # audio only
yt-dlp -F "URL"                       # list formats
yt-dlp -U                             # update
```
Only download content you have the right to use.

## 2. FFmpeg
Converts, cuts, merges and compresses video and audio. HyperFrames needs it.
- Official: https://ffmpeg.org/
- Download: https://ffmpeg.org/download.html

Install with a package manager (see the download page for builds):
```
brew install ffmpeg          # macOS
sudo apt install ffmpeg      # Debian/Ubuntu
```
Examples:
```
ffmpeg -i in.mov out.mp4                          # convert
ffmpeg -i in.mp4 -ss 00:00:05 -t 10 -c copy cut.mp4   # cut 10s from 5s
ffmpeg -i in.mp4 -vn -c:a libmp3lame audio.mp3    # extract audio
ffmpeg -i in.mp4 -vf scale=1080:-2 -crf 23 small.mp4  # resize/compress
```

## 3. HyperFrames (by HeyGen)
Open-source video tool: write HTML, render MP4. Works with coding agents or the Studio app.
- Official: https://github.com/heygen-com/hyperframes
- Docs: https://hyperframes.video/docs

Requirements: Node.js 22.19+ and FFmpeg.
```
npx hyperframes init my-video    # new project
npx hyperframes preview          # live preview in browser
npx hyperframes render           # render to MP4
npx hyperframes help <command>   # options
```
Review any community skills or templates before using them.
