"""Cache WDQS results and join all categories in one pass over QRank."""
import csv
import gzip
import json
from urllib.parse import urlencode

from common import CACHE, QID, Item, Pool, cached, fetch, stamp, write_atomic

ENDPOINT = "https://query.wikidata.org/sparql"
QRANK = "https://qrank.toolforge.org/download/qrank.csv.gz"
SCI, GEN = "Science", "General knowledge"

# Use selective statements rather than asking WDQS to rank or sample entities.
# Class paths allow instruments and breeds modeled as subclasses instead of instances.
RULES = [
    ("elements", SCI, "a chemical element", "?item wdt:P31 wd:Q11344 ; wdt:P1086 ?z . FILTER(?z > 0 && ?z <= 118)"),
    ("languages", SCI, "a programming language", "?item wdt:P31/wdt:P279* wd:Q9143 ."),
    ("moons", SCI, "a natural satellite of a planet in our solar system",
     "VALUES ?planet { wd:Q2 wd:Q111 wd:Q319 wd:Q193 wd:Q324 wd:Q332 } "
     "?item wdt:P397 ?planet ; wdt:P31/wdt:P279* wd:Q109645860 ."),
    ("constellations", SCI, "a constellation", "?item wdt:P31 wd:Q8928 ."),
    ("minerals", SCI, "a mineral", "?item wdt:P31 wd:Q12089225 ."),
    ("astronauts", SCI, "an astronaut", "?item wdt:P106 wd:Q11631 ; wdt:P31 wd:Q5 ."),
    ("physics", SCI, "a Nobel Prize winner in physics", "?item wdt:P166 wd:Q38104 ."),
    ("volcanoes-all", SCI, "a volcano", "?item wdt:P31/wdt:P279* wd:Q8072 ."),
    ("dogs", GEN, "a dog breed", "?item wdt:P31 wd:Q39367 ."),
    ("instruments", GEN, "a musical instrument", "?item wdt:P279+ wd:Q34379 ."),
    ("cars", GEN, "a car manufacturer or brand",
     "{ VALUES ?kind { wd:Q786820 wd:Q10429667 } ?item wdt:P31 ?kind . } "
     "UNION { ?vehicle wdt:P31 wd:Q3231690 ; wdt:P176 ?item . }"),
    ("plays", GEN, "a play by William Shakespeare",
     "?item wdt:P50 wd:Q692 ; wdt:P31 wd:Q116476516 ."),
    ("literature", GEN, "a Nobel Prize winner in literature", "?item wdt:P166 wd:Q37922 ."),
    ("paintings", GEN, "a painting by Vincent van Gogh", "?item wdt:P170 wd:Q5582 ; wdt:P31 wd:Q3305213 ."),
    ("currencies", GEN, "a current or historical currency", "?item wdt:P31 wd:Q8142 ."),
    ("sports", GEN, "a sport", "VALUES ?kind { wd:Q349 wd:Q31629 wd:Q212434 } ?item wdt:P31 ?kind ."),
]


def query(pattern):
    return """
SELECT DISTINCT ?qid ?label ?alt WHERE {
  """ + pattern.replace("?item", "?qid") + """
  ?qid rdfs:label ?label .
  FILTER(LANG(?label) = "en")
  OPTIONAL { ?qid skos:altLabel ?alt . FILTER(LANG(?alt) = "en") }
}
"""


def entities(slug, pattern):
    path = CACHE / "sparql" / (slug + ".json")
    text = query(pattern)
    spec = path.with_suffix(".rq")
    if spec.exists() and spec.read_text(encoding="utf-8") != text:
        path.unlink(missing_ok=True)
    url = ENDPOINT + "?" + urlencode({"query": text, "format": "json"})
    data = json.loads(fetch(url, path, sparql=True).read_bytes())
    if not spec.exists() or spec.read_text(encoding="utf-8") != text:
        write_atomic(spec, text)
    group = {}
    for row in data["results"]["bindings"]:
        key = row["qid"]["value"].rsplit("/", 1)[-1]
        name = row["label"]["value"].strip()
        if QID.fullmatch(key) and name and not QID.fullmatch(name):
            aliases = row.get("aliases", {}).get("value", "").split("|")
            # Aggregate locally to avoid WDQS timing out on GROUP_CONCAT.
            group.setdefault(key, (name, set()))[1].update(filter(None, aliases))
            if "alt" in row:
                group[key][1].add(row["alt"]["value"])
    return {k: (n, tuple(sorted(a))) for k, (n, a) in group.items()}


def scores(path, wanted):
    result = {}
    with gzip.open(path, "rt", encoding="utf-8-sig", newline="") as f:
        reader = csv.reader(f)
        header = next(reader)
        if header[:2] != ["Entity", "QRank"]:
            raise ValueError(f"Unexpected QRank columns: {header}")
        for row in reader:
            if row and row[0] in wanted:
                result[row[0]] = int(row[1])
    return result


def build():
    groups = [entities(slug, pattern) for slug, _, _, pattern in RULES]
    wanted = set().union(*(g.keys() for g in groups))
    path = fetch(QRANK, CACHE / "qrank.csv.gz")
    ranks = cached(CACHE / "qrank-filtered.json", [stamp(path), sorted(wanted)],
                   lambda: scores(path, wanted))
    return [Pool(topic, f"Name {phrase}.",
                 [Item(name, ranks[qid], aliases) for qid, (name, aliases) in group.items()
                  if ranks.get(qid, 0) > 0], 250)
            for (_, topic, phrase, _), group in zip(RULES, groups)]
