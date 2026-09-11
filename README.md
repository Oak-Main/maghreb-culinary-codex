# Maghreb Culinary Codex

A reference work (codex) of Maghrebi cuisine (site #44 of the TrueAPI Phase 1
plan) — not a recipe blog: correctness, edge-case coverage, and provenance are the
product. Per the plan it uses the same shape as kbbqguide: a FoodData Central batch
job plus a glossary, no parsing step. FDC attaches citable nutrient records to codex
entries so composition claims become checkable; Azure Translator (planned) enforces
one Arabic/Berber transliteration standard, which for a reference work is the product
itself. This scaffold ships the citable-data layer: the codex seed vocabulary, the
portfolio dictionary join, and the generated nutrition glossary. Entry content
build-out follows.

## APIs

FoodData Central (citable nutrient records), Azure Translator (planned, transliteration glossary).

All data is a committed build-time artifact from the TrueAPI portfolio ingest
(https://ingest.oakandmain.dev); no visitor page-load ever calls an upstream API.

## Build

```bash
node scripts/build-ingredient-nutrition.mjs   # regenerate data/ingredient-nutrition.json
DICTIONARY_PATH=<updated bundle> node scripts/build-ingredient-nutrition.mjs  # refresh
```
