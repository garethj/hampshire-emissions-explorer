(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  let DATA = null;
  let ENERGY_DATA = null;
  let currentRegion = "winchester";
  // Whether the reader, or the link they followed, picked the region, rather than it being the
  // default. A chosen region is always named in the URL, Winchester included.
  let regionChosen = false;
  let currentMetric = "per_capita"; // "total" | "per_capita"
  let currentView = "latest"; // "latest" | "historical"
  let currentSectorView = "sector"; // the sector chart's breakdown: "sector" | "fuel"
  let currentDetail = false; // show sector chart as sub-sectors (latest view only)
  let currentConsumptionDetail = false; // show consumption chart as all fuel types instead of simple groups
  let currentConsumptionView = "fuel"; // "fuel" (by fuel type) | "sector" (by Domestic/Transport/Industrial)
  let currentHorizon = "gwp100"; // "gwp100" (official DESNZ) | "gwp20"
  // Whether the reader has ticked the trend chart's "estimated consumption footprint" box. Kept
  // separate from whether the line actually shows (footprintActive()), so switching to a view or
  // horizon where it's unavailable and back again restores their choice rather than clearing it.
  let footprintPref = false;
  // Whether the charts show % change instead of amounts: since the first year in the historical view,
  // since the year before in the latest-year view. Two exceptions: see buildGenerationChart() and
  // buildConsumptionChart().
  let showChange = false;
  // "kwh" (GWh / kWh per person) | "toe" (ktoe / toe per person) — shared display unit for the
  // generation and consumption charts, which otherwise show each dataset's own native unit (see
  // KTOE_TO_MWH below).
  let currentEnergyUnit = "kwh";
  // "auto" (default) or "fixed" — governs every chart's axis scale. "auto" sizes each chart to what
  // it's showing. "fixed" shares one axis max across the regions being compared (see the "Auto vs
  // fixed scale" dialog), so switching region doesn't rescale the chart and hide a real difference
  // in volume — e.g. Gosport's solar generation per person is about a twelfth of Winchester's.
  // Auto is the default because fixed flattens a small area's trend lines until they can't be
  // read, and a first-time visitor can't tell why. Fixed is there for comparing areas in turn.
  // See generationTierMax/consumptionTierMax below.
  let currentScaleMode = "auto";
  // "context" (self + ancestors up to Hampshire and the Solent, the default) or "constituents"
  // (see constituentKeys() below) — drives the top trend chart's region set. Reset to "context" on
  // every region change, since carrying "constituents" across a region switch would land on a
  // sibling set unrelated to the click that triggered it. This is the reader's choice; read
  // activeCompareMode() for what applies right now.
  let compareMode = "context";
  let tooltipEl = null;

  // Headline "Total renewable generation, 2024: X GWh - equivalent to Y% of demand" sentence,
  // recomputed on every buildGenerationChart() call and surfaced inside the generation chart's
  // info modal (dynamicIntro below) rather than as a permanent on-page note, so region/year/
  // metric changes don't need a second render path just to keep this one sentence in sync.
  let generationNoteText = "";
  let generationHiddenText = "";

  // "Why did emissions fall?" for the selected region: the trend dialog's dynamicIntro, and the
  // electricity-use comparison in its method rows. Recomputed on every buildTrendChart() call.
  let trendFallNoteText = "";
  let trendElectricityUseText = "";

  // "Which control combination currently sets this chart's fixed-scale ceiling" sentences —
  // recomputed on every build*Chart() call for the chart in question and surfaced inside that
  // chart's info modal (dynamicIntro below), the same pattern as generationNoteText above. Useful
  // because the answer is rarely the obviously-selected region/year: for the sector, gas and trend
  // charts it can come from the *other* GWP horizon entirely (see sectorTierMax/gasTierMax/
  // trendGlobalMax's own comments), and for per-person figures it can come from a region outside
  // the selected one's own tier (see tierScopeKey).
  let sectorScaleNoteText = "";
  let gasScaleNoteText = "";
  let generationScaleNoteText = "";
  let consumptionScaleNoteText = "";
  let trendScaleNoteText = "";

  // Every region this site can show — built from DATA.meta.region_index (see region_index in
  // process.py) once data loads, rather than hardcoded here, since there are 20 of them across
  // four tiers (current districts / current unitaries / Hampshire, the county / proposed
  // unitaries) plus Hampshire and the Solent itself. Populated by initRegions() in init(). `group`
  // and `parent` drive the dropdown grouping and the context-chart hierarchy helpers just below.
  let REGIONS = [];
  let REGION_LABEL = {};
  let REGION_BY_KEY = {};

  function initRegions() {
    REGIONS = DATA.meta.region_index.map(r => ({
      key: r.key,
      label: r.name,
      group: r.group,
      parent: r.parent
    }));
    REGION_LABEL = Object.fromEntries(REGIONS.map(r => [r.key, r.label]));
    REGION_BY_KEY = Object.fromEntries(REGIONS.map(r => [r.key, r]));
  }

  // ---------------- region hierarchy ----------------
  // Two distinct rollups exist for a region and shouldn't be conflated: how its own *figures*
  // are built (which LAs, at what population-weighted share — baked into the data files already,
  // nothing to do with this section) versus which single region it rolls up to in the *UI*
  // hierarchy used here — the dropdown's grouping and the context chart's ancestor chain. E.g.
  // East Hampshire's hierarchy parent is Mid-Hampshire, even though a small population slice of
  // it is also baked into South East Hampshire's own figures.

  function regionParent(key) {
    const r = REGION_BY_KEY[key];
    return r ? r.parent : null;
  }

  // Self, then parent, then grandparent, ... up to and including Hampshire and the Solent.
  function regionAncestors(key) {
    const chain = [];
    let k = key;
    while (k) {
      chain.push(k);
      k = regionParent(k);
    }
    return chain;
  }

  // Excludes "county" (Hampshire) even though its `parent` is hampshire-solent: unlike the
  // proposed unitaries + Isle of Wight, which are a clean, non-overlapping partition of Hampshire
  // and the Solent, Hampshire's total overlaps ~80% with North/Mid/South-East/South-West Hampshire
  // (it's the same 11 districts split a different way). Listing it as a sixth "sibling" there would
  // both mislead (it isn't a distinct partition member) and, being far larger than any one proposed
  // unitary, compress their bars in the very comparison that matters most for LGR. It still climbs
  // the ancestor chain via regionParent/regionAncestors for its own "compare in context" view
  // (Hampshire vs. Hampshire and the Solent) — only this constituents-listing direction is blocked.
  function regionChildren(key) {
    return REGIONS.filter(r => r.parent === key && r.group !== "county").map(r => r.key);
  }

  // The nearest region (self or an ancestor) that has constituents to show — used by the
  // "compare councils" mode. A region with its own children (e.g. a proposed unitary)
  // is its own hub; a leaf (a current district, or a current unitary like Portsmouth) defers to
  // its parent, so picking a leaf and toggling "constituents" shows its siblings, not itself.
  function nearestHub(key) {
    return regionChildren(key).length > 0 ? key : regionParent(key);
  }

  // All regions sharing a region's tier ("group": historic-district / current-unitary /
  // proposed-unitary / aggregate) — the "fixed scale" comparison set for generationTierMax and
  // consumptionTierMax below. Hampshire and the Solent is the only "aggregate" region, so its own
  // tier is just itself (fixed scale there is a no-op, same as auto).
  function regionsInTier(key) {
    const r = REGION_BY_KEY[key];
    if (!r) return [key];
    return REGIONS.filter(x => x.group === r.group).map(x => x.key);
  }

  // Tier grouping exists only because *totals* scale with a region's population/area — a district's
  // total is naturally smaller than a unitary's, so fixed scale keeps them apart to avoid squashing
  // the smaller one. Per-person figures already divide that difference out, so there's no reason a
  // district's per-person value and a unitary's shouldn't share one axis — these two helpers widen
  // the comparison set to every region on a per-person metric, and stay tier-scoped for totals.
  function tierScopeKey(regionKey, metric) {
    if (metric === "per_capita") return "all";
    return REGION_BY_KEY[regionKey] ? REGION_BY_KEY[regionKey].group : regionKey;
  }
  function tierScopeRegions(regionKey, metric) {
    return metric === "per_capita" ? REGIONS.map(r => r.key) : regionsInTier(regionKey);
  }

  // Tracks which single (region, year, category[, horizon]) combination sets a running max/min as
  // a tier-max scan walks its comparison set — used to surface *which* control combination is
  // currently responsible for a fixed-scale ceiling/floor in each chart's info dialog (see e.g.
  // "sector-chart"'s dynamicIntro below), since it's rarely the obviously-selected region/year and
  // can come from the *other* GWP horizon entirely (see the sector-chart info dialog).
  function newExtentTracker() {
    return { max: 0, maxSetter: null, min: 0, minSetter: null };
  }
  function trackMax(t, value, setter) {
    if (value > t.max) { t.max = value; t.maxSetter = setter; }
  }
  function trackMin(t, value, setter) {
    if (value < t.min) { t.min = value; t.minSetter = setter; }
  }

  // Renders a tracked setter as a short clause for an info-dialog sentence, e.g. "New Forest's
  // Industry sector in 2007 (12.9 t CO2e/person, 20-year GWP)". `formatValue` turns the raw number
  // into its displayed units; horizon is omitted from a setter that doesn't track one (generation/
  // consumption figures aren't GWP-weighted, so they never differ by horizon).
  function describeSetter(setter, formatValue) {
    if (!setter) return null;
    const horizonClause = setter.horizon === "gwp20" ? ", 20-year GWP" : "";
    const categoryClause = setter.category ? "'s " + sectorLabel(setter.category) + " in " + setter.year : "'s " + setter.year + " figure";
    return REGION_LABEL[setter.region] + categoryClause +
      " (" + formatValue(setter.value) + horizonClause + ")";
  }

  // Display heading + explicit order for the region select's <optgroup>s. "aggregate"
  // (Hampshire and the Solent) isn't listed — it renders as a loose top-level option, not inside
  // a group, since it's the one region that isn't a constituent of anything else on this site.
  const REGION_GROUP_LABEL = {
    "historic-district": "Current districts",
    "current-unitary": "Current unitaries",
    "county": "Hampshire (county)",
    "proposed-unitary": "Proposed unitaries (provisional)"
  };
  // "county" (Hampshire) sits directly after "current-unitary" so it reads as grouped with
  // Portsmouth/Southampton/Isle of Wight in the list, even though it's a separate fixed-scale tier
  // (see REGION_DEFS in la_config.py) and excluded from their comparison set (see
  // regionChildren above) — this ordering is purely cosmetic, decoupled from both of those.
  const REGION_GROUP_ORDER = ["historic-district", "current-unitary", "county", "proposed-unitary"];

  // Builds the #region-select's <option>/<optgroup> markup from REGIONS — nothing hardcoded in
  // index.html, so the dropdown always matches whatever region_index the data actually contains.
  function populateRegionSelect() {
    const select = document.getElementById("region-select");
    clearNode(select);
    REGIONS.filter(r => r.group === "aggregate").forEach(r => {
      const opt = document.createElement("option");
      opt.value = r.key; opt.textContent = r.label;
      select.appendChild(opt);
    });
    REGION_GROUP_ORDER.forEach(group => {
      const members = REGIONS.filter(r => r.group === group);
      if (!members.length) return;
      const og = document.createElement("optgroup");
      og.label = REGION_GROUP_LABEL[group];
      // Current districts are alphabetised (11 of them — easier to scan); the unitary groups
      // keep REGIONS' own order, which already reads sensibly (Isle of Wight, then the two
      // absorbed cities; North, Mid, South East, South West geographically).
      const ordered = group === "historic-district" ? [...members].sort((a, b) => a.label.localeCompare(b.label)) : members;
      ordered.forEach(r => {
        const opt = document.createElement("option");
        opt.value = r.key; opt.textContent = r.label;
        og.appendChild(opt);
      });
      select.appendChild(og);
    });
  }

  // This order is not alphabetical — it's chosen so that consecutive sectors always land on a
  // CVD-safe adjacent pair of colours in the historical (line) chart, which renders sectors in
  // this exact fixed sequence. See the CVD note in CATEGORY_COLOR_SLOT below; don't reorder this
  // casually without re-running the palette validator against the new adjacency.
  // Plainer than DESNZ's own name, which the sector chart's dialog gives.
  const SECTOR_LABEL = { "LULUCF": "Land use & forestry" };
  const sectorLabel = s => SECTOR_LABEL[s] || s;
  const SECTOR_ORDER = ["Transport", "Domestic", "LULUCF", "Waste", "Commercial", "Agriculture", "Public Sector", "Industry"];

  // The sector chart's other breakdown: the same total by what was burned (see fuel_of in process.py).
  // Ordered for the line chart's adjacent colours too, with Large industrial sites last because most
  // areas have none and the chart leaves it out.
  const EMISSIONS_FUEL_ORDER = ["Electricity", "Gas", "Transport fuel", "Livestock, waste & land", "Other fuels", "Large industrial sites"];
  const sectorCategories = () => currentSectorView === "fuel" ? EMISSIONS_FUEL_ORDER : SECTOR_ORDER;

  // Gas display order — separate from the 1-8 sector slots since the sector and gas charts are
  // never shown side by side.
  const GAS_ORDER = ["CO2", "CH4", "N2O"];
  const GAS_LABEL = { CO2: "CO2", CH4: "CH4 (methane)", N2O: "N2O (nitrous oxide)" };

  // Matches ENERGY_DATA.meta.technology_groups (see process_energy.py). Also not alphabetical —
  // reordered from the "natural" Solar/Wind/Hydro/Bioenergy/Other grouping for the same
  // CVD-adjacency reason as SECTOR_ORDER above (the historical chart renders this fixed order).
  const ENERGY_TECH_ORDER = ["Solar", "Bioenergy & waste", "Wind", "Hydro", "Other"];

  // Matches ENERGY_DATA.meta.fuel_categories (see process_energy.py) for four of these six —
  // DESNZ's own directly-published fuel categories. "Electricity" isn't one of the six: DESNZ
  // publishes a single Electricity figure with no source attribution, so this site splits it into
  // "Fossil fuel electricity" and "Renewable electricity" using that year's DUKES national
  // generation mix (see electricityFuelSplitKtoe above) — the same split used for both this
  // "complex" (all fuel types) view and the "simple" grouping below.
  const FUEL_ORDER = ["Coal", "Manufactured fuels", "Petroleum", "Gas", "Fossil fuel electricity", "Renewable electricity", "Bioenergy and wastes"];
  const FUEL_LABEL = {
    Coal: "Coal", "Manufactured fuels": "Manufactured fuels", Petroleum: "Oil (petroleum)",
    Gas: "Gas", "Fossil fuel electricity": "Fossil fuel electricity",
    "Renewable electricity": "Renewable electricity", "Bioenergy and wastes": "Bioenergy & waste"
  };
  // "Simple" view groups: not DESNZ categories, a bucketing this site applies for the collapsed
  // default view. "Green energy" combines two different *kinds* of figure — Bioenergy and wastes
  // is a real, measured local quantity (fuel actually burned within the area); Renewable
  // electricity is a national statistical estimate applied uniformly to this area's own
  // electricity ktoe. Both are legitimate and both are genuinely renewable/low-carbon by
  // official convention, but they're not the same kind of "green" — see this chart's "i" button.
  // The same distinction applies to "Fossil fuels": Coal/Manufactured fuels/Petroleum/Gas are
  // measured local combustion; Fossil fuel electricity is the national-mix estimate.
  const FUEL_SIMPLE_GROUPS = {
    "Fossil fuels": ["Coal", "Manufactured fuels", "Petroleum", "Gas", "Fossil fuel electricity"],
    "Green energy": ["Renewable electricity", "Bioenergy and wastes"]
  };

  // Matches ENERGY_DATA.meta.sector_categories (see process_energy.py) — the consumption chart's
  // alternate breakdown axis: the same "All fuels: Total" figure split by sector (Domestic /
  // Transport / Industrial, Commercial and other) instead of by fuel type. Toggled against
  // FUEL_ORDER/FUEL_SIMPLE_GROUPS above, never shown alongside them, so it doesn't need its own
  // simple/detailed split. This view exists specifically to make visible when a large industrial
  // or commercial energy user (not local households) is driving an area's consumption total —
  // see meta.note_industrial_consumption.
  const CONSUMPTION_SECTOR_ORDER = ["Domestic", "Transport", "Industrial, Commercial and other"];
  const CONSUMPTION_SECTOR_LABEL = {
    Domestic: "Domestic",
    Transport: "Transport",
    "Industrial, Commercial and other": "Industrial, commercial & other"
  };

  // ---------------- category colours ----------------
  // Every named category on this site (sector, gas, technology, fuel, region) gets a *fixed*
  // colour by identity, not by its position in whatever array or sort order happens to render
  // it — so "Agriculture" is always the same green whether it's the biggest bar or the
  // smallest, and whether SECTOR_ORDER gets reordered or not. All colours are drawn from the
  // same validated 8-hue --series-1..8 categorical palette (assets/css/style.css) — nothing
  // new is invented here, each category is just pinned to one of those 8 slots by a real-world
  // association (sun = yellow, water = aqua, farming = green, gas's blue flame, etc.) rather
  // than left to whatever index it happens to sit at.
  //
  // The same slot is deliberately reused across *different* chart families where it reinforces
  // the same real-world idea (e.g. green for both Agriculture and Bioenergy & waste; violet for
  // "Other" wherever an "Other" bucket exists) — safe because those charts are never shown side
  // by side.
  //
  // CVD adjacency: for charts that render categories in a *fixed* order (the historical/line
  // charts — sector, gas, generation, consumption), the sequence in which their category slots
  // are actually drawn next to each other was checked with this skill's palette validator
  // (dataviz skill, scripts/validate_palette.js) and passes both light and dark mode, though dark
  // mode's yellow next to green only just does, so it relies on the lines being labelled. That's why
  // SECTOR_ORDER and ENERGY_TECH_ORDER above aren't alphabetical, and why a couple of picks below
  // (CH4, N2O, the "Fossil fuels" simple-view group) aren't the first-choice mnemonic hue — e.g.
  // red/orange next to each other fails CVD separation, so CH4 couldn't be orange while sitting
  // next to CO2's red. The *sorted-by-value* bar views (sector/generation/consumption "latest")
  // can't get the same guarantee, since which categories end up adjacent depends on that year's
  // data — this was already true before this mapping existed (colour was previously pinned by
  // array position, not identity, but the sort-driven adjacency risk is unchanged either way).
  // Regions aren't in CATEGORY_COLOR_SLOT below: with 20 of them and only 8 slots, no fixed
  // per-region identity colour is possible (or useful — at most ~5 regions are ever on screen
  // together). See contextRegionColor() near the trend chart for how region colour is assigned
  // instead: by role (selected region / its parent / Hampshire and the Solent) in "context" mode,
  // by a fixed validated slot rotation in "constituents" mode.
  const CATEGORY_COLOR_SLOT = {

    // Emissions sectors — all 8 slots used once each.
    "Transport": 1,      // blue
    "Domestic": 2,       // orange — heating/warmth
    "LULUCF": 3,          // aqua — land/forestry carbon sink
    "Waste": 4,           // yellow — recycling-bin yellow
    "Commercial": 5,      // magenta
    "Agriculture": 6,     // green — farming/land
    "Public Sector": 7,   // violet — civic/institutional
    "Industry": 8,        // red

    // Emissions by fuel — Gas is shared with the consumption chart below, and transport fuel, nearly
    // all oil, matches its Petroleum.
    "Electricity": 4,               // yellow
    "Transport fuel": 5,            // magenta
    "Livestock, waste & land": 6,   // green — as Agriculture
    "Other fuels": 7,               // violet — the "Other" slot
    "Large industrial sites": 3,    // aqua — Industry's red is too close to transport fuel's magenta

    // Greenhouse gases — CO2 red (the near-universal "warming" hue). CH4 violet and N2O green
    // aren't the first-choice mnemonic (CH4 ties more naturally to gas/orange, N2O to
    // agriculture/orange-ish), but red-orange fails CVD separation, so CH4 couldn't sit next to
    // CO2 as orange; N2O's green at least echoes its main real-world source (agricultural soils
    // and manure — the same association as the Agriculture sector's green).
    "CO2": 8,
    "CH4": 7,
    "N2O": 6,

    // Renewable generation technologies.
    "Solar": 4,               // yellow — the sun
    "Wind": 1,                // blue — the sky
    "Hydro": 3,                // aqua — water
    "Bioenergy & waste": 6,   // green — organic matter (matches the fuel category below)
    "Other": 7,                // violet — the "everything else" bucket, wherever it appears

    // Energy consumption by fuel — "complex" (all fuel types) view. DESNZ's exact spelling
    // ("Bioenergy and wastes") differs slightly from the generation chart's "Bioenergy & waste"
    // but is the same real-world category, so it gets the same green. Fixed order for this list is
    // Coal-Manufactured-Petroleum-Gas-FossilElec-RenewElec-Bioenergy (see FUEL_ORDER) — every
    // adjacent pair below (8-7, 7-5, 5-1, 1-3, 3-4, 4-6) reuses a pairing already validated
    // elsewhere in this file (SECTOR_ORDER/GAS_ORDER/ENERGY_TECH_ORDER), rather than introducing
    // an unvalidated adjacency — deliberately avoiding orange (2) next to either yellow (4, fails
    // CVD separation, see below) or the reds/violets already either side of it in this sequence.
    "Coal": 8,                        // red — combustion
    "Manufactured fuels": 7,          // violet — coal-derived, grouped near Coal's family
    "Petroleum": 5,                   // magenta
    "Gas": 1,                         // blue — the iconic blue gas flame
    "Fossil fuel electricity": 3,     // aqua — sits between Gas and Renewable electricity
    "Renewable electricity": 4,       // yellow — keeps the old "Electricity" slot's lightning-bolt
                                       // association, narrowed to specifically its renewable share
    "Bioenergy and wastes": 6,        // green

    // Energy consumption by fuel — "simple" (grouped) view. Not real DESNZ categories, so these
    // get their own slot rather than inheriting one component's colour arbitrarily.
    // Violet rather than the more obvious orange ("generic fossil" hue) because this group sits
    // next to Green energy's green, and orange-green isn't a pairing validated elsewhere in this
    // file (7-6 is, e.g. Public Sector next to Agriculture).
    "Fossil fuels": 7,    // violet
    "Green energy": 6,    // green — matches Bioenergy and wastes' slot, one of its two constituents

    // Energy consumption by sector — the consumption chart's alternate view (toggled against the
    // by-fuel-type view above, never shown together). "Domestic" and "Transport" reuse the exact
    // same slots as their emissions-sector namesakes above, since they're the same real-world
    // category. "Industrial, Commercial and other" gets its own slot (Industry's red) as the
    // dominant real-world driver of that bucket — CONSUMPTION_SECTOR_ORDER is deliberately
    // ordered (Domestic, Transport, Industrial...) so this red slot sits next to Transport's blue
    // rather than Domestic's orange, since red-orange adjacency fails CVD separation (see above).
    "Industrial, Commercial and other": 8  // red — shares Industry's slot
  };

  // ---------------- helpers ----------------

  // Rough (deliberately generous) estimate of a bold value-label's rendered width in this
  // chart family's font — used to size a "latest" bar chart's right margin from the actual
  // label text, rather than a fixed guess. A fixed margin clips the *longest* bar's label
  // specifically: a shorter bar leaves unused plot space for its label to spill into before
  // hitting the SVG's edge, but the longest bar's bar already fills the full plot width, so its
  // label has only the fixed margin to work with — if that's narrower than the label, it's cut
  // off exactly there (as seen on New Forest's Solar and Fossil fuels bars). Calibrated against
  // real rendered text (Chromium, Roboto, 12.5px bold): observed ~6.1-6.6 px/char across a range
  // of formatted value+unit strings; 7.5 leaves headroom for font-rendering differences across
  // browsers/platforms.
  function estimateLabelWidth(text) {
    return text.length * 7.5;
  }

  // Right margin for a "latest" bar chart's value+unit labels. In auto mode, sizing it from just
  // the rows actually on screen is enough (see estimateLabelWidth's own comment). In fixed mode
  // it isn't: two regions in the same tier share an axis maxVal, but if each region's margin were
  // still sized from its own (smaller-magnitude) labels, their drawable plot widths would differ
  // slightly, so the same shared value would render at very slightly different pixel widths
  // between regions — undermining the whole point of a "fixed" scale. Sizing the margin from the
  // tier's own peak value instead (formatted the same way) gives every region in the tier an
  // identical margin, and therefore an identical plot width.
  function latestBarRightMargin(rows, formatLabel, tierMax) {
    const labels = currentScaleMode === "fixed" ? [formatLabel(tierMax)] : rows.map(r => formatLabel(r.value));
    return Math.ceil(Math.max(80, ...labels.map(estimateLabelWidth)) + 16);
  }

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function seriesColor(slot) {
    return cssVar("--series-" + slot);
  }

  // Deterministic (not random) fallback for a category this site doesn't know about yet, e.g.
  // DESNZ adding a 9th sector or a new renewable technology in a future data release. A truly
  // random colour would change on every reload, defeating the whole point of "consistent" —
  // hashing the name instead means the same unknown category always lands on the same slot,
  // for this session and the next. It can still collide with a sibling category in the same
  // chart (a hash has no way to know what else is on screen); the console warning is there so
  // a real new category gets a deliberate, non-colliding slot added to CATEGORY_COLOR_SLOT
  // above rather than being left to chance indefinitely.
  function hashSlot(name) {
    let h = 0;
    for (let i = 0; i < name.length; i++) {
      h = (h * 31 + name.charCodeAt(i)) | 0;
    }
    return (Math.abs(h) % 8) + 1;
  }

  function categoryColor(name) {
    const slot = CATEGORY_COLOR_SLOT[name];
    if (slot) return seriesColor(slot);
    console.warn("No colour mapping for \"" + name + "\" — using a hash-derived fallback. Add it to CATEGORY_COLOR_SLOT in app.js.");
    return seriesColor(hashSlot(name));
  }

  function regionColor(key) {
    return categoryColor(key);
  }

  function formatIsoDate(isoDate) {
    const d = new Date(isoDate + "T00:00:00Z");
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  }

  function fmtKt(n) {
    return Number(n).toLocaleString("en-GB", { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  }

  function fmtInt(n) {
    return Math.round(n).toLocaleString("en-GB");
  }

  function fmtPerCapita(n) {
    return Number(n).toLocaleString("en-GB", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
  }

  function fmtPct(n) {
    // Rounded first, so that a tiny fall is "0.0%", not "-0.0%".
    const v = Math.round(n * 10) / 10 || 0;
    return (v > 0 ? "+" : "") + v.toLocaleString("en-GB", { maximumFractionDigits: 1, minimumFractionDigits: 1 }) + "%";
  }

  // population_thousands (e.g. 212.345) as a person count, rounded to the nearest hundred —
  // DESNZ's mid-year estimates aren't precise to the individual, so showing exact ones would be
  // false precision.
  function fmtPopulation(thousands) {
    return (Math.round(thousands * 10) * 100).toLocaleString("en-GB");
  }

  // Metric-aware formatting: "total" is kt CO2e (whole numbers), "per_capita" is t CO2e per person (2dp).
  function fmtValue(metric, n) {
    return metric === "total" ? fmtKt(n) : fmtPerCapita(n);
  }

  function fmtAxisValue(metric, n) {
    return metric === "total" ? fmtInt(n) : n.toLocaleString("en-GB", { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  }

  function unitLabel(metric) {
    return metric === "total" ? "kt CO2e" : "t CO2e / person";
  }

  function unitShort(metric) {
    return metric === "total" ? "kt" : "t";
  }

  // Energy figures are stored in MWh (matching the source workbooks) but always displayed in
  // GWh, since these regions' totals (tens of thousands to ~1M MWh) read better compressed.
  function fmtGwh(mwh) {
    return (Number(mwh) / 1000).toLocaleString("en-GB", { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  }

  function fmtRatioPct(n) {
    return Number(n).toLocaleString("en-GB", { maximumFractionDigits: 1, minimumFractionDigits: 1 }) + "%";
  }

  // Same DUKES/IEA factor as data/process_energy.py's KTOE_TO_MWH — used here to let the
  // generation chart (native MWh) and consumption chart (native ktoe) share one display-unit
  // toggle (currentEnergyUnit) instead of each being stuck in its own dataset's native unit.
  const KTOE_TO_MWH = 11630;

  // DUKES table 6.5a: Great Britain's "Share of renewable generation" — a *national* figure, not
  // part of any of the sub-national datasets this site otherwise loads, so it's fetched and parsed
  // separately (data/fetch_energy_source.py + process_energy.py's read_dukes_renewable_share) into
  // ENERGY_DATA.meta.dukes_electricity_mix, keyed by year as {greenPct, fossilPct}. "greenPct" is
  // DUKES's own renewable-generation share; "fossilPct" is the remainder (100 - greenPct), DUKES's
  // usual simplification for a two-way split — it's really "non-renewable" (nuclear and net
  // imports included alongside fossil fuel), not fossil fuel alone. See the consumption chart's
  // "i" button for how this is used and its limits.
  function dukesElectricityMix() {
    return ENERGY_DATA.meta.dukes_electricity_mix || {};
  }

  // Splits a region's electricity consumption (in ktoe, its native unit here) into a fossil and a
  // renewable share, using that year's DUKES national generation mix uniformly — deliberately
  // *not* netted against the region's own local renewable generation (an earlier version of this
  // feature did that, and a concrete case exposed why it doesn't hold up: New Forest hosts
  // Marchwood, a ~900MW gas-fired power station invisible to this calculation since only renewable
  // generation is published by local authority, so netting only local *renewables* off first made
  // New Forest look greener than the national average despite hosting a large fossil plant. Since
  // the grid pools everything, no consumer's actual draw can honestly vary from the national mix
  // by area — this applies the same ratio to every region's electricity, uniformly, matching that
  // physical reality rather than crediting whatever generation happens to be nearby). See
  // note_dukes_electricity_mix in mid_hampshire_energy.json and this chart's "i" button.
  function electricityFuelSplitKtoe(electricityKtoe, year) {
    const mix = dukesElectricityMix()[year];
    // Defensive fallback for a year TFEC consumption data covers but DUKES doesn't (not currently
    // possible — DUKES 6.5a spans 1996–2025, consumption 2005–2024 — see
    // test_dukes_electricity_mix_covers_consumption_years in data/tests): treat as entirely
    // non-renewable rather than assume a green share with no evidence for it.
    const greenPct = mix ? mix.greenPct : 0;
    const fossilPct = mix ? mix.fossilPct : 100;
    return {
      "Fossil fuel electricity": electricityKtoe * (fossilPct / 100),
      "Renewable electricity": electricityKtoe * (greenPct / 100)
    };
  }

  // Single point of access for a fuel-type's ktoe figure, whether it's one of DESNZ's own
  // published categories (straight from fuels_ktoe) or one of the two derived electricity-split
  // categories above — lets consumptionValue/fuelSimpleBreakdown below treat all fuel keys
  // uniformly rather than each needing its own special case.
  function consumptionFuelKtoe(c, year, fuelKey) {
    if (fuelKey === "Fossil fuel electricity" || fuelKey === "Renewable electricity") {
      return electricityFuelSplitKtoe(c.fuels_ktoe.Electricity, year)[fuelKey];
    }
    return c.fuels_ktoe[fuelKey];
  }

  // Consumption-by-fuel figures are stored in ktoe, DESNZ's own native unit for this dataset.
  function fmtKtoe(ktoe) {
    return Number(ktoe).toLocaleString("en-GB", { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  }

  // Per-capita generation uses kWh/person rather than GWh/person (which would be a tiny
  // fraction for every region) — values land in the low hundreds to low thousands, so this
  // keeps fmtGwh's 1dp precision.
  function fmtKwhPerCapita(n) {
    return Number(n).toLocaleString("en-GB", { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  }

  // Per-capita consumption uses toe/person rather than ktoe/person — values land in the same
  // 1-10 range as emissions' t CO2e/person, so this uses fmtPerCapita's 2dp precision.
  function fmtToePerCapita(n) {
    return Number(n).toLocaleString("en-GB", { maximumFractionDigits: 2, minimumFractionDigits: 2 });
  }

  // Appended to chart/KPI titles whenever the 20-year horizon is active, so it's never ambiguous
  // which set of figures is on screen — this is the one thing distinguishing an unofficial
  // GWP20 view from DESNZ's own published GWP100 numbers.
  function horizonTitleSuffix() {
    return currentHorizon === "gwp20" ? " (20-year GWP)" : "";
  }

  function el(tag, attrs, parent) {
    const e = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const k in attrs) e.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(e);
    return e;
  }

  function clearNode(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  // Pop-ups stay up while the pointer moves onto them, so they can be read when magnified, and go on
  // Escape or a click elsewhere. Everything in them is in the chart's table too, as they need a pointer.
  let tooltipOnHide = null, tooltipHideTimer = 0;

  function ensureTooltip() {
    if (tooltipEl) return tooltipEl;
    tooltipEl = document.createElement("div");
    tooltipEl.className = "viz-tooltip";
    tooltipEl.addEventListener("pointerenter", () => clearTimeout(tooltipHideTimer));
    tooltipEl.addEventListener("pointerleave", hideTooltipSoon);
    document.body.appendChild(tooltipEl);
    return tooltipEl;
  }

  // Stays where it is until its contents change, rather than following the pointer out of reach.
  function showTooltip(ev, buildFn, dx, onHide) {
    clearTimeout(tooltipHideTimer);
    if (tooltipOnHide && tooltipOnHide !== onHide) tooltipOnHide();
    tooltipOnHide = onHide;
    const tt = ensureTooltip();
    const before = tt.classList.contains("is-visible") ? tt.textContent : null;
    clearNode(tt);
    buildFn(tt);
    if (tt.textContent === before) return;
    tt.style.left = "0px";
    const maxLeft = document.documentElement.clientWidth - tt.offsetWidth - 8;
    tt.style.left = (Math.max(8, Math.min(ev.clientX + dx, maxLeft)) + window.scrollX) + "px";
    // Above the pointer where there's no room below it.
    const above = ev.clientY - tt.offsetHeight - 14;
    const fitsBelow = ev.clientY + 14 + tt.offsetHeight <= document.documentElement.clientHeight;
    tt.style.top = ((fitsBelow || above < 0 ? ev.clientY + 14 : above) + window.scrollY) + "px";
    tt.classList.add("is-visible");
  }

  function hideTooltip() {
    clearTimeout(tooltipHideTimer);
    if (tooltipEl) tooltipEl.classList.remove("is-visible");
    if (tooltipOnHide) tooltipOnHide();
    tooltipOnHide = null;
  }

  function hideTooltipSoon() {
    clearTimeout(tooltipHideTimer);
    tooltipHideTimer = setTimeout(hideTooltip, 250);
  }

  // Shows a pop-up while a mouse is over `target`, or after a tap, which has no movement to go by.
  // `show(ev)` does the showing.
  function onHover(target, show) {
    target.style.cursor = "pointer";
    target.addEventListener("pointermove", (ev) => { if (ev.pointerType !== "touch") show(ev); });
    target.addEventListener("click", show);
    target.addEventListener("pointerleave", (ev) => { if (ev.pointerType !== "touch") hideTooltipSoon(); });
  }

  // A bar's pop-up opens to the right of the pointer, leaving the way clear to the bars below it.
  function onBarHover(target, bar, buildFn) {
    const reset = () => bar.removeAttribute("opacity");
    onHover(target, (ev) => {
      showTooltip(ev, buildFn, 14, reset);
      bar.setAttribute("opacity", "0.82");
    });
  }

  function ttRow(parent, colorHex, label, value) {
    const row = document.createElement("div");
    row.className = "tt-row";
    const key = document.createElement("div");
    key.className = "tt-key";
    if (colorHex) {
      const stroke = document.createElement("span");
      stroke.className = "stroke";
      stroke.style.background = colorHex;
      key.appendChild(stroke);
    }
    const labelSpan = document.createElement("span");
    labelSpan.textContent = label;
    key.appendChild(labelSpan);
    const val = document.createElement("div");
    val.className = "tt-val";
    val.textContent = value;
    row.appendChild(key);
    row.appendChild(val);
    parent.appendChild(row);
  }

  function ttTitle(parent, text) {
    const t = document.createElement("div");
    t.className = "tt-title";
    t.textContent = text;
    parent.appendChild(t);
  }

  // Indented, muted row for a hovered bar's breakdown (e.g. Transport's sub-sectors, or Fossil
  // fuels' constituent fuel types) — visually distinct from ttRow's main aggregate row without
  // a colour swatch, since these all share the parent's identity rather than having their own.
  // groupFirst marks the first row of a breakdown group explicitly (rather than relying on a
  // CSS :first-of-type, which would only catch the very first .tt-subrow in the whole tooltip —
  // wrong when more than one hovered row has its own breakdown, e.g. the historical crosshair
  // showing several series at once). groupLast marks the last row of a group whose tooltip
  // keeps going with another row afterwards belonging to a *different* parent (e.g. the next
  // region in a multi-region crosshair) — the divider goes after this row instead of before it,
  // so it reads as closing this group rather than detaching this row from its own parent above.
  function ttSubRow(parent, label, value, groupFirst, groupLast) {
    const row = document.createElement("div");
    row.className = "tt-row tt-subrow" + (groupFirst ? " tt-subrow-first" : "") + (groupLast ? " tt-subrow-last" : "");
    const key = document.createElement("div");
    key.className = "tt-key";
    const labelSpan = document.createElement("span");
    labelSpan.textContent = label;
    key.appendChild(labelSpan);
    const val = document.createElement("div");
    val.className = "tt-val";
    val.textContent = value;
    row.appendChild(key);
    row.appendChild(val);
    parent.appendChild(row);
  }

  // Muted "Population" subrow showing the person count a per-capita figure was divided by —
  // only relevant under the per-capita metric (population isn't part of the "total" calculation,
  // so it'd be noise there), and only when that region/year actually has a population figure
  // (the historical trend chart's post-latest-year "required pathway" points don't).
  function ttPopulationRow(tt, regionKey, year, metric, groupFirst, groupLast) {
    if (metric !== "per_capita") return;
    const yd = DATA.regions[regionKey] && DATA.regions[regionKey].years[year];
    if (!yd) return;
    ttSubRow(tt, "Population", fmtPopulation(yd.population_thousands), groupFirst, groupLast);
  }

  // ---------------- shared chart drawing ----------------
  // Charts are drawn at the width they'll be shown at, one unit to a pixel, so their text is the same
  // size on a phone, or zoomed in, as the text around it. Redrawn when that width changes (see
  // redrawOnResize()).
  function chartWidth(container) {
    return Math.max(230, Math.min(860, container.clientWidth || 860));
  }

  // Below this width a bar's label goes above it rather than beside it, and a line chart's axis and
  // labels take less room.
  const NARROW_CHART = 560;

  // `description` is what a screen reader says in place of the drawing.
  function createChartSvg(container, W, H, description) {
    const title = document.getElementById(container.id + "-title").textContent;
    return el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": title + ". " + description }, container);
  }

  // A rough, slightly generous width for text that hasn't been drawn yet.
  function textWidth(text, fontSize) {
    return text.length * fontSize * 0.56;
  }

  function wrapText(text, maxWidth, fontSize) {
    const lines = [];
    text.split(" ").forEach(word => {
      const joined = lines.length ? lines[lines.length - 1] + " " + word : word;
      if (lines.length && textWidth(joined, fontSize) <= maxWidth) lines[lines.length - 1] = joined;
      else lines.push(word);
    });
    return lines;
  }

  // Text over one or more lines, `attrs.y` being the first line's baseline.
  function drawTextLines(svg, lines, lineH, attrs) {
    const text = el("text", attrs, svg);
    if (lines.length === 1) {
      text.textContent = lines[0];
    } else {
      lines.forEach((line, i) => {
        el("tspan", { x: attrs.x, dy: i === 0 ? 0 : lineH }, text).textContent = line + (i < lines.length - 1 ? " " : "");
      });
    }
    return text;
  }

  // Moves labels apart vertically so none overlap, keeping their order and staying between `top` and
  // `bottom` where there's room. Each item has `y`, the centre it would like, and `h`, its height.
  function spreadLabels(items, top, bottom) {
    const sorted = items.slice().sort((a, b) => a.y - b.y);
    let edge = top;
    sorted.forEach(it => { it.y = Math.max(it.y, edge + it.h / 2); edge = it.y + it.h / 2; });
    edge = bottom;
    sorted.slice().reverse().forEach(it => { it.y = Math.min(it.y, edge - it.h / 2); edge = it.y - it.h / 2; });
    return sorted;
  }

  // One labelled horizontal bar per row, drawn from zero.
  //   rows: { label, value, valueText, color, tooltip(tt), spoken, bold, barClass }. `spoken` is the
  //     figure with its unit, for the description, where valueText leaves the unit out.
  //   o: { lo, hi } is the axis, `lo` being 0 or negative; { rowH, gap, barH, fontSize, left, right }
  //     the layout beside the bars on a wide chart; { labelsLeft } lines the labels up on the left;
  //     { wholeRow } makes the whole row respond to the pointer, for bars that can be tiny.
  function drawBars(container, rows, o) {
    const W = chartWidth(container), narrow = W < NARROW_CHART;
    const M = narrow ? { top: 4, right: 2, bottom: 4, left: 2 } : { top: 10, right: o.right, bottom: 10, left: o.left };
    const plotW = W - M.left - M.right;
    const fontSize = narrow ? 13 : o.fontSize, lineH = 17;
    let y = M.top;
    const layout = rows.map(r => {
      const lines = narrow ? wrapText(r.label, plotW - textWidth(r.valueText, fontSize) - 16, fontSize) : [r.label];
      const box = { y: y, lines: lines, h: narrow ? lines.length * lineH + 5 + 14 : o.rowH };
      y += box.h + (narrow ? 12 : o.gap);
      return box;
    });
    const H = y - (narrow ? 12 : o.gap) + M.bottom;
    const svg = createChartSvg(container, W, H, "Bar chart. " + rows.map(r => r.label + ": " + (r.spoken || r.valueText)).join("; ") + ".");
    const xScale = v => M.left + ((v - o.lo) / ((o.hi - o.lo) || 1)) * plotW;
    const zeroX = xScale(0);

    rows.forEach((r, i) => {
      const box = layout[i];
      const barH = narrow ? 14 : o.barH;
      const barY = narrow ? box.y + box.lines.length * lineH + 5 : box.y + (box.h - barH) / 2;
      const x = xScale(r.value);
      const textY = narrow ? box.y + 13 : box.y + box.h / 2 + 4;
      const labelLeft = narrow || o.labelsLeft;
      drawTextLines(svg, box.lines, lineH, {
        x: labelLeft ? M.left - (narrow ? 0 : o.left - 4) : M.left - 12, y: textY, "text-anchor": labelLeft ? "start" : "end",
        "font-size": fontSize, "font-weight": r.bold ? "700" : "400", fill: cssVar(r.bold ? "--text-primary" : "--text-secondary")
      });
      const bar = el("rect", { x: Math.min(x, zeroX), y: barY, width: Math.max(o.wholeRow ? 1 : 0, Math.abs(x - zeroX)), height: barH, rx: "4", fill: r.color }, svg);
      if (r.barClass) bar.setAttribute("class", r.barClass);
      const negative = r.value < 0;
      const value = el("text", {
        x: narrow ? W - M.right : x + (negative ? -8 : 8), y: textY, "text-anchor": narrow || negative ? "end" : "start",
        "font-size": fontSize, "font-weight": "700", fill: cssVar("--text-primary")
      }, svg);
      value.textContent = r.valueText;

      const target = o.wholeRow ? el("rect", { x: 0, y: box.y, width: W, height: box.h, fill: "transparent" }, svg) : bar;
      onBarHover(target, bar, r.tooltip);
    });
    // On a narrow chart the labels sit above the bars, so the zero line is drawn beside each bar only.
    if (o.lo < 0 || o.wholeRow) {
      const spans = narrow ? layout.map(box => [box.y + box.h - 16, box.y + box.h + 2]) : [[M.top, H - M.bottom]];
      spans.forEach(([y1, y2]) => el("line", { x1: zeroX, x2: zeroX, y1: y1, y2: y2, stroke: cssVar("--baseline"), "stroke-width": "1", "pointer-events": "none" }, svg));
    }
  }

  // The sector, gas and energy charts' historical view: one line per series, each named at its end so
  // that telling them apart doesn't rest on colour.
  //   series: { name, color, values }, one value per year, null where there's none to plot. Optionally
  //     `nullText`, what to call a null, and `atLeast`, true for each year whose value is a minimum,
  //     where the line is dashed.
  //   o: { minVal, maxVal } is the axis; axisText(v) and valueText(v) format a figure without and with
  //     its unit; tooltip(tt, yearIndex) fills in the crosshair's tooltip.
  function drawLines(container, years, series, o) {
    const W = chartWidth(container), narrow = W < NARROW_CHART, H = narrow ? 320 : 340;
    const labelSize = narrow ? 11.5 : 12, lineH = narrow ? 13 : 15;
    const last = years.length - 1;
    const endName = s => {
      if (s.values[last] !== null) return s.name;
      const from = years[s.values.findLastIndex(v => v !== null) + 1];
      return s.name + " (" + s.nullText + (from === years[last] ? " in " : " since ") + from + ")";
    };
    const labels = series.map(s => wrapText(endName(s), W < 400 ? 78 : narrow ? 140 : 200, labelSize));
    const labelW = Math.max(...labels.flat().map(line => textWidth(line, labelSize)));
    const ticks = [0, 1, 2, 3, 4, 5].map(t => o.minVal + ((o.maxVal - o.minVal) / 5) * t);
    const M = {
      top: 20, right: Math.ceil(labelW) + 26, bottom: 32,
      left: narrow ? Math.ceil(Math.max(...ticks.map(v => textWidth(o.axisText(v), 11)))) + 12 : 64
    };
    const plotW = W - M.left - M.right;
    const plotH = H - M.top - M.bottom;
    const svg = createChartSvg(container, W, H, "Line chart. From " + years[0] + " to " + years[last] + ": " +
      series.map(s => s.name + " went from " + seriesText(s, 0, o.valueText) + " to " + seriesText(s, last, o.valueText)).join("; ") + ".");

    const xScale = i => M.left + (i / last) * plotW;
    const yScale = v => M.top + plotH - ((v - o.minVal) / (o.maxVal - o.minVal)) * plotH;

    ticks.forEach(v => {
      const y = yScale(v);
      el("line", { x1: M.left, x2: M.left + plotW, y1: y, y2: y, stroke: cssVar("--gridline"), "stroke-width": "1" }, svg);
      el("text", { x: M.left - 8, y: y + 4, "text-anchor": "end", fill: cssVar("--text-muted"), "font-size": "11" }, svg).textContent = o.axisText(v);
    });
    (plotW < 190 ? [0, 0.5, 1] : [0, 0.25, 0.5, 0.75, 1]).forEach(f => {
      const i = Math.round(last * f);
      el("text", { x: xScale(i), y: M.top + plotH + 20, "text-anchor": "middle", fill: cssVar("--text-muted"), "font-size": "11" }, svg).textContent = years[i];
    });

    // Zero, which can be inside the plot: LULUCF typically runs negative.
    el("line", { x1: M.left, x2: M.left + plotW, y1: yScale(0), y2: yScale(0), stroke: cssVar("--baseline"), "stroke-width": "1" }, svg);

    series.forEach(s => {
      // Stretches of points to join up: a new one starts after a gap, and where solid meets dashed.
      const point = i => xScale(i).toFixed(1) + "," + yScale(s.values[i]).toFixed(1);
      const minimum = i => !!(s.atLeast && s.atLeast[i]);
      const runs = [];
      s.values.forEach((v, i) => {
        if (v === null) return;
        const joins = i > 0 && s.values[i - 1] !== null, dashed = joins && (minimum(i) || minimum(i - 1));
        const run = runs[runs.length - 1];
        if (joins && (run.points.length === 1 || run.dashed === dashed)) { run.points.push(point(i)); run.dashed = dashed; }
        else runs.push({ dashed: dashed, points: joins ? [point(i - 1), point(i)] : [point(i)] });
      });
      runs.forEach(run => {
        if (run.points.length === 1) {
          const [cx, cy] = run.points[0].split(",");
          el("circle", { cx: cx, cy: cy, r: "2.5", fill: s.color }, svg);
          return;
        }
        const path = el("path", { d: "M" + run.points.join(" L"), fill: "none", stroke: s.color, "stroke-width": "2", "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
        if (run.dashed) path.setAttribute("stroke-dasharray", "5 5");
      });
    });

    const endX = M.left + plotW;
    const items = series.map((s, i) => {
      const lineY = yScale(s.values.findLast(v => v !== null));
      return { color: s.color, lines: labels[i], lineY: lineY, y: lineY, h: labels[i].length * lineH + 2 };
    });
    spreadLabels(items, 4, H - 14).forEach(it => {
      el("path", { class: "label-leader", d: "M" + (endX + 2) + "," + it.lineY + " L" + (endX + 7) + "," + it.lineY + " L" + (endX + 15) + "," + it.y + " L" + (endX + 19) + "," + it.y,
        fill: "none", stroke: it.color, "stroke-width": "1.5" }, svg);
      drawTextLines(svg, it.lines, lineH, {
        class: "line-label", x: endX + 23, y: it.y - (it.lines.length - 1) * lineH / 2 + 4, "text-anchor": "start",
        "font-size": labelSize, "font-weight": "500", fill: cssVar("--text-primary")
      });
    });

    const crosshair = el("line", { x1: 0, x2: 0, y1: M.top, y2: M.top + plotH, stroke: cssVar("--text-muted"), "stroke-width": "1", opacity: "0" }, svg);
    const hitRect = el("rect", { x: M.left, y: M.top, width: plotW, height: plotH, fill: "transparent" }, svg);
    // Opens straight below the pointer, so moving down onto it doesn't change the year.
    const hideCrosshair = () => crosshair.setAttribute("opacity", "0");
    onHover(hitRect, (ev) => {
      const rect = svg.getBoundingClientRect();
      const localX = (ev.clientX - rect.left) * (W / rect.width);
      const idx = Math.max(0, Math.min(last, Math.round(((localX - M.left) / plotW) * last)));
      const x = xScale(idx);
      showTooltip(ev, (tt) => o.tooltip(tt, idx), -20, hideCrosshair);
      crosshair.setAttribute("x1", x); crosshair.setAttribute("x2", x); crosshair.setAttribute("opacity", "1");
    });

    const legendWrap = document.createElement("div");
    legendWrap.className = "legend";
    series.forEach(s => legendWrap.appendChild(legendItemLine(s.color, s.name)));
    if (series.some(s => s.atLeast && s.values.some((v, i) => v !== null && s.atLeast[i]))) legendWrap.appendChild(legendItemDashed("At least this much (some output isn't published)"));
    container.appendChild(legendWrap);
  }

  // A series' figure for one year as text, wherever it's shown.
  function seriesText(s, i, valueText) {
    if (s.values[i] === null) return s.nullText;
    return (s.atLeast && s.atLeast[i] ? "at least " : "") + valueText(s.values[i]);
  }

  // The crosshair tooltip those charts share: every series that year, largest first, with its share of
  // the total. `extra(tt, s, idx)` adds any rows under a series.
  function seriesTooltip(years, series, valueText, regionKey, metric, extra) {
    return (tt, idx) => {
      const yearTotal = series.reduce((a, s) => a + s.values[idx], 0) || 1;
      ttTitle(tt, String(years[idx]));
      series.slice().sort((a, b) => b.values[idx] - a.values[idx]).forEach(s => {
        ttRow(tt, s.color, s.name, seriesText(s, idx, valueText) + (s.values[idx] === null ? "" : " (" + fmtRatioPct(s.values[idx] / yearTotal * 100) + ")"));
        if (extra) extra(tt, s, idx);
      });
      ttPopulationRow(tt, regionKey, years[idx], metric, true);
    };
  }

  // ---------------- shared tables ----------------
  // Each chart's table holds every figure its pop-ups do, as those need a pointer (checked by a
  // test in app.integration.test.js). `note` is a line under the table for anything that applies to
  // all of it. `pathway` rows are the net-zero pace beyond the latest actual year.
  function renderTable(id, headers, rows, note, pathway) {
    const wrap = document.getElementById(id);
    if (!wrap) return;
    clearNode(wrap);
    const table = document.createElement("table");
    table.className = "data-table";
    const addRow = (parent, tag, cells) => {
      const tr = document.createElement("tr");
      cells.forEach((v, i) => {
        const c = document.createElement(i === 0 ? "th" : tag);
        if (i === 0 && tag === "td") c.scope = "row";
        c.textContent = v;
        tr.appendChild(c);
      });
      parent.appendChild(tr);
    };
    if (note) {
      const caption = document.createElement("caption");
      caption.textContent = note;
      table.appendChild(caption);
    }
    const thead = document.createElement("thead");
    addRow(thead, "th", headers);
    table.appendChild(thead);
    [[rows, ""], [pathway || [], "pathway"]].forEach(([body, cls]) => {
      if (!body.length) return;
      const tbody = document.createElement("tbody");
      if (cls) tbody.className = cls;
      body.forEach(cells => addRow(tbody, "td", cells));
      table.appendChild(tbody);
    });
    wrap.appendChild(table);
  }

  function populationNote(regionKey, year, metric) {
    return metric === "per_capita" ? "Population of " + REGION_LABEL[regionKey] + " in " + year + ": " + fmtPopulation(regionPopulation(regionKey, year)) + ". " : "";
  }

  // The sector, gas and energy charts' latest-year table. `names(r)` gives a row's name cells.
  function renderShareTable(id, nameHeaders, names, rows, total, valueText, unit, year, note) {
    renderTable(id, nameHeaders.concat(unit + " (" + year + ")", "% of total"),
      rows.map(r => names(r).concat(valueText(r.value, r), r.value === null ? "–" : fmtRatioPct(r.value / total * 100))), note);
  }

  // Their historical table: each cell a figure and its share of that year's total. `extra` adds
  // columns: [header, cell(yearIndex)].
  function renderSeriesTable(id, years, series, valueText, unit, regionKey, metric, extra, note) {
    const more = (extra || []).concat(metric === "per_capita" ? [["Population", i => fmtPopulation(regionPopulation(regionKey, years[i]))]] : []);
    renderTable(id, ["Year"].concat(series.map(s => s.name + " (" + unit + ", % of total)"), more.map(m => m[0])),
      years.map((y, i) => {
        const total = series.reduce((a, s) => a + s.values[i], 0) || 1;
        return [y].concat(series.map(s => seriesText(s, i, valueText) + (s.values[i] === null ? "" : " (" + fmtRatioPct(s.values[i] / total * 100) + ")")), more.map(m => m[1](i)));
      }), note);
  }

  // ---------------- % change versions of the breakdown charts ----------------
  // The sector, gas and energy charts under "% change". The trend chart has its own, as it compares
  // areas rather than parts of one.

  // A percentage means nothing from a negative figure (land use & forestry, usually) or to one, and
  // little from a tiny one, so those are "n/a". `share` is the least part of the area's total the
  // figure compared with can be.
  function percentChange(before, after, total, share) {
    return before > 0 && after >= 0 && before >= total * share ? (after / before - 1) * 100 : null;
  }

  function fmtSigned(v, valueText) {
    const text = valueText(Math.abs(v));
    return /[1-9]/.test(text) ? (v > 0 ? "+" : "-") + text : text;
  }

  // Latest year against the one before: a bar per category either side of zero, still in order of size,
  // each with the actual change beside it so that a big % of very little doesn't mislead.
  //   c: { years: [before, after]; rowsFor(regionKey), returning { label, names, color, before, after,
  //     total, subs } per category, `names` being its table cells and `subs()`, if given, the
  //     { label, before, after } it's made of; nameHeaders, valueText, unit, metric, note, horizons, rowH;
  //     changeText(v), a rise or fall with its sign and unit }
  function buildChangeLatest(name, regionKey, c) {
    const [py, ly] = c.years, share = 0.001;
    const pct = r => percentChange(r.before, r.after, r.total, share);
    const pctText = r => { const v = pct(r); return v === null ? "n/a" : fmtPct(v); };
    const moved = r => c.changeText(r.after - r.before);
    const rows = c.rowsFor(regionKey);
    // Too small to matter in either year: left to the table, as in the amounts view.
    const shown = rows.filter(r => Math.max(Math.abs(r.before), Math.abs(r.after)) >= r.total * share);

    const spanned = shown.map(pct);
    if (currentScaleMode === "fixed") {
      c.horizons.forEach(h => withHorizon(h, () => REGIONS.forEach(r => spanned.push(...c.rowsFor(r.key).map(pct)))));
    }
    // At least 5 points wide on the longer side, or a change of 0.1% would fill the chart.
    let lo = Math.min(0, ...spanned), hi = Math.max(0, ...spanned);
    if (-lo > hi) lo = Math.min(lo, -5);
    else hi = Math.max(hi, 5);
    const text = r => pctText(r) + " (" + moved(r) + ")";
    const fontSize = 12.5, textW = Math.ceil(Math.max(...shown.map(r => estimateLabelWidth(text(r))))) + 12;
    const labelW = Math.ceil(Math.max(...shown.map(r => textWidth(r.label, fontSize)))) + 12;
    drawBars(document.getElementById(name + "-chart"), shown.map(r => ({
      label: r.label, value: pct(r) || 0, valueText: text(r), color: r.color, barClass: "change-bar",
      tooltip: (tt) => {
        const line = x => pctText({ ...x, total: r.total }) + " (" + moved(x) + ", from " + c.valueText(x.before) + " to " + c.valueText(x.after) + ")";
        ttTitle(tt, r.label);
        ttRow(tt, r.color, "Since " + py, line(r));
        ((r.subs && r.subs()) || []).forEach((sub, i) => ttSubRow(tt, sub.label, line(sub), i === 0));
        ttPopulationRow(tt, regionKey, ly, c.metric, true);
      }
    })), {
      lo: lo, hi: hi, rowH: c.rowH || 34, gap: 6, barH: c.rowH ? 18 : 24, fontSize: fontSize, labelsLeft: true, wholeRow: true,
      left: labelW + (lo < 0 ? textW : 0), right: hi > 0 || shown.some(r => pct(r) === null) ? textW : 6
    });

    renderTable(name + "-table", c.nameHeaders.concat(c.unit + " (" + py + ")", c.unit + " (" + ly + ")", "Change", "% change since " + py),
      rows.map(r => r.names.concat(c.valueText(r.before), c.valueText(r.after), moved(r), pctText(r))),
      populationNote(regionKey, ly, c.metric) + (c.note || "") +
        (rows.some(r => pct(r) === null) ? "\"n/a\" is where the " + py + " figure is negative or too small for a percentage to mean anything." : ""));
  }

  // Every year against the first: a line per category, starting from zero.
  //   c: { years; seriesFor(regionKey), returning { name, color, amounts, base } per category, `base`
  //     being the area's total in the first year; valueText, unit, metric, horizons, floor }
  function buildChangeHistorical(name, regionKey, c) {
    const container = document.getElementById(name + "-chart"), first = c.years[0];
    // 1% of the total, not 0.1%: a line that starts from almost nothing sets the axis for all the others.
    const lines = key => c.seriesFor(key).map(s => {
      const comparable = s.amounts.every(v => percentChange(s.amounts[0], v, s.base, 0.01) !== null);
      return { ...s, comparable: comparable, values: s.amounts.map(v => comparable ? percentChange(s.amounts[0], v, s.base, 0.01) : null), nullText: "n/a" };
    });
    const series = lines(regionKey), shown = series.filter(s => s.comparable);
    const spanned = shown.flatMap(s => s.values);
    if (currentScaleMode === "fixed") {
      c.horizons.forEach(h => withHorizon(h, () => REGIONS.forEach(r => spanned.push(...lines(r.key).flatMap(s => s.values)))));
    }
    const top = Math.max(0, ...spanned), step = 10 ** Math.floor(Math.log10(top || 1));
    drawLines(container, c.years, shown, {
      minVal: Math.min(c.floor, ...spanned),
      // From -100, a multiple of 25 gives whole-number gridlines; from 0, a round number does.
      maxVal: c.floor < 0 ? Math.ceil(top / 25) * 25 : Math.ceil(top / step) * step || 1,
      axisText: v => Math.round(v).toLocaleString("en-GB") + "%", valueText: fmtPct,
      tooltip: (tt, i) => {
        ttTitle(tt, String(c.years[i]));
        shown.slice().sort((a, b) => b.values[i] - a.values[i]).forEach(s => ttRow(tt, s.color, s.name, fmtPct(s.values[i]) + " (" + c.valueText(s.amounts[i]) + " " + c.unit + ")"));
        ttPopulationRow(tt, regionKey, c.years[i], c.metric, true);
      }
    });
    // Otherwise a missing line reads as a mistake. The dialog says why.
    const left = series.filter(s => !s.comparable).map(s => s.name);
    if (left.length) {
      const item = document.createElement("div");
      item.className = "legend-item";
      item.textContent = "Not shown: " + left.join(", ");
      container.querySelector(".legend").appendChild(item);
    }

    const people = c.metric === "per_capita";
    renderTable(name + "-table", ["Year"].concat(series.map(s => s.name + " (% change since " + first + ", " + c.unit + ")"), people ? "Population" : []),
      c.years.map((y, i) => [y].concat(series.map(s => seriesText(s, i, fmtPct) + " (" + c.valueText(s.amounts[i]) + ")"), people ? fmtPopulation(regionPopulation(regionKey, y)) : [])),
      left.length ? "\"n/a\" is where a figure is negative, or was too small in " + first + " for a percentage to mean anything." : "");
  }

  // The "Axis" row of those charts' dialogs.
  function changeScaleNote(floor) {
    if (currentView === "latest") return "In the % change view, the fixed axis fits the biggest rise and fall among all 20 regions, and auto fits only this area's, but is never narrower than 5%.";
    return "In the % change view, the axis starts at " + floor + "%. The fixed axis goes up to the biggest rise among all 20 regions, and auto to this area's.";
  }

  function changeTitle(regionKey, what, first, last) {
    return REGION_LABEL[regionKey] + ": % change in " + what + ", " + first + "–" + last;
  }

  const BOTH_HORIZONS = ["gwp100", "gwp20"];

  // Per person, a year's change is usually a few kilograms: 0.01 t would lose it.
  function emissionsChangeText(metric) {
    return v => metric === "total" ? fmtSigned(v, fmtKt) + " kt" : fmtSigned(v * 1000, fmtInt) + " kg";
  }

  // What the sector and gas charts share. `parts(regionKey)` lists { label, color, value(year) }.
  function buildEmissionsChange(name, regionKey, metric, parts) {
    const years = DATA.meta.years, valueText = v => fmtValue(metric, v);
    buildChangeHistorical(name, regionKey, {
      years: years, valueText: valueText, unit: unitLabel(metric), metric: metric, horizons: BOTH_HORIZONS, floor: -100,
      seriesFor: key => parts(key).map(p => ({ name: p.label, color: p.color, amounts: years.map(p.value), base: regionMetricValue(key, years[0], metric) }))
    });
  }

  // Ties a chart's table, and the button that shows it, to the chart's title, so that neither is just
  // "table" to someone who can't see where it sits on the page.
  function labelTable(name) {
    const wrap = document.getElementById(name + "-table");
    const title = document.getElementById(name + "-chart-title").textContent;
    wrap.setAttribute("aria-label", title + ", as a table");
    wrap.querySelectorAll("thead th").forEach(th => { th.scope = "col"; });
    const btn = document.querySelector('.table-toggle[data-target="' + wrap.id + '"]');
    btn.setAttribute("aria-label", btn.textContent + ": " + title);
    btn.setAttribute("aria-expanded", String(!wrap.classList.contains("is-hidden")));
  }

  // ---------------- data access ----------------

  function regionYears(regionKey) {
    return DATA.meta.years;
  }

  // The UK reference line's pseudo-region key, accepted by yearData() and so by
  // regionMetricValue(). Not in REGION_BY_KEY: it can't be selected or compared as a region.
  const UK_KEY = "uk";

  // Horizon-aware view of a region's year data: under GWP20, total_kt_co2e, per_capita_t_co2e
  // and sectors_kt_co2e are swapped for their .gwp20 counterparts (see process.py) — everything
  // else (population_thousands) is unaffected by the horizon, so it passes through unchanged.
  function yearData(regionKey, year) {
    const yd = (regionKey === UK_KEY ? DATA.uk : DATA.regions[regionKey]).years[year];
    return currentHorizon === "gwp20" ? Object.assign({}, yd, yd.gwp20) : yd;
  }

  // Runs fn() under a specific GWP horizon, then restores whatever currentHorizon was before —
  // used by the sector/gas tier-max scans below so they can find the true max across *both*
  // horizons (see those functions for why) without permanently switching the horizon everyone
  // else is reading.
  function withHorizon(horizon, fn) {
    const prev = currentHorizon;
    currentHorizon = horizon;
    try {
      return fn();
    } finally {
      currentHorizon = prev;
    }
  }

  function regionSeriesTotals(regionKey) {
    return DATA.meta.years.map(y => yearData(regionKey, y).total_kt_co2e);
  }

  function latestYear() {
    return DATA.meta.years[DATA.meta.years.length - 1];
  }

  function regionMetricValue(regionKey, year, metric) {
    const yd = yearData(regionKey, year);
    return metric === "total" ? yd.total_kt_co2e : yd.per_capita_t_co2e;
  }

  // `category` is a sector or an emissions fuel: no name is both.
  function sectorMetricValue(regionKey, year, category, metric) {
    const yd = yearData(regionKey, year);
    const raw = category in yd.fuels_kt_co2e ? yd.fuels_kt_co2e[category] : yd.sectors_kt_co2e[category];
    return metric === "total" ? raw : raw / yd.population_thousands;
  }

  function gasMetricValue(regionKey, year, gas, metric) {
    const yd = yearData(regionKey, year);
    const raw = yd.gases_kt_co2e[gas];
    return metric === "total" ? raw : raw / yd.population_thousands;
  }

  // The site only bakes in sub-sector detail for the latest year and the one before it
  // (DATA.subsector_detail_latest_year and _previous_year; DESNZ publishes it for every year),
  // grouped by parent sector (in SECTOR_ORDER) and sorted by magnitude within each sector.
  // Groups sub-sector rows under their parent sector, with sectors ordered by their own total
  // (descending) — the same order the non-detail view sorts by — so toggling "sub-sector
  // detail" on doesn't reshuffle which sector sits at the top; it only expands each one in place.
  // Sub-sector rows for a single sector, sorted by magnitude — the building block both the
  // full sub-sector detail view and the latest-view tooltip's "breakdown" rows are built from.
  // The same goes for a fuel, whose sub-sectors come from several sectors.
  function sectorSubrowsFor(regionKey, ly, category, metric) {
    const detail = [DATA.subsector_detail_latest_year, DATA.subsector_detail_previous_year].find(d => d.year === ly);
    const population = DATA.regions[regionKey].years[ly].population_thousands;
    return Object.entries((currentHorizon === "gwp20" ? detail.gwp20 : detail)[regionKey]).flatMap(([sector, subs]) => Object.keys(subs)
      .filter(name => category === sector || category === DATA.meta.fuel_of_subsector[name])
      .map(name => ({
        name: name,
        category: category,
        label: shortSubsectorLabel(category, sector, name),
        value: metric === "total" ? subs[name] : subs[name] / population
      }))).sort((a, b) => Math.abs(b.value) - Math.abs(a.value));
  }

  function sectorSubrows(regionKey, ly, metric) {
    const sectorsByTotal = sectorCategories().slice()
      .sort((a, b) => sectorMetricValue(regionKey, ly, b, metric) - sectorMetricValue(regionKey, ly, a, metric));
    const rows = [];
    sectorsByTotal.forEach(sector => {
      rows.push(...sectorSubrowsFor(regionKey, ly, sector, metric));
    });
    return rows;
  }

  // Sub-sector names repeat their parent sector's name as a prefix (e.g. "Agriculture
  // Livestock", "LULUCF Net Emissions: Forestry") — strip it for the chart row label
  // since the row is already colour-coded by sector; full names still appear in the table.
  // Under a fuel that several sectors use, the sector is the useful part ("Gas — Domestic").
  function shortSubsectorLabel(category, sector, name) {
    if (["Electricity", "Gas", "Other fuels"].includes(category)) return sectorLabel(sector);
    if (category !== sector && name === "Waste 'Other'") return "Other waste";
    if (category === "Transport fuel") name = name.replace(/^Road Transport \((.*)\)$/, "$1");
    let label = name;
    if (label.startsWith(sector + " ")) label = label.slice(sector.length + 1);
    if (sector === "LULUCF") label = label.replace(/^Net Emissions:\s*/, "").replace("LULUCF", "land use").replace(" mineral soils change", " soils");
    return label.replace(/'/g, "");
  }

  // ---------------- energy data access ----------------

  // Generation is shown only up to the latest year the consumption and emissions datasets also
  // cover, so every chart on the page is on the same year. DESNZ publishes generation first (2025
  // came out about nine months before the matching emissions and consumption were due), so the data
  // file can hold a later year than this returns. That year appears by itself once the others catch up.
  function energyGenerationYears() {
    const consumptionYears = energyConsumptionYears();
    return ENERGY_DATA.meta.generation_years.filter(y => consumptionYears.includes(y));
  }

  function energyLatestGenerationYear() {
    const years = energyGenerationYears();
    return years[years.length - 1];
  }

  function energyGeneration(regionKey, year) {
    return ENERGY_DATA.regions[regionKey].generation[year];
  }

  // DESNZ hides ("suppresses") some plants' output, from its own totals too, so an area with any has
  // generated more than its figures say. It does publish those plants' capacity, which says whether
  // that matters: this is whether they could have made at least 2% of what's published, running flat
  // out all year. 2% leaves out things like one farm's wind turbine.
  function hidesOutput(regionKey, year, tech) {
    const gen = energyGeneration(regionKey, year);
    return hiddenMw(regionKey, year, tech) * 8760 >= gen.total_mwh * 0.02;
  }

  function hiddenMw(regionKey, year, tech) {
    return Object.values((energyGeneration(regionKey, year).hidden_capacity_mw || {})[tech] || {}).reduce((a, mw) => a + mw, 0);
  }

  function hiddenTechnologies(regionKey, year) {
    return ENERGY_TECH_ORDER.filter(t => hiddenMw(regionKey, year, t) > 0 && hidesOutput(regionKey, year, t));
  }

  // A technology's published output, or null if what there is of it is hidden.
  function publishedGeneration(regionKey, year, tech, metric) {
    const gen = energyGeneration(regionKey, year), raw = gen.by_technology_mwh[tech];
    if (hiddenTechnologies(regionKey, year).includes(tech) && isNegligible(raw, gen.total_mwh)) return null;
    return generationMetricValue(regionKey, year, raw, metric);
  }

  function energyConsumption(regionKey, year) {
    return ENERGY_DATA.regions[regionKey].consumption[year];
  }

  // Limited to years with emissions data, which is where population comes from (see below).
  function energyConsumptionYears() {
    return ENERGY_DATA.meta.consumption_years.filter(y => DATA.meta.years.includes(y));
  }

  // Population isn't part of ENERGY_DATA — it's the same DESNZ mid-year estimates already
  // loaded for the emissions dataset, for the same regions, so energy per-capita figures reuse it
  // rather than duplicating it. It only covers DATA.meta.years, so take years from
  // energyGenerationYears/energyConsumptionYears, never straight from ENERGY_DATA.meta.
  function regionPopulation(regionKey, year) {
    return DATA.regions[regionKey].years[year].population_thousands;
  }

  // Generation is stored in MWh. "Totals" keeps that (fmtGenerationMetric formats it as GWh);
  // "Per person" divides by population-in-thousands instead, which cancels both factors of
  // 1000 and lands directly on kWh/person — the same trick sectorMetricValue/gasMetricValue
  // use for emissions (kt / population-thousands = t/person).
  function generationMetricValue(regionKey, year, rawMwh, metric) {
    return metric === "total" ? rawMwh : rawMwh / regionPopulation(regionKey, year);
  }

  // unit "kwh" shows generation's native GWh/kWh-per-person; "toe" converts to ktoe/toe-per-person
  // via KTOE_TO_MWH, so the chart can match whatever unit family the consumption chart is on.
  function fmtGenerationMetric(metric, unit, n) {
    if (unit === "toe") {
      return metric === "total" ? fmtKtoe(n / KTOE_TO_MWH) : fmtToePerCapita(n / KTOE_TO_MWH);
    }
    return metric === "total" ? fmtGwh(n) : fmtKwhPerCapita(n);
  }

  function generationUnitLabel(metric, unit) {
    if (unit === "toe") return metric === "total" ? "ktoe" : "toe/person";
    return metric === "total" ? "GWh" : "kWh/person";
  }

  // "Simple" categories collapse FUEL_ORDER into FUEL_SIMPLE_GROUPS; "complex" uses FUEL_ORDER
  // directly; "sector" (axis === "sector") ignores detail entirely and uses
  // CONSUMPTION_SECTOR_ORDER instead — a different breakdown axis of the same total, with no
  // simple/detailed split of its own. "axis" here is currentConsumptionView (fuel/sector) — kept
  // as its own name rather than "breakdown" since that word already means something else nearby
  // (fuelSimpleBreakdown's per-fuel drill-down rows). Returns [{key, label}], where key is what
  // consumptionValue expects back.
  function consumptionCategories(detail, axis) {
    if (axis === "sector") {
      return CONSUMPTION_SECTOR_ORDER.map(s => ({ key: s, label: CONSUMPTION_SECTOR_LABEL[s] }));
    }
    return detail
      ? FUEL_ORDER.map(f => ({ key: f, label: FUEL_LABEL[f] }))
      : Object.keys(FUEL_SIMPLE_GROUPS).map(g => ({ key: g, label: g }));
  }

  // Consumption is stored in ktoe. "Totals" keeps that; "Per person" divides by
  // population-in-thousands, cancelling to toe/person (mirrors generationMetricValue above).
  function consumptionValue(regionKey, year, categoryKey, detail, metric, axis) {
    const c = energyConsumption(regionKey, year);
    if (!c) return null;
    const raw = axis === "sector"
      ? c.sector_ktoe[categoryKey]
      : detail
        ? consumptionFuelKtoe(c, year, categoryKey)
        : FUEL_SIMPLE_GROUPS[categoryKey].reduce((sum, f) => sum + consumptionFuelKtoe(c, year, f), 0);
    return metric === "total" ? raw : raw / regionPopulation(regionKey, year);
  }

  // unit "toe" shows consumption's native ktoe/toe-per-person; "kwh" converts to GWh/kWh-per-person
  // via KTOE_TO_MWH — mirrors fmtGenerationMetric above.
  function fmtConsumptionMetric(metric, unit, n) {
    if (unit === "kwh") {
      return metric === "total" ? fmtGwh(n * KTOE_TO_MWH) : fmtKwhPerCapita(n * KTOE_TO_MWH);
    }
    return metric === "total" ? fmtKtoe(n) : fmtToePerCapita(n);
  }

  function consumptionUnitLabel(metric, unit) {
    if (unit === "kwh") return metric === "total" ? "GWh" : "kWh/person";
    return metric === "total" ? "ktoe" : "toe/person";
  }

  // Tier-wide axis maxima for "fixed scale" mode (currentScaleMode — see its declaration above).
  // Scans every region in the tier so the axis doesn't depend on which region happens to be
  // selected. onlyYear controls how much history that scan covers: the latest-year bar view
  // passes its dataset's own latest year, so a small area's bar isn't shrunk to fit some *other*
  // year's peak elsewhere in the tier's history; the historical trend view omits it, scanning
  // every year, so its line doesn't rescale as you scrub through years within one view. The two
  // views' axes are deliberately allowed to differ from each other now (a bar chart and a line
  // chart aren't being compared side by side, so there's no need for them to share one scale) —
  // see the "Auto vs fixed scale" info dialog. Cheap enough (20 regions x up to ~20 years x a
  // handful of categories) to recompute on demand rather than precompute at load, so it's just
  // memoized per distinct (tier, metric, onlyYear, ...) combination actually asked for.
  const generationTierMaxCache = {};
  const generationTierMaxMetaCache = {};
  function generationTierMaxKey(regionKey, metric, onlyYear) {
    return [tierScopeKey(regionKey, metric), metric, onlyYear || "all"].join("|");
  }
  function generationTierMax(regionKey, metric, onlyYear) {
    const cacheKey = generationTierMaxKey(regionKey, metric, onlyYear);
    if (generationTierMaxCache[cacheKey] !== undefined) return generationTierMaxCache[cacheKey];
    const years = onlyYear ? [onlyYear] : energyGenerationYears();
    const t = newExtentTracker();
    for (const r of tierScopeRegions(regionKey, metric)) {
      for (const year of years) {
        const gen = energyGeneration(r, year);
        if (!gen) continue;
        for (const tech of ENERGY_TECH_ORDER) {
          const v = generationMetricValue(r, year, gen.by_technology_mwh[tech], metric);
          trackMax(t, v, { region: r, year: year, category: tech, value: v });
        }
      }
    }
    generationTierMaxMetaCache[cacheKey] = t.maxSetter;
    return (generationTierMaxCache[cacheKey] = t.max || 1);
  }
  // Which (region, year, technology) currently sets generationTierMax — see describeSetter/the
  // generation chart's dynamicIntro.
  function generationTierMaxSetter(regionKey, metric, onlyYear) {
    generationTierMax(regionKey, metric, onlyYear);
    return generationTierMaxMetaCache[generationTierMaxKey(regionKey, metric, onlyYear)];
  }

  const consumptionTierMaxCache = {};
  const consumptionTierMaxMetaCache = {};
  function consumptionTierMaxKey(regionKey, metric, detail, axis, onlyYear) {
    return [tierScopeKey(regionKey, metric), metric, detail, axis, onlyYear || "all"].join("|");
  }
  function consumptionTierMax(regionKey, metric, detail, axis, onlyYear) {
    const cacheKey = consumptionTierMaxKey(regionKey, metric, detail, axis, onlyYear);
    if (consumptionTierMaxCache[cacheKey] !== undefined) return consumptionTierMaxCache[cacheKey];
    const cats = consumptionCategories(detail, axis);
    const years = onlyYear ? [onlyYear] : energyConsumptionYears();
    const t = newExtentTracker();
    for (const r of tierScopeRegions(regionKey, metric)) {
      for (const year of years) {
        if (!energyConsumption(r, year)) continue;
        for (const c of cats) {
          const v = consumptionValue(r, year, c.key, detail, metric, axis);
          if (v !== null) trackMax(t, v, { region: r, year: year, category: c.label, value: v });
        }
      }
    }
    consumptionTierMaxMetaCache[cacheKey] = t.maxSetter;
    return (consumptionTierMaxCache[cacheKey] = t.max || 1);
  }
  // Which (region, year, category) currently sets consumptionTierMax — see describeSetter/the
  // consumption chart's dynamicIntro.
  function consumptionTierMaxSetter(regionKey, metric, detail, axis, onlyYear) {
    consumptionTierMax(regionKey, metric, detail, axis, onlyYear);
    return consumptionTierMaxMetaCache[consumptionTierMaxKey(regionKey, metric, detail, axis, onlyYear)];
  }

  // Sector chart's bars diverge from a centre zero line (LULUCF usually runs negative), so its
  // fixed-scale maximum is the largest *magnitude* seen either side of zero, not a plain max — the
  // same idea as generationTierMax/consumptionTierMax above (including the onlyYear parameter for
  // the same latest-view-vs-historical-view reason). Also scans *both* GWP horizons rather than
  // just the active one: unlike region tier (a population artifact per-person washes out — see
  // tierScopeKey), a horizon switch is a real change to the underlying numbers, but sharing one
  // range across both means flipping the 100/20-year toggle for a single region doesn't rescale
  // the axis, making that comparison legible too — auto scale is still there for whichever horizon
  // ends up looking compressed. The site only bakes in sub-sector detail for the latest two years
  // (DATA.subsector_detail_latest_year has no history) regardless of onlyYear, since there's
  // nothing else to scan.
  const sectorTierMaxCache = {};
  const sectorTierMaxMetaCache = {};
  function sectorTierMaxKey(regionKey, metric, detail, onlyYear) {
    return [tierScopeKey(regionKey, metric), currentSectorView, metric, detail, onlyYear || "all"].join("|");
  }
  function sectorTierMax(regionKey, metric, detail, onlyYear) {
    const cacheKey = sectorTierMaxKey(regionKey, metric, detail, onlyYear);
    if (sectorTierMaxCache[cacheKey] !== undefined) return sectorTierMaxCache[cacheKey];
    const regions = tierScopeRegions(regionKey, metric);
    const t = newExtentTracker();
    for (const horizon of ["gwp100", "gwp20"]) {
      withHorizon(horizon, () => {
        if (detail) {
          const ly = latestYear();
          for (const r of regions) {
            for (const sector of sectorCategories()) {
              for (const row of sectorSubrowsFor(r, ly, sector, metric)) {
                const abs = Math.abs(row.value);
                trackMax(t, abs, { region: r, year: ly, category: row.name, value: row.value, horizon: horizon });
              }
            }
          }
        } else {
          const years = onlyYear ? [onlyYear] : DATA.meta.years;
          for (const r of regions) {
            for (const year of years) {
              for (const sector of sectorCategories()) {
                const raw = sectorMetricValue(r, year, sector, metric);
                trackMax(t, Math.abs(raw), { region: r, year: year, category: sector, value: raw, horizon: horizon });
              }
            }
          }
        }
      });
    }
    sectorTierMaxMetaCache[cacheKey] = t.maxSetter;
    return (sectorTierMaxCache[cacheKey] = t.max || 1);
  }
  // Which (region, year, sector[, horizon]) currently sets sectorTierMax's symmetric magnitude —
  // see describeSetter/the sector chart's dynamicIntro.
  function sectorTierMaxSetter(regionKey, metric, detail, onlyYear) {
    sectorTierMax(regionKey, metric, detail, onlyYear);
    return sectorTierMaxMetaCache[sectorTierMaxKey(regionKey, metric, detail, onlyYear)];
  }

  // The historical (line) chart's fixed-scale axis needs the tier's actual positive and negative
  // extents separately, not a symmetric ±sectorTierMax — a line chart's vertical position isn't a
  // left/right length comparison the way the diverging bar chart's is, so there's no need to waste
  // axis space forcing the negative side to match whatever the largest *positive* sector happens
  // to be somewhere in the tier (this was a real bug: LULUCF's actual negative range is far
  // smaller than some other sector's positive peak, so the symmetric version left a large blank
  // band below zero on every region's chart). Only used by the historical view, so always scans
  // every year — no onlyYear parameter needed here.
  const sectorTierRangeCache = {};
  const sectorTierRangeMetaCache = {};
  function sectorTierRangeKey(regionKey, metric) {
    return [tierScopeKey(regionKey, metric), currentSectorView, metric].join("|");
  }
  function sectorTierRange(regionKey, metric) {
    const cacheKey = sectorTierRangeKey(regionKey, metric);
    if (sectorTierRangeCache[cacheKey] !== undefined) return sectorTierRangeCache[cacheKey];
    const regions = tierScopeRegions(regionKey, metric);
    const t = newExtentTracker();
    for (const horizon of ["gwp100", "gwp20"]) {
      withHorizon(horizon, () => {
        for (const r of regions) {
          for (const year of DATA.meta.years) {
            for (const sector of sectorCategories()) {
              const v = sectorMetricValue(r, year, sector, metric);
              const setter = { region: r, year: year, category: sector, value: v, horizon: horizon };
              trackMax(t, v, setter);
              trackMin(t, v, setter);
            }
          }
        }
      });
    }
    sectorTierRangeMetaCache[cacheKey] = { maxSetter: t.maxSetter, minSetter: t.minSetter };
    return (sectorTierRangeCache[cacheKey] = { max: t.max || 1, min: t.min });
  }
  // Which (region, year, sector, horizon) currently sets sectorTierRange's ceiling/floor — see
  // describeSetter/the sector chart's dynamicIntro.
  function sectorTierRangeSetter(regionKey, metric) {
    sectorTierRange(regionKey, metric);
    return sectorTierRangeMetaCache[sectorTierRangeKey(regionKey, metric)];
  }

  // Gases are never negative, so this is a plain max (no divergence to account for) — otherwise
  // the same idea as sectorTierMax above, including scanning both horizons and the onlyYear
  // dependence.
  const gasTierMaxCache = {};
  const gasTierMaxMetaCache = {};
  function gasTierMaxKey(regionKey, metric, onlyYear) {
    return [tierScopeKey(regionKey, metric), metric, onlyYear || "all"].join("|");
  }
  function gasTierMax(regionKey, metric, onlyYear) {
    const cacheKey = gasTierMaxKey(regionKey, metric, onlyYear);
    if (gasTierMaxCache[cacheKey] !== undefined) return gasTierMaxCache[cacheKey];
    const regions = tierScopeRegions(regionKey, metric);
    const years = onlyYear ? [onlyYear] : DATA.meta.years;
    const t = newExtentTracker();
    for (const horizon of ["gwp100", "gwp20"]) {
      withHorizon(horizon, () => {
        for (const r of regions) {
          for (const year of years) {
            for (const g of GAS_ORDER) {
              const v = gasMetricValue(r, year, g, metric);
              trackMax(t, v, { region: r, year: year, category: g, value: v, horizon: horizon });
            }
          }
        }
      });
    }
    gasTierMaxMetaCache[cacheKey] = t.maxSetter;
    return (gasTierMaxCache[cacheKey] = t.max || 1);
  }
  // Which (region, year, gas, horizon) currently sets gasTierMax — see describeSetter/the gas
  // chart's dynamicIntro.
  function gasTierMaxSetter(regionKey, metric, onlyYear) {
    gasTierMax(regionKey, metric, onlyYear);
    return gasTierMaxMetaCache[gasTierMaxKey(regionKey, metric, onlyYear)];
  }

  // The trend chart isn't tier-scoped like the charts above — a "context" view can show a
  // district alongside its own unitary and Hampshire and the Solent on one chart, spanning three
  // tiers at once, so "one shared scale per tier" has no single tier to anchor to. Its "fixed"
  // scale is instead one true maximum across every one of the 20 regions (for whichever years
  // onlyYear selects — see generationTierMax above for why the latest and historical views use
  // different scopes), which is what fixes the original reported bug: without scanning across all
  // 20 regions, switching the selected region (e.g. New Forest to Winchester) changed the axis to
  // fit whichever 2-3 regions happened to be on screen, so Hampshire and the Solent's bar/line —
  // present in *every* context view, at the same real value each time — visibly changed size
  // purely because the denominator moved, even though nothing about Hampshire and the Solent
  // itself had changed.
  const trendGlobalMaxCache = {};
  const trendGlobalMaxMetaCache = {};
  // withFootprint also scans every region's estimated footprint (100-year only, the one horizon it
  // exists on), so ticking that box raises the fixed axis to fit it rather than clipping the line.
  function trendGlobalMaxKey(metric, onlyYear, withFootprint) {
    return [metric, onlyYear || "all", withFootprint ? "fp" : ""].join("|");
  }
  function trendGlobalMax(metric, onlyYear, withFootprint) {
    const cacheKey = trendGlobalMaxKey(metric, onlyYear, withFootprint);
    if (trendGlobalMaxCache[cacheKey] !== undefined) return trendGlobalMaxCache[cacheKey];
    const years = onlyYear ? [onlyYear] : DATA.meta.years;
    const t = newExtentTracker();
    for (const horizon of ["gwp100", "gwp20"]) {
      withHorizon(horizon, () => {
        for (const r of REGIONS) {
          for (const year of years) {
            const v = regionMetricValue(r.key, year, metric);
            trackMax(t, v, { region: r.key, year: year, category: null, value: v, horizon: horizon });
            if (withFootprint && horizon === "gwp100") {
              const fv = footprintValue(r.key, year, metric);
              if (fv !== null) trackMax(t, fv, { region: r.key, year: year, category: "estimated consumption footprint", value: fv, horizon: horizon });
            }
          }
        }
      });
    }
    trendGlobalMaxMetaCache[cacheKey] = t.maxSetter;
    return (trendGlobalMaxCache[cacheKey] = t.max || 1);
  }
  // Which (region, year, horizon) currently sets trendGlobalMax — see describeSetter/the trend
  // chart's dynamicIntro. Has no `category` (a region's whole-area total, not split further), so
  // describeSetter's "region's X in year" phrasing is built with a plain "figure" placeholder.
  function trendGlobalMaxSetter(metric, onlyYear, withFootprint) {
    trendGlobalMax(metric, onlyYear, withFootprint);
    return trendGlobalMaxMetaCache[trendGlobalMaxKey(metric, onlyYear, withFootprint)];
  }

  // ---------------- estimated consumption footprint ----------------
  // DESNZ's local figures are territorial only. The trend chart can add an estimate of each area's
  // consumption-based footprint (including imports, excluding exports) by multiplying its
  // territorial figure by that year's UK-wide ratio: UK consumption-based emissions (DEFRA/University
  // of Leeds) ÷ the sum of every UK local authority's territorial emissions (see data/process.py).
  // Null for years DEFRA doesn't cover yet, so the line stops there rather than carrying a stale
  // ratio forward.
  function ukFootprintRatio(year) {
    const fp = DATA.meta.uk_footprint;
    const entry = fp && fp.years[year];
    return entry ? entry.ratio : null;
  }

  function footprintLatestYear() {
    const fp = DATA.meta.uk_footprint;
    const years = fp ? Object.keys(fp.years).map(Number) : [];
    return years.length ? Math.max(...years) : null;
  }

  // Historical view only: a single latest-year bar can't show it, since DEFRA's latest year lags
  // DESNZ's. 100-year horizon only: DEFRA publishes no 20-year figures, and applying a 100-year
  // ratio to 20-year territorial figures would mix the two bases.
  // DEFRA publishes the footprint on the 100-year basis only.
  function footprintAvailable() {
    return !!DATA.meta.uk_footprint && currentView === "historical" && currentHorizon === "gwp100";
  }

  // The year the % change view compares with: the first year for the historical lines, the year
  // before for the latest-year bars.
  function pctChangeBaseYear() {
    const years = DATA.meta.years;
    return currentView === "historical" ? years[0] : years[years.length - 2];
  }

  // Ticks or unticks a chart's option, and hides it when it can't be used with the current settings
  // (the element around it is named after it). A greyed-out box only invites the question why.
  function showOption(id, checked, available) {
    const box = document.getElementById(id);
    box.checked = checked && available;
    box.disabled = !available;
    document.getElementById(id + "-group").classList.toggle("is-hidden", !available);
  }

  function footprintActive() {
    return footprintPref && footprintAvailable();
  }

  function footprintValue(regionKey, year, metric) {
    const ratio = ukFootprintRatio(year);
    return ratio === null ? null : regionMetricValue(regionKey, year, metric) * ratio;
  }

  // For the two derived electricity-split categories only, shows the actual calculation behind
  // the row's own value (total electricity consumed × that year's DUKES share) — the four
  // directly-measured DESNZ categories don't need this, since their tooltip value already *is*
  // the published figure, not something calculated from another number on screen.
  // How a year's electricity was split by source: the total, and each source's share nationally.
  function electricitySplit(regionKey, year, metric) {
    const c = energyConsumption(regionKey, year);
    const mix = dukesElectricityMix()[year];
    if (!c || !mix) return null;
    return {
      total: metric === "total" ? c.fuels_ktoe.Electricity : c.fuels_ktoe.Electricity / regionPopulation(regionKey, year),
      fossilPct: mix.fossilPct, greenPct: mix.greenPct
    };
  }

  function ttElectricitySplitCalc(tt, regionKey, year, categoryKey, metric, unit) {
    if (categoryKey !== "Fossil fuel electricity" && categoryKey !== "Renewable electricity") return;
    const split = electricitySplit(regionKey, year, metric);
    if (!split) return;
    ttSubRow(tt, "Total electricity", fmtConsumptionMetric(metric, unit, split.total) + " " + consumptionUnitLabel(metric, unit), true);
    ttSubRow(tt, "× DUKES " + year + " share", fmtRatioPct(categoryKey === "Fossil fuel electricity" ? split.fossilPct : split.greenPct), false, true);
  }

  // Constituent fuel breakdown for a "simple" group (e.g. "Fossil fuels" -> Coal, Manufactured
  // fuels, Petroleum, Gas, Fossil fuel electricity), sorted by magnitude — shown in each bar's
  // hover, the same breakdown "Show all fuel types" renders as its own rows.
  function fuelSimpleBreakdown(regionKey, year, groupKey, metric) {
    const constituents = FUEL_SIMPLE_GROUPS[groupKey];
    if (!constituents || constituents.length <= 1) return null;
    const c = energyConsumption(regionKey, year);
    if (!c) return null;
    const pop = regionPopulation(regionKey, year);
    return constituents.map(f => {
      const raw = consumptionFuelKtoe(c, year, f);
      return { name: FUEL_LABEL[f], value: metric === "total" ? raw : raw / pop };
    }).sort((a, b) => b.value - a.value);
  }

  // Renewable generation as a % of local electricity demand — not the same as "how much of
  // this area's electricity is renewable", since the grid means generation isn't necessarily
  // consumed where it's produced (see the generation-chart info modal). Null if either figure is
  // missing for that year (consumption data starts 2005, generation data starts 2014). This
  // ratio is metric-invariant (population cancels top and bottom), so it's always computed from
  // raw totals regardless of currentMetric.
  function energyGenerationShareOfDemand(regionKey, year) {
    const gen = energyGeneration(regionKey, year);
    const con = energyConsumption(regionKey, year);
    if (!gen || !con) return null;
    return (gen.total_mwh / con.electricity_consumption_mwh) * 100;
  }

  // ---------------- trend chart (historical line / latest bar) ----------------

  // Hampshire (the county) is a region in its own right but not a hub in the hierarchy above: its 11
  // districts' parents are the proposed unitaries. Its constituents are still those districts.
  function comparingDistricts() {
    return REGION_BY_KEY[currentRegion].group === "county" && activeCompareMode() === "constituents";
  }

  // 11 lines on the historical chart would be unreadable, so the county's are latest-year only.
  function constituentsAvailable() {
    return REGION_BY_KEY[currentRegion].group !== "county" || currentView === "latest";
  }

  function activeCompareMode() {
    return constituentsAvailable() ? compareMode : "context";
  }

  // The region whose constituents are compared: the county itself, else the nearest hub.
  function constituentsParent() {
    return REGION_BY_KEY[currentRegion].group === "county" ? currentRegion : nearestHub(currentRegion);
  }

  function constituentKeys() {
    return REGION_BY_KEY[currentRegion].group === "county"
      ? REGIONS.filter(r => r.group === "historic-district").map(r => r.key)
      : regionChildren(constituentsParent());
  }

  // What ticking the comparison box shows, in words: used for its label and the chart's title.
  function constituentsName() {
    const parent = constituentsParent();
    if (REGION_BY_KEY[parent].group === "county") return "Hampshire's 11 districts";
    return (REGION_BY_KEY[parent].group === "aggregate" ? "unitaries in " : "councils in ") + REGION_LABEL[parent];
  }

  // Which regions the top chart plots: in "context" mode, the selected region and its ancestors
  // up to Hampshire and the Solent (self first); in "constituents" mode, all siblings at the
  // nearest level with children (see nearestHub()) — e.g. all current districts within the
  // selected region's unitary, or all unitaries within Hampshire and the Solent — or, for
  // Hampshire (the county), its 11 districts.
  function contextRegionKeys() {
    return activeCompareMode() === "constituents" ? constituentKeys() : regionAncestors(currentRegion);
  }

  // Prefix of the same slot order already validated (dataviz skill's palette validator) for
  // SECTOR_ORDER's 8-category fixed-order chart — a prefix of an adjacency-safe sequence is
  // still adjacency-safe, and this only ever needs up to 5 (Hampshire and the Solent's 5
  // constituent unitaries, the largest sibling group in the hierarchy).
  const CONSTITUENT_SLOT_ORDER = [1, 2, 3, 4, 5, 6, 7, 8];

  // Colour by role, not by fixed per-region identity — with 20 regions and 8 slots, identity
  // colour isn't possible, and isn't needed since at most ~5 regions render together. In
  // "context" mode: the selected region is always blue (slot 1, "you are here"), an intermediate
  // parent (if shown) is always green (slot 6), Hampshire and the Solent is always violet
  // (slot 7) — same visual language regardless of which specific region is selected. In
  // "constituents" mode, the originally-selected region keeps its "you are here" blue if it's
  // one of the siblings shown; everyone else cycles through the remaining validated slots. The
  // county's 11 districts outnumber the slots, so they share one colour: each bar is labelled.
  function contextRegionColors(keys) {
    if (comparingDistricts()) return keys.map(() => seriesColor(1));
    if (activeCompareMode() === "context") {
      return keys.map((key, i) => {
        if (key === "hampshire-solent") return seriesColor(7);
        return seriesColor(i === 0 ? 1 : 6);
      });
    }
    const selfIdx = keys.indexOf(currentRegion);
    const slotOrder = selfIdx >= 0 ? CONSTITUENT_SLOT_ORDER.filter(s => s !== 1) : CONSTITUENT_SLOT_ORDER;
    let cursor = 0;
    return keys.map((key, i) => (i === selfIdx ? seriesColor(1) : seriesColor(slotOrder[cursor++])));
  }

  // The regions the top chart should render right now, in display order, with colour attached.
  function contextRegions() {
    const keys = contextRegionKeys();
    const colors = contextRegionColors(keys);
    return keys.map((key, i) => ({ ...REGION_BY_KEY[key], color: colors[i] }));
  }

  // How much of a region's fall since the first year came from electricity, i.e. mostly from the
  // national grid getting cleaner rather than from anything done locally. Always on totals, not
  // per person: population growth would otherwise blur how the fall divides up.
  function updateTrendFallNote(regionKey) {
    const y0 = DATA.meta.years[0], y1 = latestYear();
    const first = yearData(regionKey, y0), last = yearData(regionKey, y1);
    const fall = first.total_kt_co2e - last.total_kt_co2e;
    const elecFall = first.fuels_kt_co2e.Electricity - last.fuels_kt_co2e.Electricity;
    trendFallNoteText = "";
    trendElectricityUseText = "";
    // The sentences below only make sense for a fall that electricity contributed to. True of
    // every region today; if new data ever breaks it, say nothing rather than something wrong.
    if (fall <= 0 || elecFall <= 0 || elecFall > fall) return;

    const pct = n => Math.round(n * 100) + "%";
    const restFirst = first.total_kt_co2e - first.fuels_kt_co2e.Electricity;
    const restLast = last.total_kt_co2e - last.fuels_kt_co2e.Electricity;
    trendFallNoteText = "In " + REGION_LABEL[regionKey] + ", emissions fell " + pct(fall / first.total_kt_co2e) +
      " from " + y0 + " to " + y1 + ". Electricity accounts for " + pct(elecFall / fall) +
      " of that fall, as coal power stations closed nationally and renewables grew. Emissions from everything else fell " +
      pct(1 - restLast / restFirst) + ". Electricity is now only " + pct(last.fuels_kt_co2e.Electricity / last.total_kt_co2e) +
      " of the total, so it can't deliver another fall on that scale.";

    const use0 = energyConsumption(regionKey, y0), use1 = energyConsumption(regionKey, y1);
    if (!use0 || !use1) return;
    const useChange = use1.electricity_consumption_mwh / use0.electricity_consumption_mwh - 1;
    trendElectricityUseText = "From " + y0 + " to " + y1 + ", emissions from electricity used in " + REGION_LABEL[regionKey] +
      " fell " + pct(elecFall / first.fuels_kt_co2e.Electricity) + ", while the amount of electricity used " +
      (useChange < 0 ? "fell " : "rose ") + pct(Math.abs(useChange)) + ". Most of the difference is cleaner generation.";
  }

  function buildTrendChart() {
    const container = document.getElementById("trend-chart");
    clearNode(container);

    const metric = currentMetric;
    const view = currentView;
    const years = DATA.meta.years;
    const ly = latestYear();

    const pctChange = showChange;
    const metricLabel = pctChange
      ? "% change in " + (metric === "total" ? "total emissions" : "emissions per person")
      : (metric === "total" ? "Total emissions" : "Emissions per person");
    const modeSuffix = activeCompareMode() === "constituents" ? " — " + constituentsName() : "";
    document.getElementById("trend-chart-title").textContent =
      metricLabel + ", " + (view === "historical" ? (years[0] + "–" + ly) : pctChange ? (pctChangeBaseYear() + "–" + ly) : ly) + horizonTitleSuffix() + modeSuffix;

    showOption("compare-constituents-toggle", compareMode === "constituents", constituentsAvailable());
    document.getElementById("compare-constituents-toggle-text").textContent = "Compare " + constituentsName();
    showOption("footprint-toggle", footprintPref, footprintAvailable());
    document.getElementById("trend-options-row").classList.toggle("is-hidden", !constituentsAvailable() && !footprintAvailable());
    updateTrendFallNote(currentRegion);

    const trendValueFmt = v => fmtValue(metric, v) + " " + unitLabel(metric);
    const trendSetter = view === "historical" ? trendGlobalMaxSetter(metric, null, footprintActive()) : trendGlobalMaxSetter(metric, ly);
    trendScaleNoteText = pctChange && view === "latest"
      ? "In the % change view, the fixed axis fits the biggest rise and fall among all 20 regions on either time horizon, and auto fits only the areas shown."
      : pctChange
      ? "The % change view always runs down to −100%, under either scale setting, so regions are directly comparable."
      : comparingDistricts()
      ? "With Hampshire's 11 districts shown, the axis fits the largest of them under either scale setting, since a scale that also fitted the larger regions would flatten their bars."
      : trendSetter
      ? "Currently set by " + describeSetter(trendSetter, trendValueFmt) + "."
      : "";

    if (view === "historical") {
      buildTrendChartHistorical(container, years, metric);
    } else if (pctChange) {
      buildTrendChartLatestChange(container, ly, metric);
    } else if (comparingDistricts()) {
      buildTrendChartDistricts(container, ly, metric);
    } else {
      buildTrendChartLatest(container, ly, metric);
    }
    labelTable("trend");
  }

  // Target years shown on the historical trend chart. Both are "reach ~zero by year Y"
  // targets, so — unlike the CCC's percentage-vs-1990 pathway, which DESNZ's LA data (starts
  // 2005) can't express exactly — they need no baseline figure to plot.
  const TARGET_NET_ZERO_YEAR = 2050; // Hampshire County Council area target, aligned to UK Gov's legally-binding Climate Change Act target
  const TARGET_WCC_YEAR = 2030; // Winchester City Council's own district-wide carbon-neutral target — more ambitious than, and specific to, Winchester alone
  // No other region has a published net-zero date of its own yet, so every region but Winchester
  // falls back to the shared HCC/UK Gov 2050 goal; only Winchester's own dashed pathway targets
  // its own, earlier, date.
  const REGION_TARGET_YEAR = { winchester: TARGET_WCC_YEAR };

  function buildTrendChartHistorical(container, years, metric) {
    const showFootprint = footprintActive();
    // In % change mode `values` holds each year's change from the region's own first-year figure,
    // so every line starts at 0 and net zero is -100. `actual` always keeps the emissions
    // themselves, for the tooltip. The footprint works the same way, from its own first-year
    // figure: `footprint` is what's plotted, `footprintActual` the emissions.
    const pctChange = showChange;
    const floorVal = pctChange ? -100 : 0;
    const pctFromFirst = arr => arr.map(v => (v === null ? null : (v / arr[0] - 1) * 100));
    const series = contextRegions().map(r => {
      const actual = years.map(y => regionMetricValue(r.key, y, metric));
      const footprintActual = showFootprint ? years.map(y => footprintValue(r.key, y, metric)) : null;
      return {
        key: r.key,
        label: r.label,
        color: r.color,
        targetYear: REGION_TARGET_YEAR[r.key] || TARGET_NET_ZERO_YEAR,
        actual: actual,
        values: pctChange ? pctFromFirst(actual) : actual,
        footprintActual: footprintActual,
        footprint: footprintActual && pctChange ? pctFromFirst(footprintActual) : footprintActual
      };
    });
    // The UK as a grey reference line. Not on plain totals, where it would flatten every region;
    // % change is comparable whatever the size, so it shows there on either metric. No net-zero
    // pathway or footprint: it's a benchmark, not another region to track.
    if (pctChange || metric === "per_capita") {
      const actual = years.map(y => regionMetricValue(UK_KEY, y, metric));
      series.push({
        key: UK_KEY,
        isReference: true,
        label: metric === "per_capita" ? "UK average" : "UK",
        color: cssVar("--text-muted"),
        actual: actual,
        values: pctChange ? pctFromFirst(actual) : actual,
        footprint: null
      });
    }

    const lastActualYear = years[years.length - 1];
    const chartMinYear = years[0];
    const chartMaxYear = TARGET_NET_ZERO_YEAR;

    // Straight-line "required" trajectory from each region's latest actual value to zero at
    // *its own* net-zero target year (Winchester: 2030; others: 2050) — not a modelled
    // decarbonisation pathway (real ones are rarely linear), just the simplest honest read of
    // the average pace still needed from here. Flat at zero past a region's own target, rather
    // than continuing to fall, since "required pace" has no meaning once the goal is met.
    function valueAtYear(s, year) {
      if (year <= lastActualYear) {
        const idx = years.indexOf(year);
        return idx >= 0 ? s.values[idx] : null;
      }
      if (s.isReference) return null;
      if (year >= s.targetYear) return floorVal;
      const lastVal = s.values[s.values.length - 1];
      const t = (year - lastActualYear) / (s.targetYear - lastActualYear);
      return Math.max(floorVal, lastVal + (floorVal - lastVal) * t);
    }

    const W = chartWidth(container), narrow = W < NARROW_CHART, H = 320;
    const M = { top: 20, right: narrow ? 16 : 30, bottom: 32, left: narrow ? 46 : 56 };
    const plotW = W - M.left - M.right;
    const plotH = H - M.top - M.bottom;

    const lastText = v => (pctChange ? fmtPct(v) : fmtValue(metric, v) + " " + unitLabel(metric));
    const svg = createChartSvg(container, W, H, "Line chart. From " + chartMinYear + " to " + lastActualYear + ": " +
      series.map(s => s.label + (pctChange ? " changed by " : " went from " + lastText(s.values[0]) + " to ") + lastText(s.values[s.values.length - 1])).join("; ") +
      ". Dashed lines show the pace needed to reach net zero" + (showFootprint ? ", and each area's estimated consumption footprint" : "") + ".");

    const autoMax = Math.max(...series.flatMap(s => s.values.concat((s.footprint || []).filter(v => v !== null))));
    // The % axis has a little headroom above 0, as some regions rose slightly before falling. It's
    // the same for every region, with more room when the footprint is on, as that rose further.
    const maxVal = pctChange
      ? Math.max(showFootprint ? 10 : 5, autoMax * 1.08)
      : (currentScaleMode === "fixed" ? trendGlobalMax(metric, null, showFootprint) : autoMax) * 1.08;
    const xScale = year => M.left + ((year - chartMinYear) / (chartMaxYear - chartMinYear)) * plotW;
    const yScale = v => M.top + plotH - ((v - floorVal) / (maxVal - floorVal)) * plotH;

    // gridlines + y ticks
    const yTicks = 5;
    for (let t = 0; t <= yTicks; t++) {
      const val = pctChange ? -100 + 20 * t : (maxVal / yTicks) * t;
      const yy = yScale(val);
      el("line", { x1: M.left, x2: M.left + plotW, y1: yy, y2: yy, stroke: cssVar("--gridline"), "stroke-width": "1" }, svg);
      const txt = el("text", { x: M.left - 8, y: yy + 4, "text-anchor": "end", fill: cssVar("--text-muted"), "font-size": "11" }, svg);
      txt.textContent = pctChange ? val + "%" : fmtAxisValue(metric, val);
    }

    // x ticks
    const xTickYears = W < 270 ? [chartMinYear, lastActualYear, TARGET_NET_ZERO_YEAR]
      : [chartMinYear, 2015, lastActualYear, TARGET_WCC_YEAR, 2040, TARGET_NET_ZERO_YEAR];
    xTickYears.forEach(year => {
      const xx = xScale(year);
      const txt = el("text", { x: xx, y: M.top + plotH + 20, "text-anchor": "middle", fill: cssVar("--text-muted"), "font-size": "11" }, svg);
      txt.textContent = year;
    });

    el("line", { x1: M.left, x2: M.left + plotW, y1: M.top + plotH, y2: M.top + plotH, stroke: cssVar("--baseline"), "stroke-width": "1" }, svg);

    // Estimated footprint: same colour as its region's solid line, longer dashes than the faint
    // net-zero pathway (3,3 at 0.3 opacity) and much stronger, so the two dashed styles can't be
    // confused. Drawn first so every solid territorial line sits on top of it.
    if (showFootprint) {
      series.filter(s => s.footprint).forEach(s => {
        let d = "";
        let pen = "M";
        years.forEach((y, i) => {
          const v = s.footprint[i];
          if (v === null) { pen = "M"; return; }
          d += pen + xScale(y).toFixed(1) + "," + yScale(v).toFixed(1) + " ";
          pen = "L";
        });
        if (d) el("path", { class: "footprint-line", d: d, fill: "none", stroke: s.color, "stroke-width": "1.75", "stroke-dasharray": "6,4", opacity: "0.85", "stroke-linejoin": "round" }, svg);
      });
    }

    series.forEach(s => {
      let d = "";
      years.forEach((y, i) => { d += (i === 0 ? "M" : "L") + xScale(y).toFixed(1) + "," + yScale(s.values[i]).toFixed(1) + " "; });
      const path = el("path", { d: d, fill: "none", stroke: s.color, "stroke-width": "2", "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
      if (s.isReference) path.setAttribute("class", "uk-reference");
      const lastX = xScale(lastActualYear), lastY = yScale(s.values[s.values.length - 1]);
      el("circle", { cx: lastX, cy: lastY, r: "5", fill: s.color, stroke: cssVar("--surface-1"), "stroke-width": "2" }, svg);
      if (s.isReference) return;

      // dashed "required pathway" continuation, to this region's own target year — kept light
      // (low opacity, thin, tight dashes) so it reads as a background guide, not a fourth data
      // line competing with the actual (solid, full-weight) trend lines above it.
      el("line", {
        x1: lastX, y1: lastY, x2: xScale(s.targetYear), y2: yScale(floorVal),
        stroke: s.color, "stroke-width": "1.5", "stroke-dasharray": "3,3", opacity: "0.3"
      }, svg);
    });

    // Net-zero target markers — one per distinct target year in use (2030 for Winchester's own
    // WCC target, 2050 for the shared HCC/UK Gov target the other two regions fall back to).
    // Single-line labels (not name+sub-label stacked) to keep this corner of the chart calm.
    const NET_ZERO_MARKERS = [
      { year: TARGET_WCC_YEAR, label: narrow ? "Net zero: WCC" : "2030: Net zero — WCC (Winchester)", rise: narrow ? 26 : 10 },
      { year: TARGET_NET_ZERO_YEAR, label: narrow ? "Net zero: HCC & UK Gov" : "2050: Net zero — HCC & UK Gov", rise: 10 }
    ];
    const nzLabelEls = NET_ZERO_MARKERS.map(m => {
      const nzX = xScale(m.year), nzY = yScale(floorVal);
      el("circle", { cx: nzX, cy: nzY, r: "4", fill: cssVar("--text-muted") }, svg);
      const nzLabel = el("text", { x: nzX - 8, y: nzY - m.rise, "text-anchor": "end", "font-size": "10.5", "font-weight": "700", fill: cssVar("--text-secondary") }, svg);
      nzLabel.textContent = m.label;
      return nzLabel;
    });

    // End-of-line labels: the region's name and latest figure, at the latest actual year. Pushed
    // apart where series end close together, with a line in the series' colour back to its own end
    // point, and wrapped where a narrow chart leaves too little room beside it.
    const labelX = xScale(lastActualYear);
    const labelLineH = 15;
    const endLabels = series.map(s => {
      const lastVal = s.values[s.values.length - 1];
      const value = pctChange ? fmtPct(lastVal) : fmtAxisValue(metric, lastVal) + unitShort(metric);
      const room = W - labelX - 20;
      const lines = narrow ? wrapText(s.label, room, 13) : [s.label];
      const valueBelow = narrow && textWidth(lines[lines.length - 1] + "  " + value, 13) > room;
      const lineY = yScale(lastVal);
      return { color: s.color, lines: lines, value: value, valueBelow: valueBelow, lineY: lineY, y: lineY,
        h: (lines.length + (valueBelow ? 1 : 0)) * labelLineH + 3 };
    });
    const endLabelEls = spreadLabels(endLabels, 4, yScale(floorVal) - (narrow ? 38 : 0)).map(item => {
      const lineCount = item.lines.length + (item.valueBelow ? 1 : 0);
      if (Math.abs(item.y - item.lineY) > 4) {
        el("path", { class: "label-leader", d: "M" + (labelX + 5) + "," + item.lineY + " L" + (labelX + 13) + "," + item.y, fill: "none", stroke: item.color, "stroke-width": "1.5" }, svg);
      }
      // The surface-coloured edge keeps the text clear of the dashed lines running behind it.
      const text = drawTextLines(svg, item.lines, labelLineH, {
        x: labelX + 16, y: item.y - (lineCount - 1) * labelLineH / 2 + 4, "font-size": "12", "font-weight": "700", fill: cssVar("--text-primary"),
        stroke: cssVar("--surface-1"), "stroke-width": "3", "stroke-linejoin": "round", "paint-order": "stroke"
      });
      const value = el("tspan", { fill: cssVar("--text-secondary"), "font-weight": "500" }, text);
      if (item.valueBelow) { value.setAttribute("x", labelX + 16); value.setAttribute("dy", labelLineH); }
      value.textContent = (item.valueBelow ? "" : "  ") + item.value;
      return text;
    });

    // A net-zero marker's label can land right on top of a region's own end-of-line label —
    // guaranteed for Winchester, whose 2030 target sits close in x to its 2024 data point, and
    // whose total emissions are small enough to keep both labels pinned near the zero baseline.
    // getBBox() gives the actual rendered box (no font-metric guessing needed, since both sets
    // of labels are already in the DOM), so nudge a colliding marker label up and clear of
    // whichever end-of-line label(s) it overlaps. Re-measures after each nudge (rather than
    // computing one offset up front) since clearing one label can push it straight into
    // another one stacked above it.
    nzLabelEls.forEach(nzEl => {
      for (let pass = 0; pass < 6; pass++) {
        let moved = false;
        endLabelEls.forEach(endEl => {
          const nzBox = nzEl.getBBox();
          const endBox = endEl.getBBox();
          const overlapsX = nzBox.x < endBox.x + endBox.width && nzBox.x + nzBox.width > endBox.x;
          const overlapsY = nzBox.y < endBox.y + endBox.height && nzBox.y + nzBox.height > endBox.y;
          if (overlapsX && overlapsY) {
            const currentY = parseFloat(nzEl.getAttribute("y"));
            const shift = endBox.y - (nzBox.y + nzBox.height) - 4;
            nzEl.setAttribute("y", currentY + shift);
            moved = true;
          }
        });
        if (!moved) break;
      }
    });

    // crosshair + hover — works across the whole 2005-2050 range; years beyond the latest
    // actual figure show the interpolated pathway value instead of real data.
    const crosshair = el("line", { x1: 0, x2: 0, y1: M.top, y2: M.top + plotH, stroke: cssVar("--text-muted"), "stroke-width": "1", opacity: "0" }, svg);
    const hitRect = el("rect", { x: M.left, y: M.top, width: plotW, height: plotH, fill: "transparent" }, svg);

    // Opens straight below the pointer, so moving down onto it doesn't change the year.
    const hideCrosshair = () => crosshair.setAttribute("opacity", "0");
    onHover(hitRect, (ev) => {
      const rect = svg.getBoundingClientRect();
      const scaleX = W / rect.width;
      const localX = (ev.clientX - rect.left) * scaleX;
      const yearFloat = chartMinYear + ((localX - M.left) / plotW) * (chartMaxYear - chartMinYear);
      const year = Math.round(Math.max(chartMinYear, Math.min(chartMaxYear, yearFloat)));
      const xx = xScale(year);
      const isFuture = year > lastActualYear;
      crosshair.setAttribute("x1", xx); crosshair.setAttribute("x2", xx);
      const idx = years.indexOf(year);
      showTooltip(ev, (tt) => {
        ttTitle(tt, String(year) + (isFuture ? " — required pathway" : ""));
        series.forEach(s => {
          const val = valueAtYear(s, year);
          if (val === null) return;
          let text;
          if (pctChange) {
            const actual = s.actual[0] * (1 + val / 100);
            text = fmtPct(val) + " since " + chartMinYear + " (" + fmtValue(metric, actual) + " " + unitShort(metric) + ")";
          } else {
            text = fmtValue(metric, val) + " " + unitShort(metric);
          }
          if (!pctChange && !isFuture && idx > 0) {
            text += " (" + fmtPct((val - s.values[idx - 1]) / s.values[idx - 1] * 100) + " vs " + years[idx - 1] + ")";
          }
          ttRow(tt, s.color, s.label, text);
          const fv = s.footprint && idx >= 0 ? s.footprint[idx] : null;
          if (fv !== null) {
            const emissions = fmtValue(metric, s.footprintActual[idx]) + " " + unitShort(metric);
            ttSubRow(tt, "Consumption footprint (est.)", pctChange
              ? fmtPct(fv) + " (" + emissions + ")"
              : emissions + " (× " + ukFootprintRatio(year).toFixed(2) + ")", false, metric !== "per_capita");
          }
          if (!s.isReference) ttPopulationRow(tt, s.key, year, metric, false, true);
        });
      }, -20, hideCrosshair);
      crosshair.setAttribute("opacity", "1");
    });

    // legend
    const legendWrap = document.createElement("div");
    legendWrap.className = "legend";
    series.forEach(s => {
      const item = legendItemLine(s.color, s.label);
      if (s.isReference) item.classList.add("is-reference");
      legendWrap.appendChild(item);
    });
    if (showFootprint) legendWrap.appendChild(legendItemDashed("Estimated consumption footprint, to " + footprintLatestYear()));
    container.appendChild(legendWrap);

    buildTrendTableHistorical(years, series, metric, valueAtYear);
  }

  function buildTrendChartLatest(container, ly, metric) {
    const py = DATA.meta.years[DATA.meta.years.length - 2];
    const regions = contextRegions();
    const values = regions.map(r => regionMetricValue(r.key, ly, metric));
    const prevValues = regions.map(r => regionMetricValue(r.key, py, metric));

    const W = chartWidth(container), H = 320;
    // The UK average, as a line across the bars. Per person only: on totals it would flatten them.
    const ukValue = metric === "per_capita" ? regionMetricValue(UK_KEY, ly, metric) : null;
    const axisMax = currentScaleMode === "fixed" ? trendGlobalMax(metric, ly) : Math.max(...values, ukValue || 0);
    if (W < NARROW_CHART) {
      const rows = regions.map(r => trendRow(r.key, r.label, r.color, ly, py, metric));
      if (ukValue !== null) rows.push(trendRow(UK_KEY, "UK average", cssVar("--text-muted"), ly, py, metric));
      buildTrendRows(container, rows, 0, axisMax, ly, metric);
      buildTrendTableLatest(ly, regions, values, metric, ukValue);
      return;
    }
    const M = { top: 20, right: ukValue === null ? 40 : 84, bottom: 40, left: 64 };
    const plotW = W - M.left - M.right;
    const plotH = H - M.top - M.bottom;

    const spoken = regions.map((r, i) => r.label + ": " + fmtValue(metric, values[i]) + " " + unitLabel(metric))
      .concat(ukValue === null ? [] : "UK average: " + fmtValue(metric, ukValue) + " " + unitLabel(metric));
    const svg = createChartSvg(container, W, H, "Bar chart. " + spoken.join("; ") + ".");

    const maxVal = axisMax * 1.2;
    const yScale = v => M.top + plotH - (v / maxVal) * plotH;

    const yTicks = 5;
    for (let t = 0; t <= yTicks; t++) {
      const val = (maxVal / yTicks) * t;
      const yy = yScale(val);
      el("line", { x1: M.left, x2: M.left + plotW, y1: yy, y2: yy, stroke: cssVar("--gridline"), "stroke-width": "1" }, svg);
      const txt = el("text", { x: M.left - 8, y: yy + 4, "text-anchor": "end", fill: cssVar("--text-muted"), "font-size": "11" }, svg);
      txt.textContent = fmtAxisValue(metric, val);
    }
    el("line", { x1: M.left, x2: M.left + plotW, y1: M.top + plotH, y2: M.top + plotH, stroke: cssVar("--baseline"), "stroke-width": "1" }, svg);

    const slotW = plotW / regions.length;
    const barW = Math.min(140, slotW * 0.5);
    const valueLabels = [];

    regions.forEach((r, i) => {
      const value = values[i];
      const cx = M.left + slotW * (i + 0.5);
      const barY = yScale(value);
      const barH = (M.top + plotH) - barY;

      const rect = el("rect", { x: cx - barW / 2, y: barY, width: barW, height: barH, rx: "6", fill: r.color }, svg);
      const valText = el("text", { x: cx, y: barY - 10, "text-anchor": "middle", "font-size": "13", "font-weight": "700", fill: cssVar("--text-primary") }, svg);
      valText.textContent = fmtAxisValue(metric, value) + " " + unitShort(metric);
      valueLabels.push(valText);

      const label = el("text", { x: cx, y: M.top + plotH + 24, "text-anchor": "middle", "font-size": "12.5", fill: cssVar("--text-secondary") }, svg);
      label.textContent = r.label;

      onBarHover(rect, rect, (tt) => {
        ttTitle(tt, r.label + " — " + ly);
        const prev = prevValues[i];
        const deltaText = " (" + fmtPct((value - prev) / prev * 100) + " vs " + py + ")";
        ttRow(tt, r.color, unitLabel(metric), fmtValue(metric, value) + deltaText);
        ttPopulationRow(tt, r.key, ly, metric, true);
      });
    });

    if (ukValue !== null) {
      const y = yScale(ukValue), x2 = M.left + plotW;
      // Surface-coloured edge under the grey, so the line shows on any bar colour.
      el("line", { x1: M.left, x2: x2, y1: y, y2: y, stroke: cssVar("--surface-1"), "stroke-width": "4", "pointer-events": "none" }, svg);
      el("line", { class: "uk-reference", x1: M.left, x2: x2, y1: y, y2: y, stroke: cssVar("--text-secondary"), "stroke-width": "2", "pointer-events": "none" }, svg);
      [["UK average", -2, "700"], [fmtAxisValue(metric, ukValue) + " " + unitShort(metric), 12, "500"]].forEach(([text, dy, weight]) => {
        const t = el("text", { x: x2 + 8, y: y + dy, "font-size": "12", "font-weight": weight, fill: cssVar("--text-secondary") }, svg);
        t.textContent = text;
      });
      // A bar just below the average has its value label right where the line runs, so move that
      // label to sit just above the line.
      valueLabels.forEach(t => {
        const labelY = Number(t.getAttribute("y"));
        if (labelY + 2 > y - 4 && labelY - 11 < y + 4) t.setAttribute("y", y - 6);
      });
    }

    buildTrendTableLatest(ly, regions, values, metric, ukValue);
  }

  function trendRow(key, label, color, ly, py, metric) {
    const value = regionMetricValue(key, ly, metric), prev = regionMetricValue(key, py, metric);
    return {
      key: key, label: label, color: color, value: value, isReference: key === UK_KEY,
      valueText: fmtAxisValue(metric, value) + " " + unitShort(metric),
      tooltipText: fmtValue(metric, value) + " " + unitShort(metric) + " (" + fmtPct((value - prev) / prev * 100) + " vs " + py + ")"
    };
  }

  // Each of the county's districts' latest-year figure, largest first, with the UK average ranked among
  // them (per person only: on totals it would flatten them).
  function buildTrendChartDistricts(container, ly, metric) {
    const py = DATA.meta.years[DATA.meta.years.length - 2];
    const regions = contextRegions();
    const rows = regions.map(r => trendRow(r.key, r.label, r.color, ly, py, metric));
    const ukValue = metric === "per_capita" ? regionMetricValue(UK_KEY, ly, metric) : null;
    if (ukValue !== null) rows.push(trendRow(UK_KEY, "UK average", cssVar("--text-muted"), ly, py, metric));
    rows.sort((a, b) => b.value - a.value);
    buildTrendRows(container, rows, 0, Math.max(...rows.map(r => r.value)), ly, metric);

    const ranked = regions.slice().sort((a, b) => regionMetricValue(b.key, ly, metric) - regionMetricValue(a.key, ly, metric));
    buildTrendTableLatest(ly, ranked, ranked.map(r => regionMetricValue(r.key, ly, metric)), metric, ukValue);
  }

  // Each plotted region's change from the year before, biggest rise first, with the UK ranked among
  // them. The bars run either side of zero.
  function buildTrendChartLatestChange(container, ly, metric) {
    const py = pctChangeBaseYear();
    const change = key => (regionMetricValue(key, ly, metric) / regionMetricValue(key, py, metric) - 1) * 100;
    const rows = contextRegions().map(r => ({ key: r.key, label: r.label, color: r.color }))
      .concat({ key: UK_KEY, label: metric === "per_capita" ? "UK average" : "UK", color: cssVar("--text-muted"), isReference: true })
      .map(r => {
        const value = change(r.key);
        return {
          ...r, value: value, valueText: fmtPct(value),
          tooltipText: fmtPct(value) + " vs " + py + " (" + fmtValue(metric, regionMetricValue(r.key, py, metric)) +
            " to " + fmtValue(metric, regionMetricValue(r.key, ly, metric)) + " " + unitShort(metric) + ")"
        };
      })
      .sort((a, b) => b.value - a.value);

    const spanned = rows.map(r => r.value);
    if (currentScaleMode === "fixed") {
      ["gwp100", "gwp20"].forEach(h => withHorizon(h, () => REGIONS.forEach(r => spanned.push(change(r.key)))));
    }
    buildTrendRows(container, rows, Math.min(0, ...spanned), Math.max(0, ...spanned), ly, metric);
    buildTrendTableLatestChange(py, ly, rows, metric);
  }

  function buildTrendTableLatestChange(py, ly, rows, metric) {
    const unit = unitLabel(metric), perPerson = metric === "per_capita";
    renderTable("trend-table",
      ["Region", unit + " (" + py + ")", unit + " (" + ly + ")", "% change since " + py].concat(perPerson ? "Population" : []),
      rows.map(r => [r.label, fmtValue(metric, regionMetricValue(r.key, py, metric)), fmtValue(metric, regionMetricValue(r.key, ly, metric)), r.valueText]
        .concat(perPerson ? tablePopulation(r.key, ly) : [])));
  }

  function tablePopulation(regionKey, year) {
    return regionKey === UK_KEY ? "–" : fmtPopulation(regionPopulation(regionKey, year));
  }

  // The trend chart as a bar per row, for sets of regions too long for the upright bars, or a chart too
  // narrow for them. `minVal` is 0 or negative and `maxVal` 0 or positive.
  function buildTrendRows(container, rows, minVal, maxVal, ly, metric) {
    const valueW = 66;
    drawBars(container, rows.map(r => ({
      label: r.label, value: r.value, valueText: r.valueText, color: r.color, bold: r.key === currentRegion,
      barClass: "trend-row-bar" + (r.key === currentRegion ? " is-selected" : "") + (r.isReference ? " uk-reference" : ""),
      tooltip: (tt) => {
        ttTitle(tt, r.label + " — " + ly);
        ttRow(tt, r.color, metric === "total" ? "Total emissions" : "Emissions per person", r.tooltipText);
        if (!r.isReference) ttPopulationRow(tt, r.key, ly, metric, true);
      }
    })), {
      lo: minVal, hi: maxVal, rowH: 28, gap: 0, barH: 19, fontSize: 13, labelsLeft: true, wholeRow: true,
      left: 190 + (minVal < 0 ? valueW : 0), right: maxVal > 0 ? valueW : 6
    });
  }

  function legendItemLine(color, label) {
    const item = document.createElement("div");
    item.className = "legend-item";
    const sw = document.createElement("span");
    sw.className = "legend-swatch line";
    sw.style.background = color;
    const txt = document.createElement("span");
    txt.textContent = label;
    item.appendChild(sw);
    item.appendChild(txt);
    return item;
  }

  function legendItemDashed(label) {
    const item = document.createElement("div");
    item.className = "legend-item";
    const sw = document.createElement("span");
    sw.className = "legend-swatch dashed";
    const txt = document.createElement("span");
    txt.textContent = label;
    item.appendChild(sw);
    item.appendChild(txt);
    return item;
  }

  function legendItemBox(color, label) {
    const item = document.createElement("div");
    item.className = "legend-item";
    const sw = document.createElement("span");
    sw.className = "legend-swatch";
    sw.style.background = color;
    const txt = document.createElement("span");
    txt.textContent = label;
    item.appendChild(sw);
    item.appendChild(txt);
    return item;
  }

  // `valueAtYear(s, year)` gives a region's place on its straight line to net zero in a later year.
  function buildTrendTableHistorical(years, series, metric, valueAtYear) {
    const pctChange = showChange, perPerson = metric === "per_capita";
    const unit = unitLabel(metric);
    const heading = pctChange ? "% change since " + years[0] + ", " + unit : unit;
    const fpSeries = series.filter(s => s.footprint);
    const people = perPerson ? series.filter(s => !s.isReference) : [];
    const pctCell = (s, v) => fmtPct(v) + " (" + fmtValue(metric, s.actual[0] * (1 + v / 100)) + ")";
    const cell = (s, i) => {
      if (pctChange) return pctCell(s, s.values[i]);
      return fmtValue(metric, s.values[i]) + (i ? " (" + fmtPct((s.values[i] - s.values[i - 1]) / s.values[i - 1] * 100) + ")" : "");
    };
    const footprintCell = (s, i) => {
      if (s.footprint[i] === null) return "–";
      return pctChange ? fmtPct(s.footprint[i]) + " (" + fmtValue(metric, s.footprintActual[i]) + ")"
        : fmtValue(metric, s.footprint[i]) + " (× " + ukFootprintRatio(years[i]).toFixed(2) + ")";
    };
    const pathway = [];
    for (let y = years[years.length - 1] + 1; y <= TARGET_NET_ZERO_YEAR; y++) {
      pathway.push([y + " (needed)"].concat(series.map(s => {
        const v = valueAtYear(s, y);
        return v === null ? "–" : pctChange ? pctCell(s, v) : fmtValue(metric, v);
      }), fpSeries.concat(people).map(() => "–")));
    }
    renderTable("trend-table",
      ["Year"].concat(series.map(s => s.label + " (" + heading + ")"),
        fpSeries.map(s => s.label + " consumption footprint, est. (" + heading + ")"),
        people.map(s => s.label + " population")),
      years.map((y, i) => [y].concat(series.map(s => cell(s, i)), fpSeries.map(s => footprintCell(s, i)), people.map(s => tablePopulation(s.key, y)))),
      (pctChange ? "" : "In brackets: change from the year before" + (fpSeries.length ? ", or what the area's emissions are multiplied by to estimate its footprint" : "") + ". ") +
        "Rows marked \"needed\" show the steady pace that would reach net zero, not a forecast.", pathway);
  }

  function buildTrendTableLatest(ly, regions, values, metric, ukValue) {
    const py = DATA.meta.years[DATA.meta.years.length - 2], perPerson = metric === "per_capita";
    const rows = regions.map((r, i) => [r.key, r.label, values[i]]);
    if (ukValue !== null) rows.push([UK_KEY, "UK average", ukValue]);
    renderTable("trend-table",
      ["Region", unitLabel(metric) + " (" + ly + ")", "% change since " + py].concat(perPerson ? "Population" : []),
      rows.map(([key, label, value]) => {
        const prev = regionMetricValue(key, py, metric);
        return [label, fmtValue(metric, value), fmtPct((value - prev) / prev * 100)].concat(perPerson ? tablePopulation(key, ly) : []);
      }));
  }

  // ---------------- sector chart (latest bars / historical lines) ----------------

  function buildSectorChart(regionKey) {
    const container = document.getElementById("sector-chart");
    clearNode(container);
    const ly = latestYear();
    const metric = currentMetric;
    const view = currentView;

    // The site only has sub-sector detail for the latest two years.
    const detailAvailable = view === "latest";
    if (!detailAvailable) currentDetail = false;
    showOption("sector-detail-toggle", currentDetail, detailAvailable);
    document.querySelectorAll("[data-sector-view]").forEach(b => setSelected(b, b.dataset.sectorView === currentSectorView));

    const metricLabel = (metric === "total" ? "emissions by " : "emissions per person by ") + currentSectorView;
    document.getElementById("sector-chart-title").textContent = showChange
      ? changeTitle(regionKey, metricLabel, pctChangeBaseYear(), ly) + horizonTitleSuffix()
      : REGION_LABEL[regionKey] + " " + metricLabel + ", " + (view === "historical" ? (DATA.meta.years[0] + "–" + ly) : ly) + horizonTitleSuffix();

    const valueFmt = v => fmtValue(metric, v) + " " + unitLabel(metric);
    if (showChange) {
      sectorScaleNoteText = changeScaleNote(-100);
      if (view === "historical") {
        buildEmissionsChange("sector", regionKey, metric, key => sectorCategories().map(s => (
          { label: sectorLabel(s), color: categoryColor(s), value: y => sectorMetricValue(key, y, s, metric) })));
      } else {
        buildSectorChangeLatest(regionKey, ly, metric, currentDetail);
      }
      labelTable("sector");
      return;
    }
    if (view === "historical") {
      const range = sectorTierRangeSetter(regionKey, metric);
      const topDesc = range && describeSetter(range.maxSetter, valueFmt);
      const bottomDesc = range && describeSetter(range.minSetter, valueFmt);
      sectorScaleNoteText = topDesc
        ? "Currently reaches up to " + topDesc +
          (bottomDesc ? ", and down to " + bottomDesc + "." : ".")
        : "";
    } else {
      const setter = sectorTierMaxSetter(regionKey, metric, currentDetail, ly);
      sectorScaleNoteText = setter
        ? "Currently set by " + describeSetter(setter, valueFmt) + "."
        : "";
    }

    if (view === "historical") {
      buildSectorChartHistorical(container, regionKey, metric);
    } else {
      buildSectorChartLatest(container, regionKey, ly, metric, currentDetail);
    }
    labelTable("sector");
  }

  function buildSectorChangeLatest(regionKey, ly, metric, detail) {
    const py = pctChangeBaseYear(), byFuel = currentSectorView === "fuel";
    // Matched on the full name: a short label isn't always unique within a fuel.
    const subsFor = (key, category) => {
      const was = Object.fromEntries(sectorSubrowsFor(key, py, category, metric).map(x => [x.name, x.value]));
      return sectorSubrowsFor(key, ly, category, metric).map(x => ({ ...x, before: was[x.name] || 0, after: x.value }));
    };
    buildChangeLatest("sector", regionKey, {
      years: [py, ly], valueText: v => fmtValue(metric, v), unit: unitLabel(metric), changeText: emissionsChangeText(metric), metric: metric, horizons: BOTH_HORIZONS,
      nameHeaders: [byFuel ? "Fuel" : "Sector"].concat(detail ? "Sub-sector" : []), rowH: detail ? 26 : null,
      note: detail ? "" : "Tick \"Show sub-sector detail\" to see what each " + currentSectorView + " is made up of. ",
      rowsFor: key => {
        const total = regionMetricValue(key, py, metric);
        const categories = sectorCategories().map(s => ({
          label: sectorLabel(s), names: [sectorLabel(s)], color: categoryColor(s), total: total, category: s,
          before: sectorMetricValue(key, py, s, metric), after: sectorMetricValue(key, ly, s, metric), subs: () => subsFor(key, s)
        })).sort((a, b) => b.after - a.after);
        if (!detail) return categories;
        return categories.flatMap(c => c.subs().map(x => ({
          ...x, label: subsectorRowLabel(x, byFuel), names: subsectorNames(x), color: c.color, total: total, subs: null
        })));
      }
    });
  }

  // A sub-sector's label beside its bar, and its name cells in the table.
  function subsectorRowLabel(r, byFuel) {
    return r.name === "Large Industrial Installations" && byFuel ? r.category : sectorLabel(r.category) + " — " + r.label;
  }

  function subsectorNames(r) {
    return [sectorLabel(r.category), r.name.replace(/^LULUCF /, "").replace("Other LULUCF", "Other land use")];
  }

  function buildSectorChartLatest(container, regionKey, ly, metric, detail) {
    const regionTotal = regionMetricValue(regionKey, ly, metric);
    const rows = detail
      ? sectorSubrows(regionKey, ly, metric)
      : sectorCategories().map(s => ({ name: s, value: sectorMetricValue(regionKey, ly, s, metric) }))
          .sort((a, b) => b.value - a.value);

    const valueWithUnit = v => fmtValue(metric, v) + " " + unitLabel(metric);
    const byFuel = currentSectorView === "fuel";
    // Most areas have no large industrial sites: left to the table, as for generation.
    const shown = byFuel ? rows.filter(r => !isNegligible(Math.abs(r.value), regionTotal)) : rows;
    const barRows = shown.map(r => {
      const label = detail ? subsectorRowLabel(r, byFuel) : sectorLabel(r.name);
      const color = categoryColor(detail ? r.category : r.name);
      return {
        label: label, value: r.value, color: color, barClass: "sector-bar",
        valueText: fmtAxisValue(metric, r.value), spoken: valueWithUnit(r.value),
        tooltip: (tt) => {
          ttTitle(tt, label);
          ttRow(tt, color, ly + "", valueWithUnit(r.value) + " (" + fmtRatioPct(r.value / regionTotal * 100) + " of total)");
          // Non-detail hover shows this sector's own sub-sector breakdown, so a viewer doesn't
          // need to tick "Show sub-sector detail" just to see what's inside e.g. Transport.
          if (!detail) {
            sectorSubrowsFor(regionKey, ly, r.name, metric).forEach((sub, i) => {
              ttSubRow(tt, sub.label, fmtValue(metric, sub.value) + " " + unitShort(metric), i === 0);
            });
          }
          ttPopulationRow(tt, regionKey, ly, metric, true);
        }
      };
    });
    const values = rows.map(r => r.value);
    const fixed = currentScaleMode === "fixed";
    const maxAbs = fixed ? sectorTierMax(regionKey, metric, detail, ly) : Math.max(...values.map(Math.abs)) || 1;
    // Zero sits in the middle, unless the chart is too narrow to leave half of it nearly empty.
    const fit = !fixed && chartWidth(container) < NARROW_CHART;
    drawBars(container, barRows, {
      lo: fit ? Math.min(0, ...values) : -maxAbs, hi: fit ? Math.max(0, ...values) : maxAbs,
      rowH: detail ? 26 : 34, gap: detail ? 3 : 6, barH: detail ? 18 : 24, fontSize: detail ? 11 : 12.5,
      left: detail ? 235 : byFuel ? 165 : 130, right: 70
    });

    buildSectorTableLatest(regionKey, ly, rows, metric, detail);
  }

  function buildSectorChartHistorical(container, regionKey, metric) {
    const years = DATA.meta.years;
    const series = sectorCategories().map(s => ({
      name: sectorLabel(s),
      color: categoryColor(s),
      values: years.map(y => sectorMetricValue(regionKey, y, s, metric))
    }));

    const shown = series.filter(s => currentSectorView === "sector" ||
      s.values.some((v, i) => !isNegligible(Math.abs(v), regionMetricValue(regionKey, years[i], metric))));
    const allValues = series.flatMap(s => s.values);
    const fixedRange = currentScaleMode === "fixed" ? sectorTierRange(regionKey, metric) : null;
    const valueText = v => fmtValue(metric, v) + " " + unitShort(metric);
    drawLines(container, years, shown, {
      minVal: (fixedRange ? fixedRange.min : Math.min(...allValues, 0)) * 1.08,
      maxVal: (fixedRange ? fixedRange.max : Math.max(...allValues, 0)) * 1.08,
      axisText: v => fmtAxisValue(metric, v), valueText: valueText,
      tooltip: seriesTooltip(years, series, valueText, regionKey, metric)
    });

    buildSectorTableHistorical(regionKey, years, series, metric);
  }

  function buildSectorTableLatest(regionKey, ly, rows, metric, detail) {
    renderShareTable("sector-table", (currentSectorView === "fuel" ? ["Fuel"] : ["Sector"]).concat(detail ? "Sub-sector" : []), r => (detail ? subsectorNames(r) : [sectorLabel(r.name)]),
      rows, regionMetricValue(regionKey, ly, metric), v => fmtValue(metric, v), unitLabel(metric), ly,
      populationNote(regionKey, ly, metric) + (detail ? "" : "Tick \"Show sub-sector detail\" to see what each " + currentSectorView + " is made up of."));
  }

  function buildSectorTableHistorical(regionKey, years, series, metric) {
    renderSeriesTable("sector-table", years, series, v => fmtValue(metric, v), unitLabel(metric), regionKey, metric);
  }

  // ---------------- gas chart (latest bars / historical lines) ----------------
  // Unlike sectors, gases are never negative, so these bars run from a fixed left edge rather
  // than diverging from a centre zero line — a plain left-to-right bar reads better when nothing
  // needs to point the other way. Rows keep GAS_ORDER's fixed CO2/CH4/N2O order rather than
  // sorting by magnitude, since which gas is which is the whole point of this chart.

  function buildGasChart(regionKey) {
    const container = document.getElementById("gas-chart");
    clearNode(container);
    const ly = latestYear();
    const metric = currentMetric;
    const view = currentView;

    const metricLabel = metric === "total" ? "emissions by greenhouse gas" : "emissions per person by greenhouse gas";
    document.getElementById("gas-chart-title").textContent = showChange
      ? changeTitle(regionKey, metricLabel, pctChangeBaseYear(), ly) + horizonTitleSuffix()
      : REGION_LABEL[regionKey] + " " + metricLabel + ", " + (view === "historical" ? (DATA.meta.years[0] + "–" + ly) : ly) + horizonTitleSuffix();

    if (showChange) {
      const py = pctChangeBaseYear();
      gasScaleNoteText = changeScaleNote(-100);
      if (view === "historical") {
        buildEmissionsChange("gas", regionKey, metric, key => GAS_ORDER.map(g => (
          { label: GAS_LABEL[g], color: categoryColor(g), value: y => gasMetricValue(key, y, g, metric) })));
      } else {
        buildChangeLatest("gas", regionKey, {
          years: [py, ly], valueText: v => fmtValue(metric, v), unit: unitLabel(metric), changeText: emissionsChangeText(metric), metric: metric, horizons: BOTH_HORIZONS, nameHeaders: ["Gas"],
          rowsFor: key => GAS_ORDER.map(g => ({ label: GAS_LABEL[g], names: [GAS_LABEL[g]], color: categoryColor(g), total: regionMetricValue(key, py, metric),
            before: gasMetricValue(key, py, g, metric), after: gasMetricValue(key, ly, g, metric) }))
        });
      }
      labelTable("gas");
      return;
    }

    const valueFmt = v => fmtValue(metric, v) + " " + unitLabel(metric);
    const setter = view === "historical" ? gasTierMaxSetter(regionKey, metric) : gasTierMaxSetter(regionKey, metric, ly);
    gasScaleNoteText = setter
      ? "Currently set by " + describeSetter(setter, valueFmt) + "."
      : "";

    if (view === "historical") {
      buildGasChartHistorical(container, regionKey, metric);
    } else {
      buildGasChartLatest(container, regionKey, ly, metric);
    }
    labelTable("gas");
  }

  function buildGasChartLatest(container, regionKey, ly, metric) {
    const rows = GAS_ORDER.map(g => ({ key: g, name: GAS_LABEL[g], value: gasMetricValue(regionKey, ly, g, metric) }));
    const regionTotal = rows.reduce((a, r) => a + r.value, 0) || 1;

    const valueWithUnit = v => fmtValue(metric, v) + " " + unitLabel(metric);
    drawBars(container, rows.map(r => ({
      label: r.name, value: r.value, color: categoryColor(r.key),
      valueText: fmtAxisValue(metric, r.value), spoken: valueWithUnit(r.value),
      tooltip: (tt) => {
        ttTitle(tt, r.name);
        ttRow(tt, categoryColor(r.key), ly + "", valueWithUnit(r.value) + " (" + fmtRatioPct(r.value / regionTotal * 100) + " of total)");
        ttPopulationRow(tt, regionKey, ly, metric, true);
      }
    })), {
      lo: 0, hi: (currentScaleMode === "fixed" ? gasTierMax(regionKey, metric, ly) : Math.max(...rows.map(r => r.value))) || 1,
      rowH: 40, gap: 14, barH: 26, fontSize: 12.5, left: 150, right: 80
    });

    buildGasTableLatest(regionKey, ly, rows, regionTotal, metric);
  }

  function buildGasChartHistorical(container, regionKey, metric) {
    const years = DATA.meta.years;
    const series = GAS_ORDER.map(g => ({
      key: g,
      name: GAS_LABEL[g],
      color: categoryColor(g),
      values: years.map(y => gasMetricValue(regionKey, y, g, metric))
    }));

    const valueText = v => fmtValue(metric, v) + " " + unitShort(metric);
    drawLines(container, years, series, {
      minVal: 0,
      maxVal: (currentScaleMode === "fixed" ? gasTierMax(regionKey, metric) : Math.max(...series.flatMap(s => s.values), 0)) * 1.08 || 1,
      axisText: v => fmtAxisValue(metric, v), valueText: valueText,
      tooltip: seriesTooltip(years, series, valueText, regionKey, metric)
    });

    buildGasTableHistorical(regionKey, years, series, metric);
  }

  function buildGasTableLatest(regionKey, ly, rows, total, metric) {
    renderShareTable("gas-table", ["Gas"], r => [r.name], rows, total, v => fmtValue(metric, v), unitLabel(metric), ly, populationNote(regionKey, ly, metric));
  }

  function buildGasTableHistorical(regionKey, years, series, metric) {
    renderSeriesTable("gas-table", years, series, v => fmtValue(metric, v), unitLabel(metric), regionKey, metric);
  }

  // ---------------- generation chart (latest bars / historical lines) ----------------
  // Structurally mirrors the gas chart above: technologies, like gases, are never negative, so
  // bars run left-to-right from a fixed edge rather than diverging from a centre zero line.

  function updateGenerationNote(regionKey, gy, metric, unit) {
    const gen = energyGeneration(regionKey, gy);
    const total = generationMetricValue(regionKey, gy, gen.total_mwh, metric);
    const share = energyGenerationShareOfDemand(regionKey, gy);
    const label = metric === "total" ? "Total renewable generation, " : "Renewable generation per person, ";
    const atLeast = hiddenTechnologies(regionKey, gy).length ? "at least " : "";
    generationNoteText = label + gy + ": " + atLeast + fmtGenerationMetric(metric, unit, total) + " " + generationUnitLabel(metric, unit) +
      (share === null ? "." : " — equivalent to " + atLeast + fmtRatioPct(share) + " of estimated local electricity demand (generation and demand aren't directly connected via the shared national grid).") +
      (atLeast ? " Some plants' output isn't published." : "");
    generationHiddenText = hiddenGenerationText(regionKey, gy, metric, unit);
  }

  // The generation dialog's "Hidden figures" row: which plants are missing here, and what the same
  // technologies generated in 2015, the only year DESNZ hid nothing in these areas (checked by a test).
  function hiddenGenerationText(regionKey, gy, metric, unit) {
    const names = { "Municipal Solid Waste": "energy from waste", "Onshore Wind": "onshore wind", "Hydro": "hydro" };
    const hidden = Object.entries(energyGeneration(regionKey, gy).hidden_capacity_mw || {});
    const plants = hidden.flatMap(([, columns]) => Object.entries(columns)).sort((a, b) => b[1] - a[1])
      .map(([name, mw]) => (names[name] || name.toLowerCase()) + " (" + (mw < 0.05 ? "under 0.1" : mw.toLocaleString("en-GB", { maximumFractionDigits: 1 })) + " MW)");
    const text = "DESNZ hides a technology's output where publishing it would reveal an individual plant's, and leaves it out of its published totals too. It hides much more from 2019 than before, so a fall that year may only be a figure disappearing. The three energy-from-waste plants, in Portsmouth, New Forest and Basingstoke and Deane, are hidden in every year but 2015. Solar is never hidden. DESNZ does publish the hidden plants' capacity. ";
    if (!plants.length) return text + "Nothing is hidden for " + REGION_LABEL[regionKey] + " in " + gy + ".";
    const major = hiddenTechnologies(regionKey, gy);
    const in2015 = major.filter(t => energyGeneration(regionKey, 2015).by_technology_mwh[t] > 0).map(t =>
      t + " generated " + fmtGenerationMetric(metric, unit, generationMetricValue(regionKey, 2015, energyGeneration(regionKey, 2015).by_technology_mwh[t], metric)) + " " + generationUnitLabel(metric, unit));
    return text + "For " + REGION_LABEL[regionKey] + " in " + gy + ", that's " + plants.join(", ") + "." +
      (in2015.length ? " In 2015, when nothing was hidden, " + in2015.join(" and ") + " here." : "") +
      (major.length ? "" : " That's too little to change the picture, so this area's figures aren't marked \"at least\".");
  }

  function yearSpan(years) {
    return years[0] + "–" + years[years.length - 1];
  }

  // The generation dialog's "Coverage" row, built from the data so it stays right whether or not
  // DESNZ is currently a year ahead on generation.
  function generationCoverageText() {
    const shown = energyLatestGenerationYear();
    const published = ENERGY_DATA.meta.generation_years[ENERGY_DATA.meta.generation_years.length - 1];
    let text = "Shown for " + yearSpan(energyGenerationYears()) + ". 2014 is the first year DESNZ publishes it at local authority level.";
    if (published > shown) {
      text += " DESNZ has also published " + published + ", which is left out until its emissions and consumption figures for that year are available, so that every chart here covers the same year.";
    }
    return text;
  }

  function buildGenerationChart(regionKey) {
    const container = document.getElementById("generation-chart");
    if (!container || !ENERGY_DATA) return;
    clearNode(container);
    const view = currentView;
    const metric = currentMetric;
    const years = energyGenerationYears();
    const gy = energyLatestGenerationYear();
    const unit = currentEnergyUnit;

    const metricLabel = metric === "total"
      ? "renewable electricity generation by technology"
      : "renewable electricity generation per person by technology";
    const base = view === "historical" ? years[0] : years[years.length - 2];
    document.getElementById("generation-chart-title").textContent = showChange
      ? changeTitle(regionKey, "solar electricity generation" + (metric === "total" ? "" : " per person"), base, gy)
      : REGION_LABEL[regionKey] + " " + metricLabel + ", " +
      (view === "historical" ? (years[0] + "–" + gy) : gy);
    updateGenerationNote(regionKey, gy, metric, unit);

    // Solar only. DESNZ hides other plants' output in some years and not others (see hidesOutput()), so
    // any change in them, or in the total, could just be a figure appearing or disappearing.
    if (showChange) {
      const solar = (key, y) => generationMetricValue(key, y, energyGeneration(key, y).by_technology_mwh.Solar, metric);
      const common = { valueText: v => fmtGenerationMetric(metric, unit, v), unit: generationUnitLabel(metric, unit), metric: metric, horizons: [currentHorizon] };
      generationScaleNoteText = changeScaleNote(0);
      if (view === "historical") {
        buildChangeHistorical("generation", regionKey, { ...common, years: years, floor: 0,
          seriesFor: key => [{ name: "Solar", color: categoryColor("Solar"), amounts: years.map(y => solar(key, y)), base: solar(key, years[0]) }] });
      } else {
        buildChangeLatest("generation", regionKey, { ...common, years: [base, gy], changeText: v => fmtSigned(v, common.valueText) + " " + common.unit.replace("/person", ""), nameHeaders: ["Technology"],
          rowsFor: key => [{ label: "Solar", names: ["Solar"], color: categoryColor("Solar"), total: solar(key, base), before: solar(key, base), after: solar(key, gy) }] });
      }
      labelTable("generation");
      return;
    }

    const genValueFmt = v => fmtGenerationMetric(metric, unit, v) + " " + generationUnitLabel(metric, unit);
    const genSetter = view === "historical" ? generationTierMaxSetter(regionKey, metric) : generationTierMaxSetter(regionKey, metric, gy);
    generationScaleNoteText = genSetter
      ? "Currently set by " + describeSetter(genSetter, genValueFmt) + "."
      : "";

    if (view === "historical") {
      buildGenerationChartHistorical(container, regionKey, years, metric, unit);
    } else {
      buildGenerationChartLatest(container, regionKey, gy, metric, unit);
    }
    labelTable("generation");
  }

  // Under a thousandth of the area's generation: too little to see, so left to the table. A share, not
  // an amount, so that the same rows show whatever the units.
  function isNegligible(value, total) {
    return value < total * 0.001;
  }

  function buildGenerationChartLatest(container, regionKey, gy, metric, unit) {
    const gen = energyGeneration(regionKey, gy);
    const total = generationMetricValue(regionKey, gy, gen.total_mwh, metric);
    const hidden = hiddenTechnologies(regionKey, gy);
    const rows = ENERGY_TECH_ORDER.map(t => ({ name: t, value: publishedGeneration(regionKey, gy, t, metric), atLeast: hidden.includes(t) }))
      .sort((a, b) => b.value - a.value || b.atLeast - a.atLeast);
    const shown = rows.filter(r => r.atLeast || !isNegligible(r.value, total));
    const formatGenerationLabel = v => fmtGenerationMetric(metric, unit, v) + " " + generationUnitLabel(metric, unit);
    const text = r => r.value === null ? "not published" : (r.atLeast ? "at least " : "") + formatGenerationLabel(r.value);
    const tierMax = generationTierMax(regionKey, metric, gy);
    const margin = latestBarRightMargin(rows, formatGenerationLabel, tierMax);
    drawBars(container, (shown.length ? shown : rows).map(r => ({
      label: r.name, value: r.value || 0, valueText: text(r), color: categoryColor(r.name),
      tooltip: (tt) => {
        ttTitle(tt, r.name);
        ttRow(tt, categoryColor(r.name), gy + "", text(r) + (r.value === null ? "" : " (" + fmtRatioPct(r.value / total * 100) + (hidden.length ? " of what's published)" : " of total)")));
        ttPopulationRow(tt, regionKey, gy, metric, true);
      }
    })), {
      lo: 0, hi: currentScaleMode === "fixed" ? tierMax : (Math.max(...rows.map(r => r.value)) || 1),
      rowH: 40, gap: 14, barH: 26, fontSize: 12.5, left: 150, wholeRow: true,
      // Fixed scale needs the same margin for every area, so always leaves room for "at least".
      right: margin + (currentScaleMode === "fixed" || rows.some(r => r.atLeast) ? 60 : 0)
    });

    buildGenerationTableLatest(regionKey, gy, rows, total, metric, unit);
  }

  function buildGenerationChartHistorical(container, regionKey, years, metric, unit) {
    const series = ENERGY_TECH_ORDER.map(t => ({
      name: t,
      color: categoryColor(t),
      values: years.map(y => publishedGeneration(regionKey, y, t, metric)),
      atLeast: years.map(y => hiddenTechnologies(regionKey, y).includes(t)),
      nullText: "not published"
    }));

    const valueText = v => fmtGenerationMetric(metric, unit, v) + " " + generationUnitLabel(metric, unit);
    const shown = series.filter(s => s.values.some((v, i) => v > 0 && !isNegligible(v, series.reduce((sum, x) => sum + x.values[i], 0))));
    drawLines(container, years, shown.length ? shown : series, {
      minVal: 0,
      maxVal: (currentScaleMode === "fixed" ? generationTierMax(regionKey, metric) : Math.max(...series.flatMap(s => s.values), 0)) * 1.08 || 1,
      axisText: v => fmtGenerationMetric(metric, unit, v), valueText: valueText,
      tooltip: seriesTooltip(years, series, valueText, regionKey, metric)
    });

    buildGenerationTableHistorical(regionKey, years, series, metric, unit);
  }

  const HIDDEN_NOTE = "\"At least\" and \"not published\" are where DESNZ hides some plants' output, so percentages are of what's published. ";

  function buildGenerationTableLatest(regionKey, gy, rows, total, metric, unit) {
    renderShareTable("generation-table", ["Technology"], r => [r.name], rows, total,
      (v, r) => v === null ? "not published" : (r.atLeast ? "at least " : "") + fmtGenerationMetric(metric, unit, v),
      generationUnitLabel(metric, unit), gy, populationNote(regionKey, gy, metric) + (rows.some(r => r.atLeast) ? HIDDEN_NOTE : ""));
  }

  function buildGenerationTableHistorical(regionKey, years, series, metric, unit) {
    renderSeriesTable("generation-table", years, series, v => fmtGenerationMetric(metric, unit, v), generationUnitLabel(metric, unit), regionKey, metric, [],
      series.some(s => s.atLeast.includes(true)) ? HIDDEN_NOTE : "");
  }

  // ---------------- consumption chart (latest bars / historical lines) ----------------
  // Structurally identical to the generation chart above, but categories come from either
  // FUEL_ORDER ("complex") or FUEL_SIMPLE_GROUPS ("simple") depending on currentConsumptionDetail
  // — the same simple/detailed split as the sector chart's sub-sector toggle, but available in
  // both Latest year and Historical trend view here, since (unlike the sector chart's sub-sector
  // detail, which the site only bakes in for the latest year) the full fuel breakdown is in the data for every year.

  function buildConsumptionChart(regionKey) {
    const container = document.getElementById("consumption-chart");
    if (!container || !ENERGY_DATA) return;
    clearNode(container);
    const years = energyConsumptionYears();
    const cy = years[years.length - 1];
    const view = currentView;
    const axis = currentConsumptionView;
    const detail = currentConsumptionDetail;
    const metric = currentMetric;
    const unit = currentEnergyUnit;

    // Set on every render, as browsers restore a checkbox's state across a refresh by themselves. The
    // choice of fuel detail is remembered while "By sector" is selected, where it means nothing.
    showOption("consumption-detail-toggle", detail, axis === "fuel");
    document.querySelectorAll("[data-consumption-view]").forEach(b => setSelected(b, b.dataset.consumptionView === axis));

    const metricLabel = metric === "total"
      ? "energy consumption by " + (axis === "sector" ? "sector" : (detail ? "fuel type" : "source"))
      : "energy consumption per person by " + (axis === "sector" ? "sector" : (detail ? "fuel type" : "source"));
    // By fuel, the historical view keeps to amounts: green energy started so low in 2005 that its rise of
    // several hundred per cent would flatten every other line. The title says so.
    const asChange = showChange && !(view === "historical" && axis === "fuel");
    const base = view === "historical" ? years[0] : years[years.length - 2];
    document.getElementById("consumption-chart-title").textContent = asChange
      ? changeTitle(regionKey, metricLabel, base, cy)
      : REGION_LABEL[regionKey] + " " + metricLabel + ", " +
        (view === "historical" ? (years[0] + "–" + cy) : cy) + (showChange ? " (amounts, not % change)" : "");

    if (asChange) {
      const cats = consumptionCategories(detail, axis), value = (key, y, c) => consumptionValue(key, y, c.key, detail, metric, axis);
      const total = (key, y) => cats.reduce((sum, c) => sum + value(key, y, c), 0);
      const common = { valueText: v => fmtConsumptionMetric(metric, unit, v), unit: consumptionUnitLabel(metric, unit), metric: metric, horizons: [currentHorizon] };
      consumptionScaleNoteText = changeScaleNote(-100);
      if (view === "historical") {
        buildChangeHistorical("consumption", regionKey, { ...common, years: years, floor: -100,
          seriesFor: key => cats.map(c => ({ name: c.label, color: categoryColor(c.key), amounts: years.map(y => value(key, y, c)), base: total(key, base) })) });
      } else {
        const subs = (key, c) => {
          const was = axis === "fuel" && !detail && fuelSimpleBreakdown(key, base, c.key, metric);
          return was ? fuelSimpleBreakdown(key, cy, c.key, metric).map(x => ({ label: x.name, before: was.find(w => w.name === x.name).value, after: x.value })) : null;
        };
        buildChangeLatest("consumption", regionKey, { ...common, years: [base, cy], changeText: v => fmtSigned(v, common.valueText) + " " + common.unit.replace("/person", ""), nameHeaders: [axis === "sector" ? "Sector" : "Source"],
          note: axis === "fuel" && !detail ? "Tick \"Show all fuel types\" to see what each group is made up of. " : "",
          rowsFor: key => cats.map(c => ({ label: c.label, names: [c.label], color: categoryColor(c.key), total: total(key, base), before: value(key, base, c), after: value(key, cy, c), subs: () => subs(key, c) }))
            .sort((a, b) => b.after - a.after) });
      }
      labelTable("consumption");
      return;
    }

    const conValueFmt = v => fmtConsumptionMetric(metric, unit, v) + " " + consumptionUnitLabel(metric, unit);
    const conSetter = view === "historical"
      ? consumptionTierMaxSetter(regionKey, metric, detail, axis)
      : consumptionTierMaxSetter(regionKey, metric, detail, axis, cy);
    consumptionScaleNoteText = conSetter
      ? "Currently set by " + describeSetter(conSetter, conValueFmt) + "."
      : "";

    if (view === "historical") {
      buildConsumptionChartHistorical(container, regionKey, years, detail, metric, unit, axis);
    } else {
      buildConsumptionChartLatest(container, regionKey, cy, detail, metric, unit, axis);
    }
    labelTable("consumption");
  }

  // Under a fuel's own tooltip row: what a simple group is made of, or how an electricity figure was split.
  function ttFuelBreakdown(tt, regionKey, year, key, detail, metric, unit, axis) {
    if (axis === "sector") return;
    if (detail) {
      ttElectricitySplitCalc(tt, regionKey, year, key, metric, unit);
      return;
    }
    (fuelSimpleBreakdown(regionKey, year, key, metric) || []).forEach((sub, i) =>
      ttSubRow(tt, sub.name, fmtConsumptionMetric(metric, unit, sub.value) + " " + consumptionUnitLabel(metric, unit), i === 0));
  }

  function buildConsumptionChartLatest(container, regionKey, cy, detail, metric, unit, axis) {
    const cats = consumptionCategories(detail, axis);
    const allFuelsRaw = energyConsumption(regionKey, cy).all_fuels_ktoe;
    const allFuels = metric === "total" ? allFuelsRaw : allFuelsRaw / regionPopulation(regionKey, cy);
    const rows = cats.map(c => ({ key: c.key, name: c.label, value: consumptionValue(regionKey, cy, c.key, detail, metric, axis) }))
      .sort((a, b) => b.value - a.value);
    const formatConsumptionLabel = v => fmtConsumptionMetric(metric, unit, v) + " " + consumptionUnitLabel(metric, unit);
    const tierMax = consumptionTierMax(regionKey, metric, detail, axis, cy);
    drawBars(container, rows.map(r => ({
      label: r.name, value: r.value, valueText: formatConsumptionLabel(r.value), color: categoryColor(r.key),
      tooltip: (tt) => {
        ttTitle(tt, r.name);
        ttRow(tt, categoryColor(r.key), cy + "", formatConsumptionLabel(r.value) + " (" + fmtRatioPct(r.value / allFuels * 100) + " of total)");
        ttFuelBreakdown(tt, regionKey, cy, r.key, detail, metric, unit, axis);
        ttPopulationRow(tt, regionKey, cy, metric, true);
      }
    })), {
      lo: 0, hi: currentScaleMode === "fixed" ? tierMax : (Math.max(...rows.map(r => r.value)) || 1),
      rowH: 40, gap: 14, barH: 26, fontSize: 12.5,
      // The sector axis's "Industrial, commercial & other" label is longer than any fuel's.
      left: axis === "sector" ? 230 : 150, right: latestBarRightMargin(rows, formatConsumptionLabel, tierMax)
    });

    buildConsumptionTableLatest(regionKey, cy, rows, allFuels, metric, unit, detail, axis);
  }

  function buildConsumptionChartHistorical(container, regionKey, years, detail, metric, unit, axis) {
    const cats = consumptionCategories(detail, axis);
    const series = cats.map(c => ({
      key: c.key,
      name: c.label,
      color: categoryColor(c.key),
      values: years.map(y => consumptionValue(regionKey, y, c.key, detail, metric, axis))
    }));

    const valueText = v => fmtConsumptionMetric(metric, unit, v) + " " + consumptionUnitLabel(metric, unit);
    drawLines(container, years, series, {
      minVal: 0,
      maxVal: (currentScaleMode === "fixed" ? consumptionTierMax(regionKey, metric, detail, axis) : Math.max(...series.flatMap(s => s.values), 0)) * 1.08 || 1,
      axisText: v => fmtConsumptionMetric(metric, unit, v), valueText: valueText,
      tooltip: seriesTooltip(years, series, valueText, regionKey, metric,
        (tt, s, idx) => ttFuelBreakdown(tt, regionKey, years[idx], s.key, detail, metric, unit, axis))
    });

    buildConsumptionTableHistorical(regionKey, years, series, metric, unit, detail, axis);
  }

  function buildConsumptionTableLatest(regionKey, cy, rows, total, metric, unit, detail, axis) {
    const split = axis !== "sector" && detail ? electricitySplit(regionKey, cy, metric) : null;
    const note = axis === "sector" ? "" : !detail ? "Tick \"Show all fuel types\" to see what each group is made up of."
      : split ? "Total electricity of " + fmtConsumptionMetric(metric, unit, split.total) + " " + consumptionUnitLabel(metric, unit) + " is split by the national mix in DUKES " + cy +
        ": " + fmtRatioPct(split.fossilPct) + " fossil fuel, " + fmtRatioPct(split.greenPct) + " renewable." : "";
    renderShareTable("consumption-table", ["Source"], r => [r.name], rows, total, v => fmtConsumptionMetric(metric, unit, v),
      consumptionUnitLabel(metric, unit), cy, populationNote(regionKey, cy, metric) + note);
  }

  function buildConsumptionTableHistorical(regionKey, years, series, metric, unit, detail, axis) {
    const splitCell = f => i => { const split = electricitySplit(regionKey, years[i], metric); return split ? f(split) : "–"; };
    const unitText = consumptionUnitLabel(metric, unit);
    renderSeriesTable("consumption-table", years, series, v => fmtConsumptionMetric(metric, unit, v), unitText, regionKey, metric,
      axis === "sector" || !detail ? [] : [
        ["Total electricity (" + unitText + ")", splitCell(x => fmtConsumptionMetric(metric, unit, x.total))],
        ["Fossil fuel share of electricity (DUKES)", splitCell(x => fmtRatioPct(x.fossilPct))],
        ["Renewable share of electricity (DUKES)", splitCell(x => fmtRatioPct(x.greenPct))]
      ]);
  }

  // ---------------- info modal ----------------

  // Every entry has the same three-part shape, so a reader learns the dialog once:
  //
  //   summary  — one sentence, what this is. Rendered large, read by everyone.
  //   readIt   — a few bullets on how to read what's on screen.
  //   method   — [term, definition] rows behind a "Method, sources & caveats" disclosure,
  //              for someone checking the figures rather than reading them.
  //
  // The split is what lets one dialog serve both audiences: a general reader gets ~70 words
  // and closes it; an expert opens the disclosure once and it stays open site-wide thereafter
  // (see methodOpenPref). Nothing is removed — it's one click away, not gone.
  //
  // Keep "Source", "Basis", "Calculated here" and "Composite regions" as the method row labels
  // wherever they apply, even when the wording would otherwise vary: an expert should learn one
  // place to look for what's official DESNZ data and what this site derived, on every chart.
  //
  // axisNote is the chart's live fixed-scale setter sentence, appended as the final method row.
  // It answers "why is the axis this high" — the wrong first sentence for a general reader, and
  // exactly what someone auditing the chart came for, so it belongs last and inside the method
  // block. dynamicIntro is the opposite case: a finding worth leading with, currently the trend
  // chart's reason for the fall and the generation chart's demand comparison.
  //
  // Any summary/readIt/method string may contain [[key|label]], rendered by renderRichText as an
  // inline button opening that entry. Each concept is explained in exactly one dialog and linked
  // from the rest: GWP weighting in "horizon-toggle", parish apportionment in
  // "general-methodology", grid pooling in "generation-chart", toe/MWh in "energy-unit-toggle".
  const INFO_CONTENT = {
    "about": {
      title: "About this tool",
      summary: "This tool compares greenhouse gas emissions and energy use for Hampshire's councils, today's and the proposed new ones, and it's a work in progress we'd like comments on.",
      readIt: [
        "Pick a council, a proposed unitary, or Hampshire and the Solent. You'll see how its emissions have changed since 2005 and which sectors they come from. You can also see how much renewable energy it generates and how much energy it uses.",
        "The proposed unitaries are provisional until the Government makes its final reorganisation decision. See [[region-toggle|Choosing an area]].",
        "Switch to per-person figures to compare areas of different sizes.",
        "The page's address changes as you change the settings, so copy it to share exactly what you're looking at. \"Reset\" puts the settings back.",
        "We're still building it. Charts and figures may change, and you may spot mistakes.",
        "Tell us what you think: what's useful, what's confusing, and what's missing, using [[https://www.winacc.org.uk/contact/|WinACC's contact page]]."
      ],
      method: [
        ["Source", "DESNZ (Department for Energy Security and Net Zero) local authority emissions and energy statistics. See [[general-methodology|Full methodology & sources]]."],
        ["Built by", "WinACC (Winchester Action on the Climate Crisis), for the Hampshire Local Government Reorganisation working group. The source code is on [[https://github.com/garethj/hampshire-emissions-explorer|GitHub]]."]
      ]
    },
    "region-toggle": {
      title: "Choosing an area",
      summary: "Every current Hampshire local authority, the Combined County Authority above them, and the four unitaries proposed to replace them.",
      readIt: [
        "\"Current districts\" are the 11 district and borough councils that exist today, under Hampshire County Council's two-tier system.",
        "\"Current unitaries\" are Portsmouth, Southampton and the Isle of Wight, each already covering only its own area.",
        "\"Proposed unitaries (provisional)\" are the four authorities the Government currently prefers to replace the 11 districts, Portsmouth and Southampton. This isn't a final decision, so treat their figures as provisional.",
        "\"Hampshire and the Solent\" is the Combined County Authority above all of them. It already exists, and its figures don't depend on how the reorganisation is decided."
      ],
      method: [
        ["The reorganisation", "On 10 December 2026 the Government said it was minded to replace Hampshire County Council, the 11 districts, Portsmouth and Southampton with four mainland unitaries: North Hampshire, Mid-Hampshire, South East Hampshire and South West Hampshire. Portsmouth would join South East Hampshire and Southampton would join South West Hampshire. The Isle of Wight would stay as it is. The proposed unitaries here follow that decision."],
        ["Parishes that move", "Two of the four new unitaries would also gain parishes moving out of a Mid-Hampshire district. South East Hampshire would gain Clanfield, Horndean and Rowlands Castle from East Hampshire, and Newlands from Winchester. South West Hampshire would gain Chilworth, Nursling and Rownhams and Valley Park from Test Valley. New Forest would stay whole within Mid-Hampshire."],
        ["Calculated here", "No official sub-district emissions data exists, so each affected district's contribution is apportioned by 2021 Census parish population share rather than left as a whole-district guess. [[general-methodology|Full methodology & sources]] gives the exact fractions, and where the method is weakest."],
        ["Hampshire and the Solent", "The Combined County Authority established 4 June 2026 (SI 2026/595), covering the whole of Hampshire plus Portsmouth, Southampton and the Isle of Wight. Its footprint doesn't depend on where any moving parish ends up, since they all stay inside it either way."],
        ["What districts show", "Current districts and unitaries always show today's whole-district figures, never an LGR-adjusted fragment — even where one of them also contributes a population-weighted slice to a neighbouring proposed unitary's total."],
        ["Current status", "This is a \"minded-to\" decision, not a final one. The Government's [[https://www.gov.uk/government/calls-for-evidence/local-government-reorganisation-in-hampshire-isle-of-wight-portsmouth-and-southampton-further-representations/local-government-reorganisation-in-hampshire-isle-of-wight-portsmouth-and-southampton-further-representations|call for representations]] runs from 10 December 2026 to 12 January 2027. A final decision and Parliamentary approval would follow. Elections to the new councils are expected in May 2028, and they would take over services on 1 April 2029. The decision replaces one made in March 2026 and withdrawn on 7 September 2026, which would also have moved four New Forest parishes (around Totton, Marchwood, Hythe and Fawley) to South West Hampshire. If the final boundaries differ, the proposed unitaries here will be recalculated to match. The current districts, current unitaries, Hampshire and Hampshire and the Solent won't change."],
        ["Source", "Minister for Local Government's [[https://questions-statements.parliament.uk/written-statements/detail/2026-12-10/hcws568|written statement HCWS568]], 10 December 2026; Hampshire County Council, [[https://www.hants.gov.uk/News/20261210LGR_minded_to_decision|“Government sets out possible new councils for Hampshire and the Solent area”]], 10 December 2026."]
      ]
    },
    "metric-toggle": {
      title: "Totals vs per-person figures",
      summary: "\"Per person\" divides each region's total by its population, so areas of different size can be compared on equal terms.",
      readIt: [
        "\"Totals\" is the raw figure — kt CO2e for emissions, GWh or ktoe for energy.",
        "Southampton's total emissions dwarf Winchester's largely because it has far more people, not because each resident emits more.",
        "Hover any chart while \"Per person\" is selected to see the population that region and year was divided by."
      ],
      method: [
        ["Source", "DESNZ's own mid-year population estimate, published in the same dataset as the emissions figures — not a separate Census or ONS source."],
        ["Composite regions", "For a proposed unitary, or Hampshire and the Solent, population is summed across the constituent local authorities exactly as emissions are, including the same population-weighted scaling for the three districts split by the LGR boundary change. See [[region-toggle|Choosing an area]] and [[general-methodology|Full methodology & sources]]."]
      ]
    },
    "change-toggle": {
      title: "Amounts or % change",
      summary: "\"% change\" shows how much each figure has risen or fallen, instead of how big it is.",
      readIt: [
        "\"Latest year\" compares with the year before, and one year can be a blip. The historical trend compares every year with the first: 2005, or 2014 for solar.",
        "A big percentage can be a small amount. The breakdown charts keep their bars in order of size, biggest first, and give the actual change in brackets.",
        "\"n/a\" means the earlier figure was negative, as land use & forestry usually is, or too small to compare with.",
        "The generation chart shows only solar. Energy consumption by fuel stays as amounts in the historical trend."
      ],
      method: [
        ["Calculated here", "Each figure compared with the same area's own earlier figure. DESNZ doesn't publish these percentages. They follow the \"Per person\" or \"Totals\" setting and the time horizon."],
        ["Totals or per person", () => {
          const years = DATA.meta.years, ly = years[years.length - 1], py = years[years.length - 2];
          const change = (key, field) => fmtPct((DATA.regions[key].years[ly][field] / DATA.regions[key].years[py][field] - 1) * 100);
          const yearChange = y => fmtPct((DATA.regions.winchester.years[y].total_kt_co2e / DATA.regions.winchester.years[y - 1].total_kt_co2e - 1) * 100);
          return "Calculated here: " + ly + " compared with " + py + ". \"Totals\" and \"Per person\" can point in different directions where the population is growing. Winchester's total changed by " +
            change("winchester", "total_kt_co2e") + ", but its emissions per person by " + change("winchester", "per_capita_t_co2e") +
            ". Weather, one large site or an unusual year can move a single year's figure: Winchester's total changed by " +
            yearChange(2020) + " in 2020, during the pandemic, and " + yearChange(2021) + " in 2021.";
        }],
        ["Large falls", "An area that started with unusually high emissions can show a large fall from a single cause, as New Forest does. See [[trend-chart|Total emissions over time]]."],
        ["What's left out", "In the latest year, anything under 0.1% of the area's total in both years is left off the chart but kept in its table. The historical trend leaves out any category that was under 1% of the area's total in the first year, or is ever negative, and names it under the chart. A line starting from almost nothing would set the axis for all the others."],
        ["Why only solar", "DESNZ hides some plants' output in some years, so a change in any other technology, or in the total, may only be a figure appearing or disappearing. Solar is never hidden. Where little was installed in 2014, a single solar farm can add hundreds of per cent. See [[generation-chart|Renewable electricity generation by technology]]."],
        ["Consumption by fuel", "Bioenergy and renewable electricity were so small in 2005 that their rise, of several hundred per cent in many areas, would flatten every other line. Choose \"By sector\" on that chart to see its change since 2005. See [[consumption-chart|Energy consumption by fuel]]."]
      ]
    },
    "horizon-toggle": {
      title: "100-year vs 20-year time horizon",
      summary: "Greenhouse gases are weighted against CO2 over a chosen time window. \"Time horizon\", under \"More options\", switches between 100 years and 20.",
      readIt: [
        "Methane (CH4) traps far more heat than CO2 but breaks down within a decade or two, while CO2 lingers for centuries. The window chosen decides how heavily methane counts.",
        "\"100-year (official)\" is DESNZ's own published basis, and this site's default.",
        "Under \"20-year\", areas with more livestock farming or landfill waste look proportionally worse. Areas dominated by transport and heating barely move."
      ],
      method: [
        ["Global Warming Potential", "Each gas is weighted by how much warming a tonne of it causes relative to a tonne of CO2, over the chosen window. Judged over 100 years, methane is weighted at 28x CO2; over 20 years, 84x — roughly three times heavier. Nitrous oxide (N2O), the other major non-CO2 gas here, barely changes between the two (264x vs 265x), since it persists for over a century either way."],
        ["Official basis", "GWP100 is the international reporting standard, used by DESNZ, the UK Government and the UNFCCC."],
        ["Calculated here", "The 20-year view is not published by DESNZ. This site rescales each gas's contribution to the official CO2e figure by GWP20/GWP100 for that gas, using IPCC AR5 Table 8.A.1 without climate-carbon feedbacks: CO2 = 1/1, CH4 = 84/28, N2O = 264/265. Nothing about the underlying emissions changes, only how heavily methane counts. Every other part of the methodology — boundaries, population, sectors — is identical between the two views."],
        ["Why it matters", "A shorter horizon reflects the urgency of near-term warming, and the fact that cutting methane now has an outsized effect on the next few decades' peak temperature. That case is increasingly made in climate policy discussion, though GWP100 remains the official reporting basis."]
      ]
    },
    "energy-unit-toggle": {
      title: "Energy units",
      summary: "Puts the generation and consumption charts into one shared unit family, so the two can be compared directly.",
      readIt: [
        "\"GWh / kWh\" keeps generation as DESNZ publishes it, and converts consumption into GWh or kWh per person.",
        "\"ktoe / toe\" keeps consumption as DESNZ publishes it, and converts generation into ktoe or toe per person.",
        "Neither is more correct than the other — pick whichever makes the two charts easier to read together."
      ],
      method: [
        ["Native units", "The two charts come from different DESNZ datasets, each published in its own unit: generation in MWh (shown here as GWh, or kWh per person), consumption in ktoe — kilotonnes of oil equivalent (shown as ktoe, or toe per person). Each option keeps one of them as published."],
        ["Conversion", "Whichever chart isn't already in the chosen family is converted using the standard DUKES/IEA factor of 1 toe = 11.63 MWh."]
      ]
    },
    "scale-mode-toggle": {
      title: "Auto vs fixed scale",
      summary: "Auto scale sizes each chart to the area you're looking at. Fixed scale keeps the same axis as you switch areas.",
      readIt: [
        "On \"Auto\", each chart fills the space, so it's easier to see trends and how an area's emissions split. But bars and lines aren't the same size from one area to the next, so compare the figures, not the lengths.",
        "Choose \"Fixed\" to compare areas by switching between them: a bigger area's bar is then genuinely bigger.",
        "The trade-off is that a small area's bars and lines can end up tiny on a fixed scale."
      ],
      method: [
        ["Totals: one fixed scale per tier", "The sector, gas, generation and consumption charts share one scale within each tier. Current districts share one, current unitaries another, proposed unitaries another. Tiers differ hugely in population and area, so one scale spanning all of them would flatten the smaller ones. Hampshire and the Solent has no tier-mates, so it's unaffected either way."],
        ["Per person: one fixed scale for all", "Per-person values divide out exactly the population difference that tiers exist to separate, so all 20 regions share one scale — a district's and a unitary's figures are directly comparable."],
        ["The trend chart", "On fixed scale, always one maximum across all 20 regions, on either metric, because a single trend chart can show more than one tier at once: a district alongside its own unitary and Hampshire and the Solent."],
        ["Latest year vs historical", "The two views deliberately use different fixed maxima. \"Latest year\" scales to the highest value across the comparison set in that one year, so a genuine decline since 2005 doesn't leave every current bar looking artificially small against a much higher historical peak. \"Historical trend\" scales to the highest value across the set's entire published history, so its line doesn't rescale as you scan across years. The two are never on screen together, so expect the axis to change when you switch — that's by design, not a bug."],
        ["Both GWP horizons at once", "The sector, gas and trend charts' fixed scale spans both time horizons. Sharing one range means flipping that toggle for a single region doesn't rescale the axis either, so a genuine change in the picture — methane-heavy sectors growing under the 20-year weighting — stays visible as a change in bar or line size rather than a moving axis. If that leaves the 100-year view looking compressed, use auto scale. See [[horizon-toggle|100-year vs 20-year time horizon]]."],
        ["Sector chart exceptions", "Its latest-year bars use a symmetric axis either side of zero, set by the largest magnitude in either direction, since a diverging bar's left and right lengths need one consistent scale to stay comparable. Its historical trend line instead uses the comparison set's actual highest and lowest values independently, because a line's vertical position isn't a length comparison in the same way. And its sub-sector detail view only ever scans the latest year for a shared maximum, whichever view is selected, because this site only shows sub-sectors for that year."]
      ]
    },
    "trend-chart": {
      title: "Total emissions over time",
      summary: "Total greenhouse gas emissions for each year 2005–2024, summed across all sectors.",
      dynamicIntro: () => trendFallNoteText,
      readIt: [
        "The chart shows the selected region in context: itself, the proposed unitary it rolls up to, and Hampshire and the Solent. Picking Eastleigh shows Eastleigh, South West Hampshire and Hampshire and the Solent.",
        "Tick the \"Compare…\" box to see an area's neighbours instead: the councils in the same proposed unitary, or the unitaries in Hampshire and the Solent. To rank all 11 districts, pick Hampshire (latest year view only).",
        "The grey line is the UK average per person. It's hidden for totals, where the UK would dwarf every area here, but shown under \"% change\".",
        "In the historical view, faint dashed lines are a straight-line pathway from each region's latest figure to zero at its own net-zero target.",
        "\"% change\" ranks areas by how much their emissions rose or fell from the year before. In the historical view it compares how fast they've cut emissions since 2005, whatever their size. A bigger fall doesn't mean lower emissions today. See [[change-toggle|Amounts or % change]].",
        "Also in the historical view, tick \"Add estimated consumption footprint\" to add each region's emissions from what its residents buy, including imports. See [[footprint-toggle|Estimated consumption footprint]]."
      ],
      axisNote: () => trendScaleNoteText,
      method: [
        ["Source", "DESNZ UK local authority and regional greenhouse gas emissions statistics, 2005–2024 (published 25 June 2026)."],
        ["Basis", "Territorial emissions — CO2, CH4 and N2O, combined as CO2e — summed across all eight sectors."],
        ["Official vs calculated here", "Current districts and unitaries are DESNZ's own published district figures. The four proposed unitaries and Hampshire and the Solent are calculated by summing those district figures, and are not official published figures. See [[general-methodology|Full methodology & sources]]."],
        ["Why electricity emissions fell", () => {
          const mix = ENERGY_DATA.meta.dukes_electricity_mix;
          const ly = latestYear();
          return "Coal generated about a third of the UK's electricity in 2005. The last coal power station closed in September 2024. Over the same period, renewables grew from " +
            Math.round(mix[DATA.meta.years[0]].greenPct) + "% of Great Britain's generation to " + Math.round(mix[ly].greenPct) + "% in " + ly +
            ". These were national changes, not local ones. See [[generation-chart|Renewable electricity generation]] for how the grid pools power, and DESNZ's [[https://www.gov.uk/government/statistics/electricity-chapter-5-digest-of-united-kingdom-energy-statistics-dukes|electricity statistics]].";
        }],
        ["Cleaner power or less use?", () => trendElectricityUseText],
        ["Calculated here", "Electricity's share of the fall adds up DESNZ's electricity sub-sectors in the first and latest years. For the other fuels, choose \"By fuel\" on the chart below: see [[sector-chart|Emissions by sector or fuel]]. DESNZ counts power station emissions where the electricity is used, not where it's generated. Shares use total emissions, even when the chart shows per-person figures."],
        ["UK average", () => {
          const ly = latestYear();
          const industry = key => { const yd = DATA.regions[key].years[ly]; return yd.sectors_kt_co2e.Industry / yd.population_thousands; };
          return "Calculated here from the same DESNZ dataset: the UK total divided by the population of every UK local authority. It includes the small amount DESNZ can't assign to any authority. Being below it doesn't necessarily mean greener living. Hampshire and the Solent has little heavy industry (" +
            fmtAxisValue("per_capita", industry("hampshire-solent")) + " t per person in " + ly + "), and these figures leave out emissions from making the imported goods people buy.";
        }],
        ["New Forest", "Most of New Forest's fall came from large industrial installations, not electricity: DESNZ's figures for them drop from about 1,400 kt CO2e in 2005 to about 100 kt in 2014. That also affects every larger region that includes New Forest."],
        ["Further reading", "WinACC's reports explain the trends in more detail: [[https://www.winacc.org.uk/winchester-district-the-desnz-data-on-greenhouse-gas-emissions-from-2005-to-2023-published-4-july-2025/|Winchester District, 2005–2023]], [[https://www.winacc.org.uk/hampshire-and-the-solent-the-desnz-data-on-greenhouse-gas-emissions-from-2005-to-2023-published-4-july-2025/|Hampshire and the Solent, 2005–2023]] and the earlier [[https://www.winacc.org.uk/wp-content/uploads/2021/10/greenhouse-gas-emissions-in-winchester-district-2021-web-version.pdf|Winchester District, 2005–2019 (PDF)]]. DESNZ revises past years, so their figures may differ from those here."],
        ["Target pathways", "Winchester's dashed line targets 2030, its district-wide carbon-neutral target from its Carbon Neutrality Action Plan. Every other region has no target of its own yet, so its line targets 2050: the Hampshire County Council area target, aligned to the UK Government's legally-binding 2050 target."],
        ["Caveat", "A target pathway is the simplest honest read of the numbers, not a modelled decarbonisation forecast — real pathways are rarely a straight line."],
        ["Fixed scale", "On fixed scale, this chart uses one site-wide maximum, across all 20 regions and both GWP horizons, rather than a per-tier or per-horizon one. See [[scale-mode-toggle|Auto vs fixed scale]]."]
      ],
      link: { href: "https://assets.publishing.service.gov.uk/media/6a3bacc9d52550a19950f2f5/2005-24-local-authority-ghg-emissions-csv-dataset.csv", label: "Download the source CSV" }
    },
    "footprint-toggle": {
      title: "Estimated consumption footprint",
      summary: "An estimate of each area's consumption footprint: emissions from what its residents buy, including imports and excluding exports, scaled from UK-wide figures.",
      readIt: [
        "Each solid line is the official territorial figure: emissions released within the area's boundary. The bolder dashed line in the same colour is the estimated footprint.",
        "The gap between them is emissions embedded in imports, such as manufactured goods, food grown abroad and overseas services, less those from making UK exports, which count towards the buyers' footprints instead.",
        "Across the UK, the footprint has fallen much more slowly than territorial emissions, so territorial figures alone overstate progress.",
        "Choose \"% change\" as well to compare how fast each has fallen. The gap between a region's two lines comes from UK-wide trends in trade, not local differences.",
        "Available in the historical trend view on the 100-year time horizon. The dashed line stops at the latest year the UK-wide figures cover."
      ],
      method: [
        ["Source", () => "University of Leeds for DEFRA, “" + (DATA.meta.uk_footprint.edition || "UK and England's carbon footprint") + "”, Figure 8: UK consumption-based greenhouse gas emissions. The ratio's denominator comes from the same DESNZ local authority dataset as every other chart here."],
        ["Basis", "Consumption-based emissions count everything emitted, in the UK or abroad, to supply the goods and services UK residents buy, plus their own home heating and driving. Emissions from making UK exports are left out, as they count towards the footprints of the countries that buy them (DEFRA's note 2). Territorial emissions are what's released inside the UK's borders, the same basis as every other chart here."],
        ["Calculated here", () => {
          const ly = footprintLatestYear();
          return "No consumption-based data is published below UK level. For each year, this site divides UK consumption-based emissions by the total territorial emissions of every UK local authority in DESNZ's local data (" +
            ukFootprintRatio(ly).toFixed(2) + " in " + ly + ") and multiplies each area's territorial figure by that ratio. Hover over the chart, or show its table, to see the ratio for any year.";
        }],
        ["Denominator", () => {
          const ly = footprintLatestYear();
          const e = DATA.meta.uk_footprint.years[ly];
          const gap = Math.round((1 - e.la_territorial_mt_co2e / e.territorial_mt_co2e) * 100);
          return "DESNZ's local authority figures add up to " + gap + "% less than the UK's national territorial total in " + ly +
            ", because the national total includes emissions DESNZ doesn't assign to any local authority. Dividing by the local authority total keeps the ratio on the same basis as the figures it multiplies, so every UK area's estimate adds up to the UK footprint.";
        }],
        ["UK-wide comparison", () => {
          const years = DATA.meta.uk_footprint.years;
          const first = Math.min(...Object.keys(years).map(Number));
          const ly = footprintLatestYear();
          const change = key => Math.round((years[ly][key] / years[first][key] - 1) * 100);
          return "From " + first + " to " + ly + ", UK territorial emissions fell by " + -change("territorial_mt_co2e") +
            "% and the UK consumption-based footprint by " + -change("consumption_mt_co2e") + "%.";
        }],
        ["Caveat", "Every area gets the same national ratio, which ignores local differences. Higher-income areas tend to have larger footprints, so this probably understates them. Areas with heavy industry release emissions that partly serve consumers elsewhere, so this probably overstates them."],
        ["Time horizon", "DEFRA publishes the footprint on the 100-year basis only. Applying a 100-year ratio to 20-year figures would mix two bases, so the estimate is switched off under the 20-year horizon. See [[horizon-toggle|100-year vs 20-year time horizon]]."],
        ["Latest year", "DEFRA's figures run about a year behind DESNZ's local data. The dashed line stops at DEFRA's latest year rather than reusing an old ratio for later years."],
        ["Target pathways", "Net-zero pathway lines follow territorial figures only, since local and national targets are set on that basis."]
      ],
      link: { href: "https://www.gov.uk/government/statistics/uks-carbon-footprint", label: "gov.uk statistical release" }
    },
    "sector-chart": {
      title: "Emissions by sector or fuel",
      summary: "The same total emissions, split by who caused them (eight sectors) or by what was burned.",
      readIt: [
        "\"By sector\": the sectors are Agriculture, Commercial, Domestic, Industry, Land use & forestry, Public Sector, Transport and Waste.",
        "Land use & forestry is usually negative: a net carbon sink from woodland, hedgerows and soils, which subtracts from the total rather than adding to it.",
        "\"By fuel\": electricity is the emissions from power stations supplying the area, wherever they are. Transport fuel is mostly petrol and diesel. Other fuels are mostly oil, plus some solid fuel, for heating, farm machinery and industry. Livestock, waste & land aren't from burning fuel.",
        "Choose \"By fuel\" and the historical view to see which falls came from cleaner electricity, and which fuels have barely changed. See [[trend-chart|Total emissions over time]].",
        "In the latest-year view, tick \"Show sub-sector detail\" to break each sector or fuel down further, for example Transport into road, rail and other.",
        "Switching the time horizon to \"20-year\" makes Agriculture and Waste noticeably larger, while Transport, Domestic and Commercial barely move. See [[horizon-toggle|100-year vs 20-year time horizon]]."
      ],
      axisNote: () => sectorScaleNoteText,
      method: [
        ["Source", "DESNZ local authority greenhouse gas emissions statistics, each sector summed across its sub-sectors and gases. DESNZ calls Land use & forestry \"LULUCF\": land use, land-use change and forestry."],
        ["Calculated here", "DESNZ doesn't publish totals by fuel. This site adds up its sub-sectors, most of which name a fuel (\"Domestic Gas\", \"Commercial Electricity\"). They come to the same total as the sectors."],
        ["What each fuel includes", "Other fuels are DESNZ's \"Other\" sub-sectors for homes, businesses, public buildings, farms and industry: oil and solid fuels, plus small amounts that aren't fuel, such as some industrial processes. Transport fuel is all of DESNZ's Transport sector. Electricity for trains and electric vehicles counts as electricity."],
        ["Large industrial sites", "DESNZ's \"Large Industrial Installations\" cover several fuels, gas included, and some industrial processes, without saying how much of each. So they're kept separate, and an area's gas can be higher than shown. Anything under 0.1% of an area's emissions is left off the chart by fuel, but is in its table."],
        ["Sub-sector detail", "DESNZ publishes sub-sector figures for every year from 2005, but this site currently includes only the latest two years', so that breakdown isn't available in the historical trend view."],
        ["Composite regions", "Each sector is the sum of that sector's figure across the constituent districts, scaled as described in [[region-toggle|Choosing an area]]."]
      ]
    },
    "gas-chart": {
      title: "Emissions by greenhouse gas",
      summary: "The same total emissions again, split by gas instead of by sector.",
      readIt: [
        "CO2 is almost entirely energy use — heating, electricity, vehicle fuel. CH4 is mostly agriculture (livestock) and waste (landfill). N2O is mostly agriculture, from fertilised soils and manure management.",
        "This is a useful cross-check on the sector chart: two areas can have the same total for very different reasons, one dominated by CO2 from transport and heating, another by CH4 from farming.",
        "Switch the time horizon to \"20-year\" and the CH4 bar roughly triples while CO2 and N2O barely move — the clearest single illustration on this site of what that toggle does. See [[horizon-toggle|100-year vs 20-year time horizon]]."
      ],
      axisNote: () => gasScaleNoteText,
      method: [
        ["Source", "DESNZ publishes three gases at local authority level: CO2, methane (CH4) and nitrous oxide (N2O). Each is already converted to CO2e using the active time horizon."],
        ["Excluded", "Fluorinated gases (HFCs and others), which DESNZ excludes from local authority statistics entirely. They're under 2% of the UK total."],
        ["Composite regions", "Each gas is the sum of that gas's figure across the constituent districts, scaled as described in [[region-toggle|Choosing an area]]."]
      ]
    },
    "generation-chart": {
      title: "Renewable electricity generation by technology",
      summary: "Renewable electricity physically produced within the area, split by technology.",
      dynamicIntro: () => generationNoteText,
      readIt: [
        "The technologies are Solar (photovoltaics), Wind (onshore and offshore), Hydro, Bioenergy & waste, and Other (wave and tidal). Any that make up less than 0.1% of an area's generation are left off its chart, but are in its table.",
        "Under \"% change\", this chart shows only solar, the one technology whose figures are complete. See [[change-toggle|Amounts or % change]].",
        "This is generation, not consumption: how much is produced here, regardless of where it's ultimately used.",
        "\"At least\", \"not published\" and dashed lines mark output DESNZ hides to protect individual plants. The area generated more than its figures show.",
        "The demand comparison is not self-sufficiency. Great Britain runs one shared grid, so local generation is exported and pooled rather than routed to local homes."
      ],
      axisNote: () => generationScaleNoteText,
      method: [
        ["Source", "DESNZ regional renewable electricity statistics, by local authority."],
        ["Coverage", generationCoverageText],
        ["Why the grid matters", "Electricity from a local wind farm or solar array isn't routed to local homes and businesses. It's exported to the grid and pooled with generation from everywhere else, while local demand draws from that same shared pool. A ratio near or above 100% means an area generates roughly as much renewable electricity as it consumes in total — not that it's disconnected from the grid, or self-sufficient in practice."],
        ["Hidden figures", () => generationHiddenText],
        ["Demand comparison", "The electricity consumption figure behind it is published in ktoe and converted here to MWh — see [[energy-unit-toggle|Energy units]]. The energy units option doesn't change the percentage, since it's a ratio of two totals."],
        ["Composite regions", "Each technology is the sum of that technology's figure across the constituent districts, scaled as described in [[region-toggle|Choosing an area]]."]
      ],
      link: { href: "https://www.gov.uk/government/statistics/regional-renewable-statistics", label: "gov.uk statistical release" }
    },
    "consumption-chart": {
      title: "Energy consumption by fuel",
      summary: "All energy burned inside the area — heating, industry and road fuel, not just electricity.",
      readIt: [
        "\"By fuel type\" splits everything into Fossil fuels and Green energy; tick \"Show all fuel types\" to break both down. Hovering a bar shows the same breakdown without ticking the box.",
        "\"By sector\" splits the same total into Domestic, Transport, and Industrial, Commercial and other.",
        "A large \"Industrial, Commercial and other\" share is the signal that a big non-household energy user, not local demand, is driving an area's total.",
        "Oil (petroleum) is typically the largest category, dominated by road transport fuel."
      ],
      axisNote: () => consumptionScaleNoteText,
      method: [
        ["Source", "DESNZ sub-national total final energy consumption, 2005–2024, published in ktoe. The energy units option can show it in the same GWh or kWh-per-person units as the generation chart — see [[energy-unit-toggle|Energy units]]."],
        ["Basis", "Every unit of fuel burned within the local authority's boundary, including fuel used by large industrial sites — oil refining, for instance — to make products consumed elsewhere. It measures fuel burned on-site, not fuel used by local residents and businesses. DESNZ's emissions statistics attribute CO2 by point-source location under separate rules, and don't necessarily move in step with this total."],
        ["Calculated here", "DESNZ publishes six fuel categories — Coal, Manufactured fuels, Petroleum, Gas, Electricity, and Bioenergy and wastes — but doesn't say what generated the electricity, since Great Britain's grid pools generation nationally. This site splits Electricity into \"Fossil fuel electricity\" and \"Renewable electricity\" using DUKES's published national generation mix for that year, applied identically to every area. Hovering either row under \"Show all fuel types\" shows the calculation itself: this area's electricity figure, and that year's DUKES share."],
        ["Why that ratio is uniform", "Since the grid pools everything, no area's actual electricity draw can honestly differ from the national mix based on what's built nearby. Only renewable generation is published by local authority, so netting an area's own renewables off first would credit local green generation while leaving local fossil generation invisible. New Forest is the concrete case: it hosts Marchwood, a roughly 900MW gas-fired power station that no local adjustment can see. Adjusting for local renewables alone would make New Forest look greener than the national average despite that plant sitting inside it. See [[generation-chart|Renewable electricity generation by technology]]."],
        ["Two kinds of \"green\"", "Bioenergy and wastes is a real, measured quantity: fuel actually burned within the area, such as wood pellets, biodiesel and industrial biomass. Renewable electricity is a national statistical estimate applied uniformly to this area's electricity figure. Both are genuinely renewable or low-carbon by official convention, but one is measured here and one is estimated from a national average. The same distinction applies within \"Fossil fuels\": Coal, Manufactured fuels, Petroleum and Gas are measured local combustion, while Fossil fuel electricity is the national-mix estimate."],
        ["What \"Renewable electricity\" covers", "DUKES's renewable-generation figure already includes bioenergy-derived electricity — anaerobic digestion, landfill gas, biomass power stations — alongside solar, wind and hydro, so it isn't solar, wind and hydro only. No further national breakdown by technology is published at this level, so it isn't split further."],
        ["Road transport", "DESNZ's road transport figures are modelled from national and regional fuel sales data apportioned to local authorities, not measured locally."],
        ["Worked example", "Switch to \"By sector\" for New Forest and \"Industrial, Commercial and other\" dwarfs Domestic and Transport combined, driven by oil refining rather than local demand — which is also why New Forest's energy consumption looks high next to its emissions figures elsewhere on this site."],
        ["Composite regions", "Each fuel or sector is the sum of that category's figure across the constituent districts, scaled as described in [[region-toggle|Choosing an area]]."]
      ],
      link: { href: "https://www.gov.uk/government/collections/total-final-energy-consumption-at-sub-national-level", label: "gov.uk statistical release" }
    },
    "general-methodology": {
      title: "Full methodology & sources",
      summary: "Every figure traces back to published DESNZ statistics. The only thing calculated here is the boundary apportionment for the proposed unitaries.",
      // No disclosure on this one: someone who clicked "Full methodology & sources" has already
      // asked for the method, so hiding it behind a second click would be perverse.
      alwaysOpen: true,
      method: [
        ["Primary data source", "DESNZ (Department for Energy Security and Net Zero), “UK local authority and regional greenhouse gas emissions statistics, 2005–2024”, published 25 June 2026."],
        ["Basis", "Territorial emissions — what physically happens within the area's boundary — in kt CO2e (thousand tonnes carbon dioxide equivalent), combining CO2, methane (CH4) and nitrous oxide (N2O)."],
        ["Time horizon", "The default \"100-year\" view is DESNZ's own published figures, weighting CH4 and N2O by their 100-year Global Warming Potential (IPCC AR5: CH4 = 28, N2O = 265, CO2 = 1). The \"20-year\" view is calculated by this site, not DESNZ, by reweighting the same gas quantities using GWP20. See [[horizon-toggle|100-year vs 20-year time horizon]]."],
        ["Current districts & unitaries", "The 11 current districts (Basingstoke and Deane, East Hampshire, Eastleigh, Fareham, Gosport, Hart, Havant, New Forest, Rushmoor, Test Valley, Winchester) and 3 current unitaries (Portsmouth, Southampton, Isle of Wight) are DESNZ's own published district figures, used whole and unadjusted. Each represents the area as it exists today, not an LGR-adjusted fragment."],
        ["Mid-Hampshire boundary", "East Hampshire + Winchester + New Forest + Test Valley, per the Government's minded-to decision of 10 December 2026 (see [[region-toggle|Choosing an area]]). New Forest is included whole. The other three are scaled down to exclude the parishes moving to South East and South West Hampshire under the same decision. No official sub-district emissions data exists, so each one's contribution is reduced by its 2021 Census parish population share instead: East Hampshire to 82.0%, Winchester to 97.7%, Test Valley to 88.8%."],
        ["Limits of the population split", "Apportioning by population assumes every category is spread proportionally to population. That can overstate or understate the share moving out for anything that isn't, such as farmland, a motorway or a single large industrial site. New Forest's oil refinery and gas-fired power station aren't affected, because that district isn't split."],
        ["North Hampshire boundary", "Basingstoke and Deane + Hart + Rushmoor, whole districts. No parishes move in or out, so no population weighting is needed."],
        ["South East Hampshire boundary", "Fareham + Gosport + Havant + Portsmouth, whole districts, plus the parishes moving in from Mid-Hampshire: 18.0% of East Hampshire (Clanfield, Horndean, Rowlands Castle) and 2.3% of Winchester (Newlands), by the same 2021 Census parish population share method."],
        ["South West Hampshire boundary", "Eastleigh + Southampton, whole districts, plus the parishes moving in from Mid-Hampshire: 11.2% of Test Valley (Chilworth, Nursling and Rownhams, Valley Park), by the same method."],
        ["Isle of Wight, Portsmouth, Southampton", "Unaffected by the LGR decision as separate regions in their own right. The Isle of Wight stays a standalone unitary under the new structure too; Portsmouth and Southampton would be absorbed into South East and South West Hampshire respectively under the minded-to decision, but their own figures here are simply today's DESNZ district totals."],
        ["Hampshire and the Solent boundary", "Hampshire County Council + Portsmouth + Southampton + Isle of Wight, per the Hampshire and the Solent Combined County Authority Regulations 2026 (SI 2026/595). Hampshire CC isn't itself a DESNZ-reporting unit, so this is modelled as the sum of all 11 current Hampshire districts plus Portsmouth, Southampton and the Isle of Wight, using whole-district figures throughout. No parish-level adjustment is needed, since it doesn't matter which new unitary those parishes end up in — they stay inside Hampshire and the Solent either way. Equivalently, it's the sum of the four proposed unitaries plus the Isle of Wight, which this site's data pipeline checks against directly."],
        ["Population / per-person", "DESNZ mid-year population estimates, included in the same dataset, summed the same way as emissions for each region — and scaled down per district for Mid-Hampshire, South East and South West Hampshire, as above."],
        ["Update cycle", () => "DESNZ typically publishes new figures each summer, roughly 18–24 months behind the current year. This site's data was last refreshed " + formatIsoDate(DATA.meta.generated) + ", and is updated manually when a new release lands."],
        ["Comparing to other published figures", "DESNZ revises prior years' figures on every release, not just the newest year, so a district's total for a given year can shift slightly between releases. A figure quoted elsewhere — a council webpage, a climate action plan — may be citing an earlier DESNZ release than this site uses. Check the release date before assuming a discrepancy is an error in either source."],
        ["Energy data", () => "Renewable electricity generation by technology (" + yearSpan(energyGenerationYears()) + ") and energy consumption by fuel (" + yearSpan(energyConsumptionYears()) + "), both from DESNZ at local authority level, aggregated to every region here the same way as the emissions figures. See [[generation-chart|Renewable electricity generation by technology]] and [[consumption-chart|Energy consumption by fuel]] for category grouping and unit conversions."],
        ["Estimated footprint", "The trend chart's optional footprint line is the one figure not built from DESNZ local data alone. It scales each area's territorial figure by a UK-wide ratio: UK consumption-based emissions, from DEFRA's carbon footprint statistics, divided by the total of every UK local authority's territorial emissions. See [[footprint-toggle|Estimated consumption footprint]]."],
        ["Data & code", "Every emissions figure traces back to the single published DESNZ CSV linked below, with the affected districts' contributions scaled using 2021 Census parish population shares. Apart from the optional footprint estimate above, nothing else here is estimated or modelled."],
        ["Licence", "Contains public sector information licensed under the Open Government Licence v3.0."]
      ],
      link: { href: "https://www.gov.uk/government/statistics/uk-local-authority-and-regional-greenhouse-gas-emissions-statistics-2005-to-2024/2005-to-2024-uk-local-and-regional-greenhouse-gas-emissions-statistical-release-web-accessible", label: "gov.uk statistical release" }
    }
  };

  // Renders a body/dd string into `el`, turning any [[key|label]] marker into an inline button
  // that opens that entry in this same dialog, and any [[https://…|label]] marker into an external
  // link. Text either side is added as text nodes, so authored content still can't inject markup —
  // the marker syntax is the only thing parsed.
  const CROSS_REF = /\[\[(https:\/\/[^|\]\s]+|[a-z0-9-]+)\|([^\]]+)\]\]/g;

  function renderRichText(el, str) {
    let last = 0;
    str.replace(CROSS_REF, (match, target, label, offset) => {
      if (offset > last) el.appendChild(document.createTextNode(str.slice(last, offset)));
      if (target.startsWith("https://")) {
        const a = document.createElement("a");
        a.href = target; a.target = "_blank"; a.rel = "noopener";
        a.textContent = label;
        el.appendChild(a);
      } else {
        const btn = document.createElement("button");
        btn.className = "info-link";
        btn.type = "button";
        btn.dataset.info = target;
        btn.textContent = label;
        el.appendChild(btn);
      }
      last = offset + match.length;
      return match;
    });
    if (last < str.length) el.appendChild(document.createTextNode(str.slice(last)));
  }

  function appendParagraphs(parent, value, className) {
    const paragraphs = Array.isArray(value) ? value : [value];
    paragraphs.filter(Boolean).forEach(text => {
      const el = document.createElement("p");
      if (className) el.className = className;
      renderRichText(el, text);
      parent.appendChild(el);
    });
  }

  // Whether the "Method, sources & caveats" disclosure starts open. Remembered per browser, so
  // someone who wants the method every time expands it once and every dialog thereafter opens
  // expanded, while a general reader never sees it unless they ask. localStorage can throw
  // outright (private browsing, blocked site data, file:// in some browsers), so every access is
  // guarded and the fall-back is collapsed.
  const METHOD_OPEN_KEY = "hee.methodOpen";

  function methodOpenPref() {
    try { return window.localStorage.getItem(METHOD_OPEN_KEY) === "1"; } catch (e) { return false; }
  }

  function setMethodOpenPref(open) {
    try { window.localStorage.setItem(METHOD_OPEN_KEY, open ? "1" : "0"); } catch (e) { /* not fatal */ }
  }

  function appendMethodRows(parent, info) {
    const dl = document.createElement("dl");
    const rows = (info.method || []).slice();
    // The live axis-setter sentence is always the last row, and drops out entirely under auto
    // scale (where describeSetter returns no text) rather than rendering an empty definition.
    if (info.axisNote) rows.push(["Axis under fixed scale", info.axisNote, "axis"]);
    rows.forEach(([term, definition, rowId]) => {
      const text = typeof definition === "function" ? definition() : definition;
      if (!text) return;
      const dt = document.createElement("dt"); dt.textContent = term;
      const dd = document.createElement("dd");
      if (rowId) dd.dataset.row = rowId;
      renderRichText(dd, text);
      dl.appendChild(dt); dl.appendChild(dd);
    });
    if (dl.childNodes.length) parent.appendChild(dl);
    if (info.link) {
      const p = document.createElement("p");
      p.className = "method-link";
      const a = document.createElement("a");
      a.href = info.link.href; a.target = "_blank"; a.rel = "noopener";
      a.textContent = info.link.label;
      p.appendChild(a);
      parent.appendChild(p);
    }
  }

  // Dialogs opened from inside another dialog stack up, so the breadcrumb can walk back to where
  // the reader came from. Opening one from the page itself is a fresh start and clears the stack.
  let modalStack = [];
  let currentModalKey = null;

  function openModal(key, isCrossRef) {
    if (!INFO_CONTENT[key]) return;
    if (isCrossRef && currentModalKey && currentModalKey !== key) modalStack.push(currentModalKey);
    else if (!isCrossRef) modalStack = [];
    renderModal(key);
  }

  function backModal() {
    const previous = modalStack.pop();
    if (previous) renderModal(previous);
  }

  function renderModal(key) {
    const info = INFO_CONTENT[key];
    if (!info) return;
    currentModalKey = key;

    const overlay = document.getElementById("modal-overlay");
    const body = document.getElementById("modal-body");
    document.getElementById("modal-title").textContent = info.title;

    const back = document.getElementById("modal-back");
    const parentKey = modalStack[modalStack.length - 1];
    back.classList.toggle("is-hidden", !parentKey);
    if (parentKey) {
      back.textContent = "‹ " + INFO_CONTENT[parentKey].title;
      back.setAttribute("aria-label", "Back to " + INFO_CONTENT[parentKey].title);
    }

    clearNode(body);
    if (info.summary) appendParagraphs(body, info.summary, "modal-summary");
    if (info.dynamicIntro) appendParagraphs(body, info.dynamicIntro(), "modal-figure");
    if (info.readIt && info.readIt.length) {
      const ul = document.createElement("ul");
      ul.className = "read-it";
      info.readIt.forEach(text => {
        const li = document.createElement("li");
        renderRichText(li, text);
        ul.appendChild(li);
      });
      body.appendChild(ul);
    }
    if (info.alwaysOpen) {
      appendMethodRows(body, info);
    } else {
      const details = document.createElement("details");
      details.className = "method-block";
      details.open = methodOpenPref();
      const summary = document.createElement("summary");
      summary.textContent = "Method, sources & caveats";
      details.appendChild(summary);
      appendMethodRows(details, info);
      details.addEventListener("toggle", () => setMethodOpenPref(details.open));
      body.appendChild(details);
    }

    body.scrollTop = 0;
    if (overlay.classList.contains("is-hidden")) modalOpener = document.activeElement;
    overlay.classList.remove("is-hidden");
    setPageInert(true);
    overlay.querySelector(".modal").focus();
  }

  // What had the focus when the dialog opened, to give it back on closing.
  let modalOpener = null;

  // While a dialog is open, the page behind it can't be tabbed into or read by a screen reader.
  function setPageInert(inert) {
    document.querySelectorAll("body > header, body > main, body > footer, #dev-banner").forEach(e => e.toggleAttribute("inert", inert));
  }

  function closeModal() {
    const overlay = document.getElementById("modal-overlay");
    if (overlay.classList.contains("is-hidden")) return;
    overlay.classList.add("is-hidden");
    setPageInert(false);
    if (modalOpener) modalOpener.focus({ preventScroll: true });
    modalOpener = null;
    modalStack = [];
    currentModalKey = null;
  }

  // ---------------- wiring ----------------

  // Every chart that should re-render whenever a page-wide control changes (metric, view,
  // horizon, colour theme) or the app first loads. A new chart added to the page must be added
  // here (and to REGION_SCOPED_CHARTS below, if it takes a region) — that's the only place a
  // control-to-chart wiring can now be forgotten, instead of each control handler needing its
  // own hand-maintained list. Some charts here ignore some controls (generation/consumption
  // read currentMetric but not currentHorizon, since GWP reweighting doesn't apply to physical
  // energy volumes) — re-rendering them anyway on every page-wide control is deliberate: it's
  // cheap, and it means "does chart X react to control Y" is answered by that chart's own code,
  // not by whether someone remembered to list it under every applicable handler.
  const PAGE_WIDE_CHARTS = [
    buildTrendChart,
    () => buildSectorChart(currentRegion),
    () => buildGasChart(currentRegion),
    () => buildGenerationChart(currentRegion),
    () => buildConsumptionChart(currentRegion)
  ];

  // The subset of PAGE_WIDE_CHARTS that also needs re-rendering when the region selector
  // changes — now everything, including the trend chart: it used to always plot the same three
  // regions regardless of selection, but now shows the selected region in its hierarchy context
  // (see contextRegions() above), so it's as region-scoped as the rest.
  const REGION_SCOPED_CHARTS = [
    buildTrendChart,
    () => buildSectorChart(currentRegion),
    () => buildGasChart(currentRegion),
    () => buildGenerationChart(currentRegion),
    () => buildConsumptionChart(currentRegion)
  ];

  function renderPageWideCharts() {
    drawnWidth = chartWidth(document.getElementById("trend-chart"));
    PAGE_WIDE_CHARTS.forEach(fn => fn());
  }

  // Charts are drawn to fit their width (see chartWidth()), so draw them again when it changes: a
  // resized window, a rotated phone or a change of zoom.
  let drawnWidth = 0;
  function redrawOnResize() {
    const check = () => {
      if (chartWidth(document.getElementById("trend-chart")) === drawnWidth) return;
      hideTooltip();
      renderPageWideCharts();
    };
    if (window.ResizeObserver) new ResizeObserver(check).observe(document.getElementById("trend-chart"));
    else window.addEventListener("resize", check);
  }

  function renderRegionScopedCharts() {
    REGION_SCOPED_CHARTS.forEach(fn => fn());
  }

  // Every setting a link can carry, besides the region: its URL parameter, the value that stands
  // for "not the default" (every control has two states, so one value is enough), whether it's in
  // effect on screen, and how to set it. `more` names those under "More options", for its button. Used to write the URL, read it, and reset. A new control
  // that changes what a chart shows belongs here. Links in the wild rely on these names, values and
  // defaults, so changing one breaks or alters every link already shared (a major version, see
  // README.md).
  const SETTINGS = [
    { param: "metric", value: "total", isSet: () => currentMetric === "total", set: on => { currentMetric = on ? "total" : "per_capita"; } },
    { param: "view", value: "trend", isSet: () => currentView === "historical", set: on => { currentView = on ? "historical" : "latest"; } },
    { param: "horizon", value: "20", more: "20-year horizon", isSet: () => currentHorizon === "gwp20", set: on => { currentHorizon = on ? "gwp20" : "gwp100"; } },
    { param: "scale", value: "fixed", more: "fixed scale", isSet: () => currentScaleMode === "fixed", set: on => { currentScaleMode = on ? "fixed" : "auto"; } },
    { param: "compare", value: "all", isSet: () => activeCompareMode() === "constituents", set: on => { compareMode = on ? "constituents" : "context"; } },
    { param: "change", value: "1", isSet: () => showChange, set: on => { showChange = on; } },
    { param: "footprint", value: "1", isSet: () => footprintActive(), set: on => { footprintPref = on; } },
    { param: "emissions", value: "fuel", isSet: () => currentSectorView === "fuel", set: on => { currentSectorView = on ? "fuel" : "sector"; } },
    { param: "subsectors", value: "1", isSet: () => currentDetail, set: on => { currentDetail = on; } },
    { param: "units", value: "ktoe", more: "ktoe units", isSet: () => currentEnergyUnit === "toe", set: on => { currentEnergyUnit = on ? "toe" : "kwh"; } },
    { param: "consumption", value: "sector", isSet: () => currentConsumptionView === "sector", set: on => { currentConsumptionView = on ? "sector" : "fuel"; } },
    { param: "fuels", value: "all", isSet: () => currentConsumptionDetail && currentConsumptionView === "fuel", set: on => { currentConsumptionDetail = on; } }
  ];

  // Keeps the URL describing what's on screen, so it can be copied to share exactly that view.
  // Default settings are left out, and so is the region until one is chosen, so the plain address
  // stays plain. Uses replaceState, not pushState:
  // trying out controls is exploratory, not something the Back button should step through.
  // Also shows the Reset link only while there's something to reset.
  function syncUrl() {
    const url = new URL(location.href);
    url.searchParams.delete("region");
    SETTINGS.forEach(s => url.searchParams.delete(s.param));
    if (regionChosen) url.searchParams.set("region", currentRegion);
    const changed = SETTINGS.filter(s => s.isSet());
    changed.forEach(s => url.searchParams.set(s.param, s.value));
    // Says what the charts now show, for someone who can't see them change. Only when it's different.
    const status = document.getElementById("chart-status"), showing = document.getElementById("sector-chart-title").textContent;
    if (status.dataset.showing && status.dataset.showing !== showing) status.textContent = "Charts updated. Now showing " + showing + ".";
    status.dataset.showing = showing;
    if (url.href !== location.href) history.replaceState(null, "", url.pathname + url.search + url.hash);
    document.getElementById("reset-controls").classList.toggle("is-hidden", changed.length === 0);
    // While the panel is closed, its button names what's been changed in it.
    const more = document.getElementById("more-options-toggle");
    const names = more.getAttribute("aria-expanded") === "true" ? "" : changed.filter(s => s.more).map(s => s.more).join(", ");
    more.textContent = "More options" + (names ? ": " + names : "");
  }

  // Sets the region and every setting from the URL. Anything missing or unrecognised gets its
  // default, so an old or mistyped link still opens.
  function readUrl() {
    const params = new URLSearchParams(location.search);
    const region = params.get("region");
    regionChosen = region !== null && Object.hasOwn(REGION_BY_KEY, region);
    currentRegion = regionChosen ? region : "winchester";
    SETTINGS.forEach(s => s.set(params.get(s.param) === s.value));
  }

  // Every setting back to its default, but the same region: someone looking at Gosport wants
  // Gosport's standard view. The site title links to the plain address, which resets that too.
  function resetSettings() {
    SETTINGS.forEach(s => s.set(false));
    syncPageControls();
    renderPageWideCharts();
  }

  // Shows which button of a pair is selected, to screen readers as well as on screen.
  function setSelected(btn, selected) {
    btn.classList.toggle("is-active", selected);
    btn.setAttribute("aria-pressed", String(selected));
  }

  // Makes the page-wide controls show the current settings. The controls belonging to one chart
  // are kept in step by that chart's build function.
  function syncPageControls() {
    [["metric", currentMetric], ["view", currentView], ["show", showChange ? "change" : "amounts"], ["horizon", currentHorizon],
      ["scaleMode", currentScaleMode], ["energyUnit", currentEnergyUnit]].forEach(([name, value]) => {
      const attr = "data-" + name.replace(/[A-Z]/g, c => "-" + c.toLowerCase());
      document.querySelectorAll("[" + attr + "]").forEach(b => setSelected(b, b.dataset[name] === value));
    });
    document.getElementById("region-select").value = currentRegion;
    document.body.classList.toggle("horizon-gwp20", currentHorizon === "gwp20");
    document.getElementById("horizon-banner").classList.toggle("is-hidden", currentHorizon !== "gwp20");
    syncProvisionalChip();
  }

  // The four proposed unitaries follow the Government's "minded-to" LGR decision of 10 December
  // 2026, which isn't final (representations close 12 January 2027) — so selecting one shows a
  // "Provisional" chip that opens the "Choosing an area" dialog explaining why.
  function syncProvisionalChip() {
    const chip = document.getElementById("provisional-chip");
    if (chip) chip.classList.toggle("is-hidden", REGION_BY_KEY[currentRegion].group !== "proposed-unitary");
  }

  function setRegion(regionKey) {
    currentRegion = regionKey;
    regionChosen = true;
    compareMode = "context";
    syncPageControls();
    renderRegionScopedCharts();
  }

  // Wired to the trend chart's "Compare…" checkbox — independent of setRegion()
  // since toggling it shouldn't reset the selected region, only which set of regions the trend
  // chart plots (see contextRegionKeys()).
  function setCompareMode(mode) {
    compareMode = mode;
    buildTrendChart();
  }

  function setMetric(metric) {
    currentMetric = metric;
    syncPageControls();
    renderPageWideCharts();
  }

  // Page-wide (not per-chart) for the same reason as setMetric/setHorizon above: it's one
  // control-to-chart wiring answered by PAGE_WIDE_CHARTS rather than a hand-picked chart list,
  // even though only generation/consumption actually read currentEnergyUnit.
  function setEnergyUnit(unit) {
    currentEnergyUnit = unit;
    syncPageControls();
    renderPageWideCharts();
  }

  // Page-wide for the same reason as setEnergyUnit above — one wiring via PAGE_WIDE_CHARTS,
  // even though only generation/consumption read currentScaleMode.
  function setScaleMode(mode) {
    currentScaleMode = mode;
    syncPageControls();
    renderPageWideCharts();
  }

  function setView(view) {
    currentView = view;
    syncPageControls();
    renderPageWideCharts();
  }

  function setShowChange(on) {
    showChange = on;
    syncPageControls();
    renderPageWideCharts();
  }

  // Horizon is deliberately page-wide (not a per-chart control): it changes which numbers are
  // "true" everywhere at once, so a body-level class lets CSS reinforce that (e.g. a themed
  // banner) rather than just re-rendering the two charts in isolation.
  function setHorizon(horizon) {
    currentHorizon = horizon;
    syncPageControls();
    renderPageWideCharts();
  }

  // Tells the stylesheet how tall the pinned bars are: the control panel, which More options sits
  // under while it's open, and the two together, so that jumps to a chart land below both.
  function updatePinnedHeights() {
    const h = document.getElementById("control-panel").offsetHeight, more = document.getElementById("more");
    const style = document.documentElement.style;
    style.setProperty("--control-panel-h", h + "px");
    style.setProperty("--pinned-h", h + (more.classList.contains("is-open") ? more.offsetHeight : 0) + "px");
  }

  function setupStickyOffset() {
    updatePinnedHeights();
    if (window.ResizeObserver) ["control-panel", "more"].forEach(id => new ResizeObserver(updatePinnedHeights).observe(document.getElementById(id)));
    else window.addEventListener("resize", updatePinnedHeights);
  }

  function setMoreOptions(open) {
    document.getElementById("more").classList.toggle("is-open", open);
    document.getElementById("more-options").classList.toggle("is-hidden", !open);
    document.getElementById("more-options-toggle").setAttribute("aria-expanded", String(open));
    updatePinnedHeights();
  }

  // Changing a setting can change the height of any chart, which would move the one being looked at, or
  // shorten the page so that the browser scrolls up to its new end. So holdPage() notes where that
  // chart is before a control's handler runs, and releasePage() puts it back afterwards.
  let held = null, naturalHeight = 0;

  function holdPage(ev) {
    const pinned = document.getElementById(document.getElementById("more").classList.contains("is-open") ? "more" : "control-panel");
    const top = pinned.getBoundingClientRect().bottom;
    held = null;
    // At the top of the page, let things move as usual.
    if (document.querySelector(".section-title").getBoundingClientRect().top >= top) return;
    const visible = e => { const r = e.getBoundingClientRect(); return Math.min(r.bottom, window.innerHeight) - Math.max(r.top, top); };
    // The chart the control belongs to, or for a page-wide one, whichever fills most of the screen.
    const card = ev.target.closest(".card") || Array.from(document.querySelectorAll(".card")).reduce((a, b) => (visible(b) > visible(a) ? b : a));
    const main = document.querySelector("main");
    held = { card: card, top: card.getBoundingClientRect().top };
    main.style.minHeight = main.offsetHeight + "px";
  }

  function releasePage() {
    if (!held) return;
    const main = document.querySelector("main"), root = document.documentElement;
    const target = window.scrollY + held.card.getBoundingClientRect().top - held.top;
    held = null;
    main.style.minHeight = "";
    naturalHeight = root.scrollHeight;
    // If the page is now too short to stay put, leave a gap above the footer until it's scrolled away.
    const gap = target + root.clientHeight - naturalHeight;
    if (gap > 0) main.style.minHeight = main.offsetHeight + gap + "px";
    window.scrollTo(0, target);
  }

  function dropGap() {
    const main = document.querySelector("main"), root = document.documentElement;
    if (!held && main.style.minHeight && window.scrollY + root.clientHeight <= naturalHeight) main.style.minHeight = "";
  }

  function wireEvents() {
    setupStickyOffset();

    document.getElementById("region-select").addEventListener("change", (ev) => setRegion(ev.target.value));

    document.getElementById("more-options-toggle").addEventListener("click", (ev) =>
      setMoreOptions(ev.currentTarget.getAttribute("aria-expanded") === "false"));

    document.getElementById("compare-constituents-toggle").addEventListener("change", (ev) => {
      setCompareMode(ev.target.checked ? "constituents" : "context");
    });

    document.getElementById("footprint-toggle").addEventListener("change", (ev) => {
      footprintPref = ev.target.checked;
      buildTrendChart();
    });

    document.querySelectorAll("[data-metric]").forEach(btn => {
      btn.addEventListener("click", () => setMetric(btn.dataset.metric));
    });
    document.querySelectorAll("[data-view]").forEach(btn => {
      btn.addEventListener("click", () => setView(btn.dataset.view));
    });
    document.querySelectorAll("[data-show]").forEach(btn => {
      btn.addEventListener("click", () => setShowChange(btn.dataset.show === "change"));
    });
    document.querySelectorAll("[data-horizon]").forEach(btn => {
      btn.addEventListener("click", () => setHorizon(btn.dataset.horizon));
    });
    document.querySelectorAll("[data-energy-unit]").forEach(btn => {
      btn.addEventListener("click", () => setEnergyUnit(btn.dataset.energyUnit));
    });
    document.querySelectorAll("[data-scale-mode]").forEach(btn => {
      btn.addEventListener("click", () => setScaleMode(btn.dataset.scaleMode));
    });

    document.getElementById("sector-detail-toggle").addEventListener("change", (ev) => {
      currentDetail = ev.target.checked;
      buildSectorChart(currentRegion);
    });

    document.querySelectorAll("[data-sector-view]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentSectorView = btn.dataset.sectorView;
        buildSectorChart(currentRegion);
      });
    });

    document.getElementById("consumption-detail-toggle").addEventListener("change", (ev) => {
      currentConsumptionDetail = ev.target.checked;
      buildConsumptionChart(currentRegion);
    });

    document.querySelectorAll("[data-consumption-view]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentConsumptionView = btn.dataset.consumptionView;
        buildConsumptionChart(currentRegion);
      });
    });

    // On the way up from any control, after its own handler has run, so no handler has to remember
    // to update the URL.
    // holdPage runs on the way down, before that handler.
    ["change", "click"].forEach(type => {
      const dashboard = document.getElementById("panel-dashboard");
      dashboard.addEventListener(type, holdPage, true);
      dashboard.addEventListener(type, () => { syncUrl(); releasePage(); });
    });
    window.addEventListener("scroll", dropGap, { passive: true });

    // Reset hides itself once there's nothing to reset, so move focus on rather than lose it.
    document.getElementById("reset-controls").addEventListener("click", () => {
      resetSettings();
      document.querySelector("[data-metric].is-active").focus({ preventScroll: true });
    });
    // The page's own address without any settings, wherever it's hosted, including from disk.
    document.getElementById("site-title").href = location.pathname;

    // Delegated, not bound per-button at wire-up: the cross-reference buttons inside a dialog's
    // own body ([[key|label]], see renderRichText) are created after this runs, every time a
    // dialog opens, so a static querySelectorAll would never see them.
    document.addEventListener("click", (ev) => {
      const btn = ev.target.closest && ev.target.closest("[data-info]");
      if (btn) openModal(btn.dataset.info, !!btn.closest("#modal-body"));
    });
    document.getElementById("modal-back").addEventListener("click", backModal);
    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("modal-overlay").addEventListener("click", (ev) => {
      if (ev.target.id === "modal-overlay") closeModal();
    });
    document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") { hideTooltip(); closeModal(); } });
    // Before the chart's own click handler, which may show another.
    document.addEventListener("pointerdown", (ev) => { if (tooltipEl && !tooltipEl.contains(ev.target)) hideTooltip(); }, true);

    document.querySelectorAll(".table-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.target);
        const hidden = target.classList.toggle("is-hidden");
        btn.textContent = hidden ? "Show as table" : "Hide table";
        labelTable(btn.dataset.target.replace("-table", ""));
      });
    });

    if (window.matchMedia) {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", renderPageWideCharts);
    }
  }

  // The development version is this repo's own GitHub Pages copy, at exactly DEV_HOST/DEV_PATH,
  // shared for feedback. Every other copy is a packaged release (package_site.py), wherever it's
  // hosted (the release repo's Pages site, a custom domain, another organisation's server), so
  // only that one address is recognised rather than a list of release hosts. Detected by address
  // rather than a per-deploy flag, so the release ships the same code the tests ran against. The
  // dev banner links to PUBLIC_URL, where a release is hosted, so anyone who lands on the dev copy
  // can find the stable one.
  const PUBLIC_URL = "https://emissions.winacc.org.uk/";
  const DEV_HOST = "garethj.github.io";
  const DEV_PATH = "hampshire-emissions-explorer";

  function deploymentKind(hostname, pathname) {
    const firstSegment = (pathname || "").split("/")[1] || "";
    return (hostname || "").toLowerCase() === DEV_HOST && firstSegment.toLowerCase() === DEV_PATH
      ? "dev" : "public";
  }

  function showDevBanner() {
    if (deploymentKind(location.hostname, location.pathname) !== "dev") return;
    const banner = document.getElementById("dev-banner");
    if (PUBLIC_URL) {
      banner.append(" ");
      const link = document.createElement("a");
      link.href = PUBLIC_URL;
      link.textContent = "Go to the public version";
      banner.append(link);
    }
    banner.classList.remove("is-hidden");
  }

  function init() {
    showDevBanner();
    if (!window.MHE_DATA) {
      document.getElementById("trend-chart").textContent = "Could not load emissions data: data/mid_hampshire_emissions.js did not load.";
      return;
    }
    DATA = window.MHE_DATA;
    ENERGY_DATA = window.MHE_ENERGY_DATA || null;
    initRegions();
    populateRegionSelect();
    wireEvents();
    readUrl();
    syncPageControls();
    renderPageWideCharts();
    syncUrl();
    redrawOnResize();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
