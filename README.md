# Sahil's Love

A personal, interactive surprise website built with HTML, CSS and JavaScript. It brings together a countdown, a letter, photos, videos, music and animated reveal screens in one browser experience.

## Features

- Password-entry screen
- Animated opening and secret envelope
- Typewriter-style letter
- Photo gallery with an enlarged viewer and slideshow
- Memory timeline generated from the photo collection
- Video gallery
- Music player with playlist controls and visualizer
- Countdown that keeps the special message locked until the target time
- Message jar with rotating notes
- Hidden surprise and animated finale
- Name-reveal screen with editable name placeholders
- Responsive layout and reduced-motion support

## Countdown behaviour

The special message is locked until the configured countdown target is reached. When the timer reaches zero, the message unlocks. If the countdown screen is open at that moment, the message can appear automatically; otherwise, the unlocked-message button is available.

The countdown uses the visitor's device clock. It is intended for a personal surprise, not as a secure or tamper-proof timer.

## Personalize the website

Open `index.html` and find the `SETTINGS` object. Change the placeholder values, including:

- `PASSWORD`
- `YOUR_NAME` and `HER_NAME`
- `OPENING_MESSAGE`
- `LETTER`
- `FINAL_MESSAGE`
- `SPECIAL_MESSAGE`
- `COUNTDOWN_TARGET` and `COUNTDOWN_LABEL`

Use a date and time in the format `YYYY-MM-DDTHH:MM:SS` for `COUNTDOWN_TARGET`. The countdown is evaluated using the visitor's local device time.

## Add your own photos, videos and music

Upload your media files into the matching folders in the repository, then make sure the filenames match the paths in `index.html`.

| Folder | Example filenames |
| --- | --- |
| `photos/` | `photo1.jpg`, `photo2.jpg`, `photo3.jpg` |
| `videos/` | `video1.mp4`, `video2.mp4` |
| `music/` | `lovemusic.mp3` |

To add more photos or videos, add another entry to the `PHOTOS` or `VIDEOS` array in `index.html`. To add songs, upload each audio file into `music/` and add its path and title to `MUSIC_PLAYLIST`.

Example playlist entry:

```js
{ src: "music/song2.mp3", title: "Another favourite" }
```

Keep filenames and paths exactly aligned, including uppercase and lowercase letters.

## Run locally

1. Download or clone this repository.
2. Keep `index.html` and the `photos/`, `videos/` and `music/` folders together.
3. Open `index.html` in a modern browser.

For a more realistic test, run the folder with a local static web server and test the page on both desktop and mobile.

## Publish with GitHub Pages

1. Open the repository's **Settings** tab.
2. Select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/(root)` folder, then save.
5. Wait for GitHub Pages to finish publishing and use the URL shown in the Pages settings.

## Important privacy note

If this repository or its GitHub Pages site is public, files committed to it—including photos, videos, music and page source—may be accessible to other people. The password screen is only a front-end gate; it does not provide real security or hide files from someone who can inspect the website or repository. Only upload media and personal information that you have permission to share.

## Built with

- HTML
- CSS
- JavaScript
- GitHub Pages (optional hosting)

---

Created by **Sahil**.
