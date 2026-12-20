"""Shared app schema, ranking, normalization and atomic local caches."""
from __future__ import annotations

import gzip
import json
import os
import re
import shutil
import tempfile
import time
import unicodedata
from dataclasses import dataclass
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
CACHE = HERE / ".cache"
BANK = ROOT / "dist" / "bank.js"
AGENT = os.environ.get("BANK_USER_AGENT", "DeepdropTriviaBank/1.0 (offline trivia generator; https://github.com/not-nicholas8341/KRILLION-UNLIMITED)")
QID = re.compile(r"Q\d+$", re.I)


def read_config():
    source = (ROOT / "dist/engine.js").read_text(encoding="utf-8")
    def number(key):
        return int(re.search(r"const\s+" + key + r"\s*=\s*(\d+)", source)[1])
    block = re.search(r"const\s+TIERS\s*=\s*\[(.*?)\]", source, re.S)[1]
    tiers = re.findall(r"""name:\s*['"]([^'"]+)['"],\s*points:\s*(\d+)""", block)
    miss, special = number("MISS"), number("RED_HERRING")
    if (len(tiers) != miss + 1 or special != miss - 1 or special < 3 or
            int(tiers[miss][1]) != 0 or number("ROUNDS") != 7):
        raise ValueError("Unexpected engine configuration. Check tier and round layout.")
    scores = [int(points) for _, points in tiers[:special]]
    if scores != sorted(set(scores)):
        raise ValueError("Expected ascending ordinary tier points")
    return tuple(name for name, _ in tiers[:special]), miss


TIERS, SLOTS = read_config()
TRANSLATE = str.maketrans({"&": "and", "æ": "ae", "œ": "oe", "ø": "o",
                           "ß": "ss", "ł": "l", "ð": "d", "ı": "i"})
ABBREVIATIONS = {"unitedstates": ("USA", "US", "United States of America"),
                 "unitedkingdom": ("UK", "United Kingdom of Great Britain and Northern Ireland"),
                 "unitedarabemirates": ("UAE",), "democraticrepublicofthecongo": ("DRC",),
                 "centralafricanrepublic": ("CAR",), "czechia": ("Czech Republic",),
                 "southkorea": ("Republic of Korea",), "northkorea": ("DPRK",),
                 "thelordoftherings": ("LOTR",), "gameofthrones": ("GoT",),
                 "howimetyourmother": ("HIMYM",), "thebigbangtheory": ("TBBT",),
                 "parksandrecreation": ("Parks and Rec",)}


def norm(value):
    text = unicodedata.normalize("NFKD", value.lower()).translate(TRANSLATE)
    return "".join(c for c in text if c.isalnum())


def clean(text):
    return " ".join(text.replace("|", " ").replace("~", " ").split())


def title(text):
    # Preserve meaningful film titles such as "(500) Days of Summer" and "Up (film)" as aliases.
    return re.sub(r"\s+\([^()]+\)$", "", clean(text)).strip()


@dataclass(frozen=True)
class Item:
    name: str
    score: int
    aliases: tuple[str, ...] = ()


@dataclass
class Pool:
    topic: str
    prompt: str
    items: list[Item]
    cap: int | None = None


def forms(item):
    name = title(item.name)
    short_name = re.sub(r",? (?:Motor Company|Inc\.|Corporation)$", "", name)
    for candidate in (name, item.name, short_name, *item.aliases, *ABBREVIATIONS.get(norm(name), ())):
        text = clean(candidate)
        bare = re.sub(r"^(?:the|an|a)\s+", "", text, flags=re.I)
        for value in (text, bare, re.sub(r"[^\w\s]", "", bare)):
            value = clean(value)
            if 0 < len(value) <= 100 and not QID.fullmatch(value) and norm(value):
                yield value


