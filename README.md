# Tim AI ☀️🌈

A sunny, silly chat-buddy demo with colorful chat chrome, a rainbow-intensity slider, dark/light mode, playful preset replies, a simple chess bot, and a private in-browser video clipper.

The chat's Sunshine version increments with each feature update; this release is **Sunshine 5**.

## Run locally

Open `index.html` in a browser. No build step or API key needed. The theme toggle, rainbow meter, reply variation, chess bot, and video clipper run in the browser. Chess uses the vendored chess.js rules library; video files and chat messages stay on your device.

> Tim AI is a front-end demo, not a live large language model. Replies are selected from a small set of presets.

The chess bot is a small material-and-position search engine, intended for a friendly game rather than tournament play. The clipper records a selected time range to WebM and requires browser support for `captureStream` and `MediaRecorder`.

Explore mode opens DuckDuckGo results in a new tab and can preview direct image/video links, YouTube/Vimeo videos, or pages that allow embedding. It does not read or summarize search results, and it cannot bypass websites or network restrictions. The sidebar also promotes the creator's YouTube and Twitch channels.

## GitHub Pages

The included workflow deploys the site automatically whenever you push to `main`. In the repository's **Settings → Pages**, set the source to **GitHub Actions** if it is not selected already. The free site URL will be:

`https://graysonmarnold0828-max.github.io/tim-ai/`
