# Nerviq Reference Benchmark Corpus

Public reference corpus for repeatable Nerviq before/after evidence across representative repository archetypes.

## Archetypes

- `node-api-service`
- `python-ml-service`
- `go-payments-service`
- `flutter-mobile-app`
- `platform-monorepo`

Each archetype contains:

- `before/` — the intentionally under-governed starting repo
- `after/` — the same repo after Nerviq setup + critical fixes
- `reports/` — generated audit and harmony artifacts

## Current results

| Archetype | Stack | Before | After | Delta |
|---|---|---:|---:|---:|
| `node-api-service` | Node.js backend | 13/100 | 49/100 | +36 |
| `python-ml-service` | Python / ML service | 13/100 | 49/100 | +36 |
| `go-payments-service` | Go payments service | 12/100 | 44/100 | +32 |
| `flutter-mobile-app` | Flutter mobile app | 12/100 | 45/100 | +33 |
| `platform-monorepo` | Multi-package platform repo | 13/100 | 49/100 | +36 |

Average lift across the corpus: `+34.6` points.

## Rebuild

```powershell
pwsh ./scripts/rebuild.ps1 -CliPath C:\Users\naorp\nerviq\bin\cli.js
```

If you do not have the local repo checkout, replace `-CliPath` with an installed package invocation inside the script.

The rebuild script regenerates:

- `reports/audit-before.json`
- `reports/audit-after.json`
- `reports/harmony-before.json`
- `reports/harmony-after.json`
- `reports/benchmark.md`

and re-creates each `after/` directory from the corresponding `before/` baseline.

## Why this exists

- give Nerviq one public benchmark corpus instead of a single tiny proof repo
- show multiple stacks and repo shapes under the same repeatable workflow
- keep the evidence inspectable by outsiders
