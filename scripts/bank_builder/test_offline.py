"""Synthetic input only. Exercises both first and warm builds without network access."""
import contextlib
import gzip
import io
import json
import os
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import build_geography as geo
import build_imdb as imdb
import build_wikidata as wd
import common
import run_all


def fixtures(cache):
    countries = []
    for i, iso in enumerate(sorted(geo.MEMBERS)):
        countries.append(dict(cca2=iso, cca3=iso+"Z", name={"common": f"Atlas {i}",
            "official": f"The Republic of Atlas {i}"}, population=500-i,
            region="Europe" if i%2 else "Africa", landlocked=i%3==0,
            altSpellings=[f"Alternate {i}"], capital=[f"City {i}"]))
    (cache/"restcountries.json").write_text(json.dumps(countries))
    with gzip.open(cache/"title.basics.tsv.gz", "wt", encoding="utf-8") as b, \
            gzip.open(cache/"title.ratings.tsv.gz", "wt", encoding="utf-8") as r:
        b.write("tconst\ttitleType\tprimaryTitle\toriginalTitle\tisAdult\tstartYear\tgenres\n")
        r.write("tconst\tnumVotes\n")
        for g, (_, kind, genre, year, _, _, _) in enumerate(imdb.RULES):
            for i in range(41):
                key = f"tt{g}-{i}"
                b.write(f"{key}\t{kind}\tThe Story {g} {i}\tOriginal {g} {i}\t0\t{year or 2018}\t{genre or 'Drama'}\n")
                r.write(f"{key}\t{4999 if i==40 else 9000+i}\n")
    (cache/"sparql").mkdir()
    bindings = [{"qid":{"value":f"Q{i}"}, "label":{"value":f"Object {i}" if i else "Q300"},
                 "aliases":{"value":f"Alias {i}|The Alternative {i}"}} for i in range(42)]
    bindings[1]["label"]["value"] = "Mercury (element)"
    bindings[1]["aliases"]["value"] = "Quicksilver|Mercure"
    for slug, *_ in wd.RULES:
        (cache/"sparql"/(slug+".json")).write_text(json.dumps({"results":{"bindings":bindings}}))
    with gzip.open(cache/"qrank.csv.gz", "wt") as f:
        f.write("Entity,QRank\nQ99999,100000\n")
        for i in range(41):
            f.write(f"Q{i},{10000-i}\n")


class Tests(unittest.TestCase):
    def test_ranking(self):
        pool = common.Pool("Test", "Test", [
            common.Item("The Açaí (fruit)", 100, ("Ambiguous", "Berry", "Fresh")),
            common.Item("the acai", 3), common.Item("Berry", 99, ("Ambiguous",)),
            *[common.Item("Item "+str(i), 98-i) for i in range(98)]])
        rows, items, counts = common.encode(pool)
        self.assertEqual(counts, [8,25,24,25,18])
        self.assertEqual(items[0].name, "The Açaí")
        self.assertIn("Fresh", items[0].aliases)
        self.assertNotIn("Berry", items[0].aliases)
        self.assertNotIn("Ambiguous", "".join(rows))
        self.assertEqual(rows[-1], "")


    def test_country_response_and_fallback(self):
        class Response(io.BytesIO):
            headers = {}

        with tempfile.TemporaryDirectory() as d, patch.dict(os.environ, {"BANK_OFFLINE": "0"}):
            cache = Path(d)
            fixtures(cache)
            primary = cache / "restcountries.json"
            countries = json.loads(primary.read_bytes())
            primary.unlink()
            bindings = []
            for c in countries:
                record = dict(iso=c["cca2"], code=c["cca3"], pop=str(c["population"]),
                              name=c["name"]["common"], city=c["capital"][0], alt="Local name")
                bindings.append({k: {"value": v} for k, v in record.items()})
            error = Response(b'{"message":"Endpoint unavailable"}')
            secondary = Response(json.dumps({"results":{"bindings":bindings}}).encode())
            with patch.object(geo, "CACHE", cache), patch.object(common, "urlopen",
                    side_effect=[error, secondary]) as mock:
                first = geo.load_countries()
                self.assertEqual(len(first), 193)
                self.assertEqual(geo.load_countries(), first)
                self.assertFalse(primary.exists())
                self.assertEqual(mock.call_count, 2)
                self.assertEqual(first[0]["altSpellings"], ["Local name"])
                self.assertTrue(all(len(p.items) >= 10 for p in geo.build()))
            self.assertEqual(geo.country_rows({"data": countries}), countries)
            with self.assertRaises(ValueError):
                geo.country_rows(countries[:-1])

    def test_pipeline(self):
        with tempfile.TemporaryDirectory() as d, contextlib.ExitStack() as stack:
            cache = Path(d)
            fixtures(cache)
            out = Path(os.environ.get("BANK_FIXTURE_OUT", cache/"demo.js"))
            for module in (geo, imdb, wd):
                stack.enter_context(patch.object(module, "CACHE", cache))
            stack.enter_context(patch.object(common, "urlopen", side_effect=AssertionError("Network")))
            stack.enter_context(patch.dict(os.environ, {}))
            stack.enter_context(patch.object(sys, "argv", ["run_all.py", "--offline", "--output", str(out)]))
            stack.enter_context(contextlib.redirect_stdout(io.StringIO()))
            run_all.main()
            original = out.read_bytes()
            cards = json.loads(original.split(b" = ", 1)[1])
            self.assertEqual(len(cards), 28)
            for i in range(0,28,7):
                self.assertEqual(len({q["topic"] for q in cards[i:i+7]}), 4)
            for c in cards:
                if c["topic"] != "Geography":
                    self.assertEqual(sum(len(s.split("|")) for s in c["tiers"] if s),40)
            self.assertIn(b"Quicksilver", original)
            self.assertNotIn(b"Object 41", original)
            with patch.object(wd, "scores", side_effect=AssertionError("Repeated QRank scan")), \
                    patch.object(imdb, "scan", side_effect=AssertionError("Repeated IMDb scan")):
                run_all.main()
                self.assertEqual(original, out.read_bytes())
            (cache/"restcountries.json").write_text("[]")
            with self.assertRaises(RuntimeError):
                run_all.main()
            self.assertEqual(original, out.read_bytes())


if __name__ == "__main__":
    unittest.main()
