"""Run with Python 3.10+ from any working directory. No packages required."""
import argparse
import json
import os
import sys
from datetime import date
from hashlib import sha256
from pathlib import Path

import build_geography
import build_imdb
import build_wikidata
from common import BANK, TIERS, SLOTS, encode, norm, write_atomic


def balanced(geo, imdb, wiki):
    science = [p for p in wiki if p.topic == build_wikidata.SCI]
    general = [p for p in wiki if p.topic == build_wikidata.GEN]
    if tuple(map(len, (geo, imdb, science, general))) != (6, 6, 8, 8):
        raise ValueError("Expected 6 geography, 6 IMDb, 8 science and 8 general prompts")
    # Alternate the seventh slot and rotate the opening topic.
    for i in range(4):
        dive = [geo[i], science[i], imdb[i], general[i],
                geo[4+i//2] if i % 2 == 0 else imdb[4+i//2], science[i+4], general[i+4]]
        yield dive[i:] + dive[:i]


def validate(cards):
    if len(cards) != 28 or len({c["prompt"] for c in cards}) != len(cards):
        raise ValueError("Missing or repeated prompts")
    if len({c["id"] for c in cards}) != len(cards):
        raise ValueError("Duplicate question IDs")
    for i, c in enumerate(cards):
        if c["daily"] != cards[i//7*7]["daily"] or len(c["tiers"]) != SLOTS:
            raise ValueError("Invalid group or tier layout")
        seen = set()
        for tier, row in enumerate(c["tiers"]):
            if bool(row) != (tier < len(TIERS)):
                raise ValueError(f"Wrong tier occupancy: {c['prompt']} at {tier}")
            for entry in row.split("|") if row else []:
                for value in entry.split("~"):
                    key = norm(value)
                    if not key or key in seen or len(value) > 100:
                        raise ValueError(f"Ambiguous or invalid answer: {value} in {c['prompt']}")
                    seen.add(key)


def generate(groups):
    cards, report = [], []
    for group in groups:
        batch = []
        for pool in group:
            tiers, items, counts = encode(pool)
            batch.append(dict(topic=pool.topic, prompt=pool.prompt, tiers=tiers))
            report.append([pool.prompt, str(len(items)), *map(str, counts),
                           ", ".join(x.name for x in items[:3]),
                           ", ".join(x.name for x in items[:-4:-1])])
        # Content-based numeric IDs keep old browser saves from resolving to different prompts.
        digest = sha256(json.dumps(batch, sort_keys=True).encode()).digest()
        daily = int.from_bytes(digest[:6], "big") + 1000000
        for i, prompt in enumerate(batch, 1):
            cards.append(dict(id=f"daily-{daily}-{i}", daily=daily,
                              date=date.today().isoformat(), **prompt))
    validate(cards)
    return cards, report


def summary(rows):
    headings = ["Prompt", "Total", *TIERS, "Most common (3)", "Rarest (3)"]
    widths = [max(map(len, col)) for col in zip(headings, *rows)]
    for row in [headings, ["-"*w for w in widths], *rows]:
        print(" | ".join(s.ljust(w) for s, w in zip(row, widths)).rstrip())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=BANK)
    parser.add_argument("--offline", action="store_true", help="require cached files, never access the network")
    args = parser.parse_args()
    if args.offline:
        os.environ["BANK_OFFLINE"] = "1"
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(errors="replace")
    groups = balanced(build_geography.build(), build_imdb.build(), build_wikidata.build())
    cards, report = generate(groups)
    content = "'use strict'\nglobalThis.DIVE_BANK = [\n" + ",\n".join(
        "  " + json.dumps(card, ensure_ascii=False) for card in cards) + "\n]\n"
    write_atomic(args.output.resolve(), content)
    summary(report)
    print(f"\n{len(cards)//7} dives, {len(cards)} prompts, {sum(int(r[1]) for r in report)} answers → {args.output}")


if __name__ == "__main__":
    main()
