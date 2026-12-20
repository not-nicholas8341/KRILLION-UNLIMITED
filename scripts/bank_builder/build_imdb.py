"""Filter the ratings stream first, then join eligible title IDs while scanning basics."""
import csv
import gzip
from common import CACHE, Item, Pool, cached, fetch, stamp

BASE = "https://datasets.imdbws.com/"
# Prompt, type, genre, minimum year, maximum year, minimum votes, maximum titles.
RULES = [
    ("Name a 1990s science fiction movie.", "movie", "Sci-Fi", 1990, 1999, 5000, 300),
    ("Name an animated feature film.", "movie", "Animation", 0, 9999, 5000, 350),
    ("Name a horror movie from 2000 through 2009.", "movie", "Horror", 2000, 2009, 5000, 300),
    ("Name a TV comedy series.", "tvSeries", "Comedy", 0, 9999, 5000, 400),
    ("Name a movie released in 2023 or 2024.", "movie", None, 2023, 2024, 5000, 400),
    ("Name a fantasy movie.", "movie", "Fantasy", 0, 9999, 5000, 350),
]


def rows(path):
    with gzip.open(path, "rt", encoding="utf-8", newline="") as f:
        yield from csv.DictReader(f, delimiter="\t", quoting=csv.QUOTE_NONE)


def scan(ratings, basics):
    minimum = min(rule[-2] for rule in RULES)
    votes = {}
    for row in rows(ratings):
        count = int(row["numVotes"])
        if count >= minimum:
            votes[row["tconst"]] = count
    pools = [[] for _ in RULES]
    for row in rows(basics):
        count = votes.get(row["tconst"])
        if count is None or row["isAdult"] != "0" or not row["startYear"].isdigit():
            continue
        year = int(row["startYear"])
        name, original = row["primaryTitle"], row["originalTitle"]
        if name == r"\N":
            continue
        genres = row["genres"].split(",")
        for i, (_, kind, genre, first, last, floor, _) in enumerate(RULES):
            if (count >= floor and first <= year <= last and row["titleType"] == kind
                    and (genre is None or genre in genres)):
                aliases = [] if original in (name, r"\N") else [original]
                pools[i].append([name, count, aliases])
    return pools


def build():
    ratings, basics = [fetch(BASE + name, CACHE / name)
                       for name in ("title.ratings.tsv.gz", "title.basics.tsv.gz")]
    groups = cached(CACHE / "imdb-filtered.json", [1, RULES, stamp(ratings), stamp(basics)],
                    lambda: scan(ratings, basics))
    return [Pool("Movies & TV", rule[0], [Item(n, v, tuple(a)) for n, v, a in group], rule[-1])
            for rule, group in zip(RULES, groups)]
