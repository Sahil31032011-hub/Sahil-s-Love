# Sahil's Love

A personal, interactive surprise website built with HTML, CSS and JavaScript. It brings together a countdown, a letter, photos, videos, music and animated reveal screens in one browser experience. An optional Python backend starter is included for a server-controlled countdown.

## Project structure

```text
Sahil-s-Love/
├── index.html              # Page structure and screen content
├── css/
│   └── styles.css          # All visual styles and responsive layouts
├── js/
│   └── app.js              # Settings, content arrays and interactions
├── photos/                 # Add your own photo files here
├── videos/                 # Add your own video files here
├── music/                  # Add your own music files here
└── backend/
    ├── app.py              # Optional Flask countdown API
    ├── requirements.txt
    └── README.md
```

Keep the CSS and JavaScript paths in `index.html` unchanged unless you also move the files and update those references.

## Features

- Introductory entry screen (not authentication)
- Animated opening and secret envelope
- Typewriter-style letter
- Photo gallery with an enlarged viewer and slideshow
- Memory timeline generated from the photo collection
- Video gallery
- A Music: ON/OFF toggle on the Memory Wall (music starts off)
- Countdown that keeps the special message locked until the target time
- Message jar with rotating notes
- Hidden surprise and animated finale
- Name-reveal screen with editable name placeholders
- Responsive layout and reduced-motion support

## Countdown behaviour

The current browser countdown in `index.html` uses the visitor's device clock. The optional Python API in `backend/` can calculate the remaining time using a server clock instead.

**Important:** the Python API is a starter and is not yet connected to the website's browser countdown. It must be deployed separately and the frontend must be configured to call its URL before it can control the on-page countdown.

## Personalize the website

Open `js/app.js` and find the `SETTINGS` object. Change the placeholder values, including `NAME`, `YOUR_NAME`, `HER_NAME`, `OPENING_MESSAGE`, `LETTER`, `FINAL_MESSAGE`, `NAME_REVEAL_MESSAGE` and `SPECIAL_MESSAGE`.

The countdown settings are separate constants in `js/app.js`, not properties of `SETTINGS`:

- `COUNTDOWN_TARGET` — use an ISO-8601 date/time with a timezone offset, such as `2027-01-01T00:00:00+05:30` for India.
- `COUNTDOWN_LABEL` — the text shown above the countdown.

The browser version is evaluated using the visitor's local device time.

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

## Ultimate interactive features

The opening screen now links to seven additional experiences:

- **Interactive memory wall:** creates two hanging photo tracks with fairy lights, rope movement, clickable Polaroids and a 3D story flip. It uses the `PHOTOS` array.
- **Multiple secret letters:** edit the `SECRET_LETTERS` array in `index.html`.
- **Interactive star map:** select stars to reveal messages from `STAR_MESSAGES`.
- **Memory quiz:** edit the questions and answers in `MEMORY_QUIZ`.
- **Cinematic slideshow:** plays the photos in `PHOTOS` with play, pause, previous and next controls. Music is controlled separately from the Memory Wall.
- **Multiple countdowns:** edit the `COUNTDOWN_EVENTS` array. Each event uses its own date.
- **Pin a New Memory:** accepts an image, caption, date, story, location and author, then saves it in the current browser's IndexedDB storage.
- **3D Polaroid viewer:** flip a photo card to read its story, location and author; use the navigation arrows or mobile swipe to browse.
- **Fairy lights and wind:** warm bulbs twinkle along the memory ropes, with occasional gentle wind movement.
- **Mystery gift:** remains locked until the main `COUNTDOWN_TARGET` is reached.

### Countdown lock and testing

The special message and mystery gift both check the main `COUNTDOWN_TARGET` timestamp before opening. The main countdown should include the correct timezone offset; for India, use `+05:30`, for example `2027-01-01T00:00:00+05:30`.

The browser countdown still uses the visitor's device clock. The optional Flask API is not connected to the website yet, so this is a client-side countdown gate rather than a server-enforced security boundary. The entry screen is only a navigation transition, and the countdown is client-side. Neither is an authentication or security boundary. Never commit passwords, private photos, private videos or personal information to a public repository.

To test the lock without waiting, temporarily set `COUNTDOWN_TARGET` to a time a few minutes in the future. Confirm that the special-message button and gift are unavailable before that time, then wait until the countdown reaches zero and confirm both unlock. Restore your intended date afterwards.
 
## Python backend (optional)

The `backend/` folder contains a small Flask API:

- `GET /api/health` checks that the API is running.
- `GET /api/countdown` returns the target time, server time, remaining seconds and unlock status.
- `requirements.txt` lists the Python packages.
- `backend/README.md` explains local setup and deployment.

To run it locally, install Python 3.10+, open a terminal in `backend/`, create and activate a virtual environment, then run:

```bash
pip install -r requirements.txt
python app.py
```

The API runs at `http://127.0.0.1:5000`. For deployment, use the start command `gunicorn app:app` and set `COUNTDOWN_TARGET` to an ISO-8601 date/time with a timezone offset, for example `2027-01-01T00:00:00+05:30`.

GitHub Pages cannot run Python. Keep the frontend on GitHub Pages and deploy the Python backend separately to a Python-compatible host. Follow `backend/README.md` for details. The API is not yet wired into `index.html`.

## Run the website locally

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

If this repository or its GitHub Pages site is public, files committed to it—including photos, videos, music and page source—may be accessible to other people. The entry screen is not authentication and does not hide files from anyone who can inspect the website or repository. Only upload media and personal information that you have permission to share.

## Built with

- HTML
- CSS
- JavaScript
- Python and Flask (optional backend)
- GitHub Pages (frontend hosting)

---

Created by **Sahil**.


## Spotify player
The site includes a Spotify embed frame. Set SPOTIFY_PLAYLIST_URL near the top of js/app.js to a Spotify share URL for a playlist, album, track, artist, show or episode. The embedded Spotify player supplies its own playback and track-selection controls. Spotify Free ads and account restrictions may apply. The frame remains a placeholder until a link is configured.
