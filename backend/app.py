"""Small Flask API for a server-authoritative countdown.

Set COUNTDOWN_TARGET to an ISO-8601 datetime that includes a timezone offset,
for example: 2027-01-01T00:00:00+05:30
"""
import os
from datetime import datetime, timezone

from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

DEFAULT_TARGET = "2027-01-01T00:00:00+05:30"


def get_target():
    raw_target = os.getenv("COUNTDOWN_TARGET", DEFAULT_TARGET)
    try:
        target = datetime.fromisoformat(raw_target)
    except ValueError as exc:
        raise ValueError(
            "COUNTDOWN_TARGET must be a valid ISO-8601 datetime with a timezone offset."
        ) from exc

    if target.tzinfo is None:
        raise ValueError("COUNTDOWN_TARGET must include a timezone offset, such as +05:30.")

    return target.astimezone(timezone.utc)


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "service": "sahils-love-countdown-api"})


@app.get("/api/countdown")
def countdown():
    try:
        target = get_target()
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 500

    now = datetime.now(timezone.utc)
    remaining = max(0, int((target - now).total_seconds()))

    return jsonify({
        "target": target.isoformat(),
        "server_time": now.isoformat(),
        "remaining_seconds": remaining,
        "unlocked": now >= target,
    })


if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    app.run(host="0.0.0.0", port=port, debug=False)
