# Python countdown API

This is an optional Flask backend for the Sahil's Love website. It calculates the countdown using the server clock rather than each visitor's device clock.

## Run locally

Use Python 3.10 or newer.

```bash
cd backend
python -m venv .venv
```

Activate the environment:

- Windows PowerShell: `.venv\Scripts\Activate.ps1`
- macOS/Linux: `source .venv/bin/activate`

Install and run:

```bash
pip install -r requirements.txt
python app.py
```

The API will run at `http://127.0.0.1:5000`.

## API endpoints

- `GET /api/health` — basic service status.
- `GET /api/countdown` — returns the target, server time, remaining seconds and whether the target has passed.

## Configure the target

Set `COUNTDOWN_TARGET` to an ISO-8601 date and time **with a timezone offset**. Example for India:

```text
2027-01-01T00:00:00+05:30
```

If the variable is not set, the API uses that example target by default.

## Deployment

Deploy this folder to a Python web host that supports Flask. Use this start command:

```bash
gunicorn app:app
```

Set the `COUNTDOWN_TARGET` environment variable in the hosting dashboard. After deployment, test `/api/health` and `/api/countdown`.

## Integration status

This API is a backend starter and is **not yet connected to the browser countdown in `index.html`**. GitHub Pages serves static files and cannot run Flask. The API must be deployed separately, and the frontend must be configured to call its deployed URL before it can control the website's countdown.
