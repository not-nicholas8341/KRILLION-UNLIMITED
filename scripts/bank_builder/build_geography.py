"""Rank countries and their capitals by national population."""
import json
from urllib.parse import urlencode
from common import CACHE, Item, Pool, fetch, write_atomic

URL = ("https://restcountries.com/v3.1/all?fields=name,cca2,cca3,altSpellings,"
       "region,capital,population,landlocked")

# The requested fields do not distinguish dependencies. Restrict to UN members.
MEMBERS = frozenset("""
AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI
CV KH CM CA CF TD CL CN CO KM CG CR CI HR CU CY CZ KP CD DK DJ DM DO EC EG SV GQ ER EE
SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HU IS IN ID IR IQ IE IL IT JM JP
JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN
ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PA PG PY PE PH PL PT QA KR RO RU RW
KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA SS ES LK SD SR SE CH SY TJ TH TL TG
TO TT TN TR TM TV UG UA AE GB TZ US UY UZ VU VE VN YE ZM ZW
""".split())
# Shared islands (Ireland, Hispaniola, etc.) have land borders too.
ISLANDS = frozenset("""
AG BS BH BB BN CV KM CU CY DM DO FJ GD HT IS ID IE JM JP KI MG MV MT MH MU FM NR NZ PW
PG PH KN LC VC WS ST SC SG SB LK TL TO TT TV GB VU
""".split())



# ISO sets keep these definitions stable for transcontinental countries when
# the REST Countries endpoint is unavailable and Wikidata supplies population.
EUROPE = set("AL AD AT BY BE BA BG HR CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT MD MC ME NL MK NO PL PT RO RU SM RS SK SI ES SE CH UA GB".split())
AFRICA = set("DZ AO BJ BW BF BI CV CM CF TD KM CG CD CI DJ EG GQ ER SZ ET GA GM GH GN GW KE LS LR LY MG MW ML MR MU MA MZ NA NE NG RW ST SN SC SL SO ZA SS SD TZ TG TN UG ZM ZW".split())
LANDLOCKED = set("AF AD AM AT AZ BY BT BO BW BF BI CF TD CZ SZ ET HU KZ KG LA LS LI LU MW ML MD MN NP NE MK PY RW SM RS SK SS CH TJ TM UG UZ ZM ZW".split())


def country_rows(payload):
    if isinstance(payload, dict):
        for field in ("data", "results", "countries"):
            if field in payload:
                return country_rows(payload[field])
        detail = payload.get("message") or payload.get("error") or list(payload)[:6]
        raise ValueError(f"REST Countries returned {str(detail)[:240]}")
    if not isinstance(payload, list) or not payload:
        raise ValueError("REST Countries returned no countries")
    found = {}
    for row in payload:
        if not isinstance(row, dict) or row.get("cca2") not in MEMBERS:
            continue
        iso = row["cca2"]
        if not (isinstance(row.get("name"), dict) and row["name"].get("common")
                and row.get("cca3") and row.get("region")
                and isinstance(row.get("landlocked"), bool)
                and isinstance(row.get("population"), (int, float)) and row["population"] > 0):
            raise ValueError(f"Incomplete country record for {iso}")
        found[iso] = row
    missing = MEMBERS - found.keys()
    if missing:
        raise ValueError(f"Missing {len(missing)} member countries, including {sorted(missing)[:3]}")
    if sum(bool(c.get("capital")) for c in found.values()) < 180:
        raise ValueError("Incomplete capital list")
    return list(found.values())


def wikidata_countries():
    # Restrict the join to current states with ISO codes. Aggregate aliases
    # in Python to keep all capitals when a country has more than one.
    from build_wikidata import ENDPOINT
    path = CACHE / "sparql" / "country-populations.json"
    query = """
    SELECT ?iso ?code ?name ?pop ?city ?alt WHERE {
      VALUES ?iso { """ + " ".join(json.dumps(c) for c in sorted(MEMBERS)) + """ }
      ?state wdt:P297 ?iso ; wdt:P298 ?code ; wdt:P1082 ?pop ; rdfs:label ?name .
      FILTER(LANG(?name)="en")
      FILTER NOT EXISTS { ?state wdt:P576 ?end }
      OPTIONAL { ?state wdt:P36 ?capital . ?capital rdfs:label ?city . FILTER(LANG(?city)="en") }
      OPTIONAL { ?state skos:altLabel ?alt . FILTER(LANG(?alt)="en") }
    }"""
    url = ENDPOINT + "?" + urlencode({"query": query, "format": "json"})
    rows = json.loads(fetch(url, path, sparql=True).read_bytes())["results"]["bindings"]
    found = {}
    for binding in rows:
        data = {k: v["value"] for k, v in binding.items()}
        iso, name = data["iso"], data["name"]
        c = found.setdefault(iso, dict(
            cca2=iso, cca3=data["code"], population=0, name={"common": name, "official": name},
            landlocked=iso in LANDLOCKED, capital=[], altSpellings=[],
            region="Africa" if iso in AFRICA else "Europe" if iso in EUROPE else "Other"))
        c["population"] = max(int(data["pop"]), c["population"])
        for field, key in (("capital", "city"), ("altSpellings", "alt")):
            if data.get(key) and data[key] not in c[field]:
                c[field].append(data[key])
    return country_rows(list(found.values()))


def load_countries():
    primary = CACHE / "restcountries.json"
    backup = CACHE / "wikidata-countries.json"
    errors = []
    for path in (primary, backup):
        if path.is_file():
            try:
                return country_rows(json.loads(path.read_bytes()))
            except ValueError as exc:
                errors.append(f"{path.name}: {exc}")
    if not primary.exists():
        try:
            return country_rows(json.loads(fetch(URL, primary, validate_json=country_rows).read_bytes()))
        except (OSError, ValueError) as exc:
            errors.append(str(exc) if str(exc).startswith("REST Countries") else f"REST Countries: {exc}")
    print("; ".join(errors), flush=True)
    print("Using Wikidata country populations and capitals instead.", flush=True)
    try:
        countries = wikidata_countries()
    except (OSError, ValueError, KeyError) as exc:
        raise RuntimeError(f"Geography failed. {'; '.join(errors)}. Wikidata: {exc}") from exc
    write_atomic(backup, json.dumps(countries))
    return countries


def build():
    countries = load_countries()
    pools = [Pool("Geography", "Name " + text + ".", []) for text in (
        "a country in Europe", "a landlocked country",
        "a country with exactly two A’s in its common English name",
        "a country in Africa", "a national capital city", "an island nation")]
    for c in countries:
        if c["cca2"] not in MEMBERS:
            continue
        name = c["name"]["common"]
        pop = int(c["population"])
        aliases = (c["name"].get("official") or name, c["cca2"], c["cca3"], *(c.get("altSpellings") or []))
        conditions = (c["region"] == "Europe", c["landlocked"], name.lower().count("a") == 2,
                      c["region"] == "Africa", False, c["cca2"] in ISLANDS)
        for pool, ok in zip(pools, conditions):
            if ok:
                pool.items.append(Item(name, pop, aliases))
        for capital in c.get("capital") or []:
            pools[4].items.append(Item(capital, pop))
    return pools
