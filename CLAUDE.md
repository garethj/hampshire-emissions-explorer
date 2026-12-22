# Project instructions — Hampshire and the Solent Emissions Explorer

## Don't clutter the main page — put explanatory/derived text in the chart's (i) dialog instead

When a chart needs a sentence of context, a derived headline figure, or an explanation of what it's comparing (e.g. "this generation total is equivalent to X% of local demand"), it belongs in that chart's info modal (`INFO_CONTENT` in `assets/js/app.js`, opened via the "i" button) — not as a permanent element on the page next to the chart.

**Why:** The main page is meant to stay a small set of charts and controls. An on-page note next to every chart that needs explaining would turn it into a wall of text before long. The "i" dialog already exists specifically to hold this kind of detail on demand, without competing for space on the page itself.

**How to apply — the dialog's three parts.** Every `INFO_CONTENT` entry has the same shape, and a new one must keep it (`tests/js/app.integration.test.js` enforces it):

- `summary` — one sentence, at most 30 words, saying what this is. Everyone reads it, so it comes first and must not be a caveat.
- `readIt` — a few bullets on reading what's on screen.
- `method` — `[term, definition]` rows behind a "Method, sources & caveats" disclosure, for someone checking the figures rather than reading them. Reuse the labels `Source`, `Basis`, `Calculated here` and `Composite regions` wherever they apply, even when other wording would read better: an expert should learn one place to look for what's official DESNZ data and what this site derived, on every chart.

The disclosure starts collapsed and remembers being opened (`methodOpenPref`, `localStorage`), so a general reader gets ~70 words while an expert expands once and every dialog thereafter opens expanded. That layering is what lets detail stay without the dialog reading as a wall of text — so when a dialog needs more expert detail, add a `method` row rather than trimming the substance. Set `alwaysOpen: true` only where the reader has already explicitly asked for the method, as `general-methodology` has.

**Dynamic text.** Store the computed string in a module-level variable, updated whenever the chart rebuilds, and expose it via a function on that chart's entry. Use `axisNote` for the live fixed-scale setter sentence: it renders as the final method row, because "why is the axis this high" is the wrong opening sentence for a general reader and exactly what someone auditing the chart came for. Use `dynamicIntro` only for a finding worth leading with — currently the trend chart's reason for the fall and the generation chart's demand comparison, each rendered as a highlighted figure under the summary.

**Cross-references.** Explain each concept in exactly one dialog and link to it from the others rather than restating it: GWP weighting lives in `horizon-toggle`, parish apportionment in `general-methodology`, national grid pooling in `generation-chart`, the toe/MWh factor in `energy-unit-toggle`. Write a link as `[[key|label]]` in any `summary`, `readIt` or `method` string; `renderRichText()` turns it into an inline button opening that entry, and the breadcrumb in the modal head walks back. The click handler is delegated from `document` — don't revert it to a per-button `querySelectorAll`, which can't see buttons built when a dialog renders.

Reserve genuine on-page real estate for load-bearing UI only — chart titles, axis labels, legends — not commentary or supporting detail.

## Keep the tests current with every code change

Whenever code is added or changed, in the data pipeline (`data/process.py`, `data/process_energy.py`, `data/la_config.py`) or the app layer (`assets/js/app.js`, `index.html`), consider whether the test suite needs a new test or an existing one adapting. This isn't optional cleanup: the suite exists to catch regressions across the site's many region and control permutations, and runs as a pre-commit gate.

The suite has three tiers (see `README.md`'s "Running the tests", `data/tests/`, `tests/js/`, `tests/playwright/`):
- A change to aggregation, weighting or rescaling logic in `la_config.py`, `process.py` or `process_energy.py`: check or extend `data/tests/test_la_config.py`, `test_pipeline_fixture.py`, `test_process_energy_fixture.py`, and the invariants in `test_committed_data.py`.
- A new region, sector, gas, technology or fuel category: check that `test_committed_data.py`'s invariants and the permutation loop in `tests/js/app.integration.test.js` still cover it.
- A change to `app.js` control wiring or derived-metric logic (per-capita division, region hierarchy, GWP20 toggle, generation/demand ratio and so on): check or extend `tests/js/app.integration.test.js` (jsdom, runs pre-commit).
- A change to rendering, CSS or interaction that only a real browser would show: check or extend `tests/playwright/smoke.spec.js` (manual, not pre-commit).

Propose the specific test change rather than silently skipping it; a one-line "should I add a test for X?" is enough.

## WinACC's name

WinACC is "Winchester Action on the Climate Crisis". Not "...on Climate Change", not "...on Climate Crisis". Use the exact full name wherever WinACC is spelled out (site text, docs, LICENSE, data notes), and don't trust older text in the repo for it.

## Repo name, addresses and redirect

`README.md` is the authoritative description of the development and release addresses. Things it doesn't cover:
- The GitHub repo is `garethj/hampshire-emissions-explorer` (renamed from `mid-hampshire-emissions` on 1 Oct 2026). This local folder deliberately keeps the old name.
- The redirect repo `garethj/mid-hampshire-emissions` holds only a redirect `index.html` and an identical `404.html`; its local copy is the sibling folder `../mid-hampshire-emissions-redirect`. If the main repo is renamed again, update `REPO_URL` in `package_site.py`, the footer source link, and the redirect target in both redirect files.
- `../hampshire-emissions-explorer-national` is a git worktree of this repo on the `prototype/national` branch, with its own copy of this file.
- **The address to give users is the release site, <https://emissions.winacc.org.uk/>**, for links and `?region=` deep links alike. The older <https://garethj.github.io/hampshire-emissions-explorer-release/> still works, because GitHub redirects it there, but don't hand it out. Don't offer cann.network/emissions either: CANN links to the tool rather than hosting a copy.
- The `emissions` CNAME record lives in winacc.org.uk's DNS, which Kay Mitchell (WinACC's Head of Communications & Membership) manages. Its value must be `garethj.github.io.` with the trailing full stop: without it, WinACC's DNS panel appends `.winacc.org.uk` and the site stops resolving. Because GitHub redirects the github.io address to the custom domain, a broken record breaks the old address too.
- User feedback goes to WinACC at contactus@winacc.org.uk.
