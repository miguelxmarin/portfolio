# Miguel Marin: portfolio

A static site with no build step, hosted on GitHub Pages. The brand follows `personal-brand/brand_brief.md` (The Cosmopolitan Wanderer).

## Add a video
1. Compress it to vertical 720 px wide, about 2–5 MB:
   `ffmpeg -i input.mp4 -vf scale=720:-2 -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 96k -movflags +faststart videos/name.mp4`
2. Make the poster frame:
   `ffmpeg -ss 1.5 -i input.mp4 -frames:v 1 -vf scale=540:-2 posters/name.jpg`
3. Add an entry to `videos.js`. The order in the file is the order on the site, and new categories appear as filters automatically.
4. `git add . && git commit -m "Add video" && git push`. The site updates in about a minute.

GitHub refuses files over 100 MB. Keep each video under about 15 MB.

## Preview locally
`python -m http.server 8765`, then open http://127.0.0.1:8765
