#!/usr/bin/env python3
"""Fetch a few replacement photos (real, professional) for clipart slots.
Sequential with retry/backoff to avoid 429 rate limiting."""
import json
import subprocess
import sys
import time
import urllib.request

JOBS = [
    ("logistics-truck", "container truck highway logistics transport"),
    ("logistics-port", "container port crane loading cargo ship terminal"),
    ("logistics-ship", "cargo container ship ocean sea freight"),
    ("handshake-partnership", "business handshake partnership office professionals"),
]

OUT_DIR = "/home/z/my-project/img-results"
import os
os.makedirs(OUT_DIR, exist_ok=True)


def parse_raw(raw: str):
    if not raw:
        return None
    start = raw.find("{")
    end = raw.rfind("}")
    if start == -1 or end == -1:
        return None
    try:
        return json.loads(raw[start : end + 1])
    except json.JSONDecodeError:
        return None


def search(key: str, query: str):
    out_json = os.path.join(OUT_DIR, f"{key}.json")
    if os.path.exists(out_json):
        print(f"[skip] {key} already done")
        return True
    for attempt in range(5):
        try:
            r = subprocess.run(
                ["z-ai", "image-search", "-q", query, "--count", "6", "--gl", "us", "--no-rank"],
                capture_output=True,
                text=True,
                timeout=150,
            )
            d = parse_raw(r.stdout or "")
            if d and d.get("success") and d.get("results"):
                with open(out_json, "w") as f:
                    json.dump(d, f)
                print(f"[ok] {key}: {len(d['results'])} results")
                return True
            print(f"[retry {attempt+1}] {key}: no results (429?)")
        except subprocess.TimeoutExpired:
            print(f"[retry {attempt+1}] {key}: timeout")
        time.sleep(min(60, 10 * (2**attempt)))
    return False


def _num(v):
    try:
        return int(str(v).replace("px", "").strip())
    except Exception:
        return 0


def pick(results, min_w=800):
    """Pick a good landscape photo URL."""
    fallback = None
    for r in results:
        url = r.get("original_url") or r.get("image_url") or r.get("url") or ""
        if not url:
            continue
        w = _num(r.get("original_width"))
        h = _num(r.get("original_height"))
        if w and h and w >= h and w >= min_w:
            return url, w, h
        if fallback is None:
            fallback = (url, w, h)
    return fallback or (None, 0, 0)


def download(key: str, url: str, ext=".jpg"):
    dest = f"/home/z/my-project/public/images/{key}{ext}"
    if os.path.exists(dest):
        print(f"[skip] {dest} exists")
        return True
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = resp.read()
        if len(data) < 10000:
            print(f"[warn] {key}: file too small ({len(data)} bytes)")
            return False
        with open(dest, "wb") as f:
            f.write(data)
        print(f"[dl] {dest} ({len(data)//1024} KB)")
        return True
    except Exception as e:
        print(f"[err] {key}: {e}")
        return False


def main():
    ok_all = True
    for key, query in JOBS:
        if not search(key, query):
            ok_all = False
            continue
        with open(os.path.join(OUT_DIR, f"{key}.json")) as f:
            d = json.load(f)
        results = d.get("results", [])
        # try up to 3 candidates
        for i in range(min(3, len(results))):
            url, w, h = pick(results[i:])
            if not url:
                continue
            print(f"  trying {key}: {url[:90]} ({w}x{h})")
            if download(key, url):
                break
        else:
            ok_all = False
        time.sleep(2)
    sys.exit(0 if ok_all else 1)


if __name__ == "__main__":
    main()