def rank(pool):
    # A canonical spelling always wins over an alias, even from a more popular item.
    unique = {}
    for item in sorted(pool.items, key=lambda x: (-x.score, title(x.name).casefold(), x.name)):
        name = title(item.name)
        key = norm(name)
        if key and len(name) <= 100 and not QID.fullmatch(name) and item.score > 0:
            unique.setdefault(key, item)
    chosen = list(unique.items())[:pool.cap]
    if len(chosen) < 10:
        raise ValueError(f"{pool.prompt}: only {len(chosen)} usable entries. Check source or query.")
    canonicals = {key for key, _ in chosen}
    owners = {}
    options = []
    for key, item in chosen:
        aliases = {}
        for alias in forms(item):
            token = norm(alias)
            if token in canonicals:
                continue  # punctuation-only variants already match through the app's normalizer
            aliases.setdefault(token, alias)
            if owners.setdefault(token, key) != key:
                owners[token] = None
        options.append(aliases)
    return [Item(title(x.name), x.score, tuple(a for k, a in opts.items() if owners[k] == key))
            for (key, x), opts in zip(chosen, options)]


def tier_index(i, n):
    # Round the cumulative boundaries to the nearest answer. The last 18% is Legendary.
    middle = len(TIERS) - 2
    for tier in range(middle + 1):
        boundary = (8 * middle + 74 * tier) / (100 * middle)
        if i < int(n * boundary + 0.5):
            return tier
    return middle + 1


def encode(pool):
    items = rank(pool)
    rows = [[] for _ in range(SLOTS)]
    for i, item in enumerate(items):
        rows[tier_index(i, len(items))].append("~".join((item.name, *item.aliases)))
    return ["|".join(row) for row in rows], items, [len(row) for row in rows[:len(TIERS)]]


def write_atomic(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as tmp:
        temp = Path(tmp.name)
    try:
        temp.write_text(text, encoding="utf-8", newline="\n")
        temp.replace(path)
    finally:
        temp.unlink(missing_ok=True)


def cached(path, signature, build):
    """Keep compact join results so warm runs don't decompress huge input files."""
    key = json.dumps(signature, sort_keys=True)
    if path.exists():
        obj = json.loads(path.read_text(encoding="utf-8"))
        if obj["key"] == key:
            return obj["data"]
    data = build()
    write_atomic(path, json.dumps(dict(key=key, data=data)))
    return data


def stamp(path):
    stat = path.stat()
    return [stat.st_size, stat.st_mtime_ns]


_last_sparql = None


def fetch(url, path, *, sparql=False, validate_json=None):
    global _last_sparql
    if path.exists() and path.stat().st_size:
        return path
    path.parent.mkdir(parents=True, exist_ok=True)
    if os.getenv("BANK_OFFLINE") == "1":
        raise FileNotFoundError(f"Offline cache missing: {path}")
    print(f"Fetching {path.name} ...", flush=True)
    headers = {"User-Agent": AGENT}
    if sparql:
        headers["Accept"] = "application/sparql-results+json"
    for attempt in range(3):
        if sparql:
            if _last_sparql is not None:
                time.sleep(max(0, 1.5 - (time.monotonic() - _last_sparql)))
            _last_sparql = time.monotonic()
        part = path.with_suffix(path.suffix + ".part")
        try:
            with urlopen(Request(url, headers=headers), timeout=180) as src, part.open("wb") as out:
                shutil.copyfileobj(src, out, 1024 * 1024)
                if src.headers.get("Content-Length") and out.tell() != int(src.headers["Content-Length"]):
                    raise OSError("Truncated response")
            if path.suffix == ".gz":
                with gzip.open(part, "rb") as gz:
                    if not gz.read(1):
                        raise ValueError("Empty archive")
            else:
                obj = json.loads(part.read_bytes())
                if validate_json is not None:
                    validate_json(obj)
                elif not (obj["results"]["bindings"] if sparql else isinstance(obj, list) and obj):
                    raise ValueError(f"Empty or invalid response for {path.name}")
            part.replace(path)
            return path
        except (OSError, URLError, EOFError) as exc:
            if attempt == 2 or isinstance(exc, HTTPError) and exc.code not in (429, 500, 502, 503, 504):
                raise
            retry = exc.headers.get("Retry-After", "") if isinstance(exc, HTTPError) else ""
            time.sleep(int(retry) if retry.isdigit() else 3 * (2 ** attempt))
        finally:
            part.unlink(missing_ok=True)
