# Trivia bank builder

Use Python 3.10 or newer. No packages are required. Run these commands from the repository root in PowerShell.

```powershell
py -3 scripts/bank_builder/run_all.py
```

This replaces `dist/bank.js` only after all 28 prompts validate. To preview without changing the game, append `--output "$env:TEMP/preview-bank.js"`. To rebuild from a populated cache without network access, append `--offline`. The first run streams large archives and can take a while. Preflight tests do not need those archives.

```powershell
py -3 scripts/bank_builder/test_offline.py
node --test
```

The source files, SPARQL responses, and compact join results live in the ignored `.cache` directory next to these scripts. Delete a cached source file to refresh it. Modified query patterns, IMDb filter rules, and changed source timestamps invalidate the associated derived caches. Set `BANK_USER_AGENT` to override the project user agent with your contact details.

## Ranking and grouping

- REST Countries supplies national population for both countries and capitals. If its response is unavailable or incomplete, the builder uses the Wikidata SPARQL endpoint for populations, names and capitals. This fallback uses ISO code sets for region and landlocked status. It caches the normalized rows in `.cache/wikidata-countries.json`. Remove that file to retry the primary source. Geography uses a fixed set of UN member codes to exclude dependent territories. Island membership includes countries sharing an island. Capital answers exclude country aliases. The letter clue uses the common English name.
- IMDb uses vote count, excluding adult titles. Change genre, dates, minimum votes and cap in `build_imdb.RULES`. The filtered join is cached separately from the two compressed sources.
- Wikidata uses English labels and aliases with positive QRank scores. Each category includes up to 250 normalized answers. The overall QRank file is scanned once per changed input set. Adjust the queries in `build_wikidata.RULES`.
- Ranking is relative to the resulting pool. Equal scores sort by title. Normalized duplicate names retain the highest score. Shared aliases are left out and cannot override canonical names. Some punctuation variants are already equivalent in the game's matcher.
- The first 8% are Common, the last 18% Legendary. The middle 74% is divided evenly between Uncommon, Rare and Epic, rounding boundaries to whole answers. The final Red herring field stays empty. Miss is a game outcome. Each dive contains all four topics. A changed dive receives new IDs so older saved answers cannot be applied to unrelated questions.
- The output is JavaScript assigning JSON cards to `globalThis.DIVE_BANK`. The app's daily format preserves all seven rounds in order. Each tier contains pipe-separated answers and tilde-separated aliases.

## Data sources

[REST Countries](https://restcountries.com/) · [IMDb datasets and terms](https://developer.imdb.com/non-commercial-datasets/) · [Wikidata](https://www.wikidata.org/) · [QRank](https://qrank.wmcloud.org/)

Review source terms before publishing generated data, especially IMDb's non-commercial dataset terms. Popularity measures approximate familiarity and the capped pools are not exhaustive.
