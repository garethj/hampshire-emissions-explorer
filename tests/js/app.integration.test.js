"use strict";
// Integration tests for assets/js/app.js, run against the real index.html + app.js (unmodified)
// in jsdom — see helpers/loadApp.js. These drive the actual DOM controls (region select, metric/
// view/horizon toggles, checkboxes) the way a user would, and check two things per control
// combination: (1) nothing throws, across every one of the 19 regions, and (2) numbers rendered
// into the on-page tables are self-consistent with the underlying DATA/ENERGY_DATA the page
// loaded — i.e. the JS layer's per-control-combination arithmetic (division for per-capita/per-
// person, region-hierarchy traversal, gwp20 swap) correctly reflects the pre-computed JSON, which
// data/tests/test_committed_data.py already validates independently in Python.

const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp, takePageErrors, fireChange, fireClick, getData, tableRows } = require("./helpers/loadApp");

// No test may leave an uncaught page error behind, whatever it set out to check.
test.afterEach(() => {
  assert.deepEqual(takePageErrors(), [], "the page threw an uncaught error during this test");
});

// The number in a table cell, ignoring anything after it in brackets.
function num(text) {
  return Number(String(text).replace(/\(.*/, "").replace(/[^0-9.-]/g, ""));
}

// "constituents" ticks the trend chart's "Compare…" box, "context" unticks it.
// Does nothing while the box is unavailable, as for a reader.
function setCompare(window, mode) {
  const box = window.document.getElementById("compare-constituents-toggle");
  if (box.disabled) return;
  box.checked = mode === "constituents";
  fireChange(window, box);
}

// Clicks "% change", or "Amounts".
function setChange(window, on) {
  fireClick(window, window.document.querySelector(`[data-show="${on ? "change" : "amounts"}"]`));
}

// Generation is shown only up to the latest year emissions and consumption also cover.
function latestShownGenerationYear(DATA, ENERGY_DATA) {
  return Math.max(...ENERGY_DATA.meta.generation_years.filter((y) =>
    DATA.meta.years.includes(y) && ENERGY_DATA.meta.consumption_years.includes(y)));
}

test("loads with the default region (Winchester) and no console errors", async () => {
  const dom = await loadApp();
  const { window } = dom;
  assert.equal(window.document.getElementById("region-select").value, "winchester");
  assert.match(window.document.getElementById("sector-chart-title").textContent, /^Winchester/);
  assert.deepEqual(dom.errors, []);
});

test("deep link (?region=) opens directly into that region", async () => {
  const dom = await loadApp({ region: "eastleigh" });
  assert.equal(dom.window.document.getElementById("region-select").value, "eastleigh");
  assert.deepEqual(dom.errors, []);
});

test("deep link with an unknown region key falls back to Winchester", async () => {
  const dom = await loadApp({ region: "not-a-real-region" });
  assert.equal(dom.window.document.getElementById("region-select").value, "winchester");
  assert.deepEqual(dom.errors, []);
});

test("every region in region_index can be selected, in every metric/view/horizon combination, without error", async () => {
  const dom = await loadApp();
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;
  const sel = doc.getElementById("region-select");

  for (const r of DATA.meta.region_index) {
    sel.value = r.key;
    fireChange(window, sel);
    for (const view of ["latest", "historical"]) {
      fireClick(window, doc.querySelector(`[data-view="${view}"]`));
      for (const metric of ["per_capita", "total"]) {
        fireClick(window, doc.querySelector(`[data-metric="${metric}"]`));
        for (const horizon of ["gwp100", "gwp20"]) {
          fireClick(window, doc.querySelector(`[data-horizon="${horizon}"]`));
        }
      }
    }
  }

  assert.deepEqual(dom.errors, [], `unexpected error(s) while cycling every region x control combination: ${dom.errors.map(String)}`);
});

test("choosing a region puts it in the URL, Winchester included, but the default doesn't", async () => {
  const dom = await loadApp();
  const { window } = dom;
  const doc = window.document;
  const sel = doc.getElementById("region-select");

  sel.value = "portsmouth";
  fireChange(window, sel);
  assert.equal(new window.URL(window.location.href).searchParams.get("region"), "portsmouth");

  sel.value = "winchester";
  fireChange(window, sel);
  assert.equal(window.location.search, "?region=winchester");

  // A link that names Winchester keeps saying so, including after a reset.
  const linked = (await loadApp({ search: "?region=winchester&metric=total" })).window;
  assert.equal(linked.location.search, "?region=winchester&metric=total");
  fireClick(linked, linked.document.getElementById("reset-controls"));
  assert.equal(linked.location.search, "?region=winchester");

  // Nobody has chosen a region here, so there's none to name.
  const plain = (await loadApp()).window;
  assert.equal(plain.location.search, "");
  fireClick(plain, plain.document.querySelector('[data-metric="total"]'));
  assert.equal(plain.location.search, "?metric=total");
});

test("historical trend table's per-capita values match DATA for the selected region", async () => {
  const dom = await loadApp({ region: "isle-of-wight" });
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;
  fireClick(window, doc.querySelector('[data-view="historical"]'));

  const rows = tableRows(window, "trend-table");
  const years = DATA.meta.years;
  assert.equal(rows.length, years.length);

  // Context mode's first column is the selected region itself (self, then ancestors) — check a
  // handful of years rather than all, to keep this fast.
  [0, Math.floor(years.length / 2), years.length - 1].forEach((i) => {
    const year = years[i];
    const expected = DATA.regions["isle-of-wight"].years[year].per_capita_t_co2e;
    assert.ok(Math.abs(num(rows[i][1]) - expected) < 0.02,
      `year ${year}: table shows ${rows[i][1]}, DATA has ${expected}`);
  });
});

test("switching metric to Totals renders total_kt_co2e, not per-capita", async () => {
  const dom = await loadApp({ region: "hart" });
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;
  fireClick(window, doc.querySelector('[data-view="historical"]'));
  fireClick(window, doc.querySelector('[data-metric="total"]'));

  const rows = tableRows(window, "trend-table");
  const years = DATA.meta.years;
  const lastIdx = years.length - 1;
  const expected = DATA.regions["hart"].years[years[lastIdx]].total_kt_co2e;
  assert.ok(Math.abs(num(rows[lastIdx][1]) - expected) < 1,
    `table shows ${rows[lastIdx][1]}, DATA total_kt_co2e is ${expected}`);
});

test("switching horizon to 20-year renders gwp20 figures and shows the banner", async () => {
  const dom = await loadApp({ region: "new-forest" });
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;
  fireClick(window, doc.querySelector('[data-view="historical"]'));
  fireClick(window, doc.querySelector('[data-horizon="gwp20"]'));

  assert.ok(!doc.getElementById("horizon-banner").classList.contains("is-hidden"));
  assert.ok(doc.body.classList.contains("horizon-gwp20"));

  const rows = tableRows(window, "trend-table");
  const years = DATA.meta.years;
  const lastIdx = years.length - 1;
  const expected = DATA.regions["new-forest"].years[years[lastIdx]].gwp20.per_capita_t_co2e;
  assert.ok(Math.abs(num(rows[lastIdx][1]) - expected) < 0.02,
    `table shows ${rows[lastIdx][1]}, DATA gwp20 per-capita is ${expected}`);

  fireClick(window, doc.querySelector('[data-horizon="gwp100"]'));
  assert.ok(doc.getElementById("horizon-banner").classList.contains("is-hidden"));
  assert.ok(!doc.body.classList.contains("horizon-gwp20"));
});

test("sector table rows sum to the same total shown in the trend chart, for total and per-capita", async () => {
  const dom = await loadApp({ region: "gosport" });
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;

  for (const metric of ["per_capita", "total"]) {
    fireClick(window, doc.querySelector(`[data-metric="${metric}"]`));
    const rows = tableRows(window, "sector-table");
    const sum = rows.reduce((acc, row) => acc + num(row[1]), 0);
    const ly = DATA.meta.years[DATA.meta.years.length - 1];
    const yd = DATA.regions["gosport"].years[ly];
    const expectedTotal = metric === "total" ? yd.total_kt_co2e : yd.per_capita_t_co2e;
    const tolerance = metric === "total" ? 1 : 0.05;
    assert.ok(Math.abs(sum - expectedTotal) < tolerance,
      `${metric}: sector rows sum to ${sum}, expected ~${expectedTotal}`);
  }
});

test("the comparison box shows the right sibling count for a leaf region vs a hub region", async () => {
  const dom = await loadApp({ region: "eastleigh" }); // leaf: current district under south-west-hampshire
  const { window } = dom;
  const doc = window.document;
  const compare = (mode) => setCompare(window, mode);

  // The legend (and its .legend-item nodes) only exist in the historical view.
  fireClick(window, doc.querySelector('[data-view="historical"]'));

  compare("constituents");
  // south-west-hampshire's children: eastleigh, southampton
  assert.equal(doc.querySelectorAll("#trend-chart .legend-item:not(.is-reference)").length, 2);

  // context mode (self + ancestors up to Hampshire and the Solent): eastleigh -> south-west-hampshire -> hampshire-solent
  compare("context");
  assert.equal(doc.querySelectorAll("#trend-chart .legend-item:not(.is-reference)").length, 3);
});

test("Hampshire's constituents are its 11 districts, ranked, on every metric and horizon", async () => {
  const dom = await loadApp({ region: "hampshire" });
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;
  const districts = DATA.meta.region_index.filter((r) => r.group === "historic-district");
  assert.equal(districts.length, 11);
  const ly = DATA.meta.years[DATA.meta.years.length - 1];
  setCompare(window, "constituents");
  for (const metric of ["total", "per_capita"]) {
    for (const horizon of ["gwp100", "gwp20"]) {
      fireClick(window, doc.querySelector(`[data-metric="${metric}"]`));
      fireClick(window, doc.querySelector(`[data-horizon="${horizon}"]`));
      const combo = `${metric} ${horizon}`;
      const field = metric === "total" ? "total_kt_co2e" : "per_capita_t_co2e";
      const at = (k) => { const yd = DATA.regions[k].years[ly]; return (horizon === "gwp20" ? yd.gwp20 : yd)[field]; };
      const ranked = districts.slice().sort((a, b) => at(b.key) - at(a.key));

      assert.match(doc.getElementById("trend-chart-title").textContent, /Hampshire's 11 districts$/, combo);
      const rows = tableRows(window, "trend-table").filter((r) => !/^UK/.test(r[0]));
      assert.equal(rows.map((r) => r[0]).join(), ranked.map((r) => r.name).join(), combo);
      rows.forEach((r, i) => assert.ok(Math.abs(num(r[1]) - at(ranked[i].key)) < 0.06, `${combo}: ${r}`));
      // One bar per district, plus the UK average per person only.
      assert.equal(doc.querySelectorAll("#trend-chart .trend-row-bar:not(.uk-reference)").length, 11, combo);
      assert.equal(doc.querySelectorAll("#trend-chart .uk-reference").length, metric === "total" ? 0 : 1, combo);
    }
  }
  assert.deepEqual(dom.errors, []);
});

test("Hampshire's constituents are latest-year only, and come back after the trend view", async () => {
  const { window } = await loadApp({ region: "hampshire" });
  const doc = window.document;
  const box = doc.getElementById("compare-constituents-toggle");
  const group = doc.getElementById("compare-constituents-toggle-group");
  setCompare(window, "constituents");
  fireClick(window, doc.querySelector('[data-view="historical"]'));
  assert.ok(box.disabled && !box.checked);
  assert.ok(group.classList.contains("is-hidden"));
  assert.equal(doc.querySelectorAll("#trend-chart .legend-item:not(.is-reference)").length, 2); // itself and the region
  fireClick(window, doc.querySelector('[data-view="latest"]'));
  assert.ok(!box.disabled && box.checked);
  assert.ok(!group.classList.contains("is-hidden"));

  // Any other region can be compared in both views, and changing region unticks the box.
  const sel = doc.getElementById("region-select");
  sel.value = "hampshire-solent";
  fireChange(window, sel);
  assert.equal(box.checked, false);
  fireClick(window, doc.querySelector('[data-view="historical"]'));
  assert.equal(box.disabled, false);
});

// Each setting a link can carry: the control that turns it on, and any setting it needs first.
const LINK_SETTINGS = {
  "metric=total": '[data-metric="total"]',
  "view=trend": '[data-view="historical"]',
  "horizon=20": '[data-horizon="gwp20"]',
  "scale=fixed": '[data-scale-mode="fixed"]',
  "compare=all": "#compare-constituents-toggle",
  "change=1": '[data-show="change"]',
  "footprint=1": "#footprint-toggle",
  "emissions=fuel": '[data-sector-view="fuel"]',
  "subsectors=1": "#sector-detail-toggle",
  "units=ktoe": '[data-energy-unit="toe"]',
  "consumption=sector": '[data-consumption-view="sector"]',
  "fuels=all": "#consumption-detail-toggle",
};

function use(window, selector) {
  const control = window.document.querySelector(selector);
  if (control.type === "checkbox") {
    control.checked = !control.checked;
    fireChange(window, control);
  } else {
    fireClick(window, control);
  }
}

// Everything a reader sees that a setting could change: titles, charts, tables and control states.
function screen(window) {
  const panel = window.document.getElementById("panel-dashboard").cloneNode(true);
  const boxes = Array.from(window.document.querySelectorAll("#panel-dashboard input")).map((b) => `${b.id}:${b.checked}:${b.disabled}`);
  return panel.innerHTML + boxes.join();
}

test("the URL carries every setting, and opening it shows exactly the same screen", async () => {
  const sets = [
    ...Object.keys(LINK_SETTINGS).filter((s) => s !== "footprint=1").map((s) => [s]),
    ["view=trend", "footprint=1"],
    ["metric=total", "compare=all", "change=1"],
    ["metric=total", "view=trend", "scale=fixed", "compare=all", "change=1", "footprint=1", "units=ktoe", "consumption=sector"],
    ["horizon=20", "emissions=fuel", "subsectors=1", "fuels=all"],
    ["view=trend", "scale=fixed", "emissions=fuel"],
  ];
  for (const region of ["winchester", "south-west-hampshire", "hampshire-solent"]) {
    for (const settings of sets) {
      const { window } = await loadApp({ region });
      settings.forEach((s) => use(window, LINK_SETTINGS[s]));
      const expected = [`region=${region}`].concat(settings);
      assert.equal(window.location.search, "?" + expected.join("&"));

      const copy = await loadApp({ search: window.location.search });
      assert.equal(copy.window.location.search, window.location.search);
      assert.ok(screen(copy.window) === screen(window), `${window.location.search} opened a different screen`);
    }
  }
});

test("the plain address stays plain, and turning a setting off takes it out of the URL", async () => {
  const { window } = await loadApp();
  assert.equal(window.location.search, "");
  Object.values(LINK_SETTINGS).forEach((selector) => assert.ok(window.document.querySelector(selector), selector));
  setChange(window, true);
  assert.equal(window.location.search, "?change=1");
  setChange(window, false);
  assert.equal(window.location.search, "");
  assert.equal(window.history.length, 1, "settings shouldn't add Back button stops");
});

test("the URL leaves out a ticked setting that isn't in effect, and a change of region drops the comparison", async () => {
  const { window } = await loadApp({ search: "?view=trend&footprint=1&compare=all" });
  const doc = window.document;
  use(window, '[data-view="latest"]');
  assert.equal(window.location.search, "?compare=all");
  const sel = doc.getElementById("region-select");
  sel.value = "gosport";
  fireChange(window, sel);
  assert.equal(window.location.search, "?region=gosport");
});

test("a link with unrecognised settings opens on the defaults, and other parameters are left alone", async () => {
  const plain = await loadApp();
  const dom = await loadApp({ search: "?region=constructor&metric=nonsense&view=&change=yes&utm_source=newsletter" });
  assert.equal(dom.window.location.search, "?utm_source=newsletter");
  assert.ok(screen(dom.window) === screen(plain.window));
});

test("Reset shows only when a setting has changed, and restores every default but the region", async () => {
  const plain = await loadApp({ region: "gosport" });
  const { window } = await loadApp({ search: "?region=gosport&metric=total&view=trend&horizon=20&scale=fixed&compare=all&change=1&units=ktoe&consumption=sector" });
  const reset = window.document.getElementById("reset-controls");
  assert.ok(plain.window.document.getElementById("reset-controls").classList.contains("is-hidden"));
  assert.ok(!reset.classList.contains("is-hidden"));
  fireClick(window, reset);
  assert.equal(window.location.search, "?region=gosport");
  assert.ok(reset.classList.contains("is-hidden"));
  assert.ok(screen(window) === screen(plain.window), "Reset left something changed");
  assert.equal(window.document.activeElement.dataset.metric, "per_capita");

  // Including a choice that's remembered but not in effect.
  use(window, '[data-view="historical"]');
  use(window, "#footprint-toggle");
  use(window, '[data-view="latest"]');
  use(window, '[data-metric="total"]');
  fireClick(window, reset);
  use(window, '[data-view="historical"]');
  assert.equal(window.document.getElementById("footprint-toggle").checked, false);
});

test("the site title links to the plain address, wherever the site is hosted", async () => {
  const { window } = await loadApp({ base: "http://localhost/some/folder/", search: "?region=gosport&metric=total" });
  assert.equal(window.document.getElementById("site-title").href, "http://localhost/some/folder/");
});

test("every chart has a description with its figures, and its table and button are named after it", async () => {
  for (const view of ["latest", "historical"]) {
    const { window } = await loadApp({ region: "gosport" });
    const doc = window.document;
    fireClick(window, doc.querySelector(`[data-view="${view}"]`));
    for (const name of ["trend", "sector", "gas", "generation", "consumption"]) {
      const title = doc.getElementById(`${name}-chart-title`).textContent;
      const svg = doc.querySelector(`#${name}-chart svg`);
      const label = svg.getAttribute("aria-label");
      assert.equal(svg.getAttribute("role"), "img");
      assert.ok(label.startsWith(title + ". " + (view === "latest" ? "Bar" : "Line") + " chart."), label);
      assert.ok(!/undefined|NaN|null/.test(label), label);
      const btn = doc.querySelector(`[data-target="${name}-table"]`);
      assert.equal(btn.getAttribute("aria-label"), "Show as table: " + title);
      assert.equal(btn.getAttribute("aria-expanded"), "false");
      fireClick(window, btn);
      assert.equal(btn.getAttribute("aria-label"), "Hide table: " + title);
      assert.equal(btn.getAttribute("aria-expanded"), "true");
      assert.equal(doc.getElementById(`${name}-table`).getAttribute("aria-label"), title + ", as a table");
      doc.querySelectorAll(`#${name}-table thead th`).forEach((th) => assert.equal(th.scope, "col"));
      doc.querySelectorAll(`#${name}-table tbody tr`).forEach((tr) => assert.equal(tr.firstChild.scope, "row"));
      // The latest figure in the first data row is one the description gives too.
      const rows = tableRows(window, `${name}-table`);
      const figure = view === "latest" ? rows[0][1] : rows[rows.length - 1][1].replace(/ \(.*/, "");
      assert.ok(label.includes(figure), `${name} ${view}: ${figure} not in "${label}"`);
    }
  }
});

test("every figure in every chart's pop-ups is in its table, so nothing needs a mouse", async () => {
  // A pop-up's breakdown of a sector or fuel group is in the table with the detail box ticked.
  const settings = ["", "&metric=total", "&view=trend", "&view=trend&metric=total", "&view=trend&footprint=1", "&view=trend&change=1&footprint=1", "&change=1", "&change=1&metric=total&emissions=fuel", "&view=trend&change=1&metric=total&emissions=fuel",
    "&emissions=fuel", "&view=trend&emissions=fuel", "&units=ktoe&consumption=sector", "&view=trend&units=ktoe&consumption=sector", "&view=trend&metric=total&compare=all&horizon=20"];
  const detail = "&subsectors=1&fuels=all";
  const figures = (text) => text.replace(/CO2e?|DUKES \d{4}|(vs|since) \d{4}/g, "").match(/\d[\d,]*(\.\d+)?/g) || [];
  let checked = 0;
  for (const region of ["winchester", "hampshire"]) {
    for (const setting of region === "hampshire" ? ["", "&change=1&compare=all"] : settings.concat(settings.filter((s) => !/consumption/.test(s)).map((s) => s + detail))) {
      const search = `?region=${region}${setting}`;
      const { window } = await loadApp({ search });
      const detailed = (await loadApp({ search: search.replace(detail, "") + detail })).window;
      const doc = window.document;
      window.Element.prototype.getBoundingClientRect = () => ({ left: 0, top: 0, width: 860, height: 340 });
      for (const name of ["trend", "sector", "gas", "generation", "consumption"]) {
        const lines = !!doc.querySelector(`#${name}-chart .legend`);
        // On a line chart, only the row for the pop-up's year will do.
        const tableText = (year) => [window, detailed].flatMap((w) => Array.from(w.document.querySelectorAll(`#${name}-table ${lines ? "tbody tr" : "table"}`)))
          .filter((e) => !lines || e.firstChild.textContent.startsWith(year)).map((e) => Array.from(e.querySelectorAll("caption, th, td")).map((c) => c.textContent).join(" | ")).join(" | ");
        const targets = Array.from(doc.querySelectorAll(`#${name}-chart rect`)).filter((e) => e.style.cursor === "pointer");
        assert.ok(targets.length);
        for (const target of targets) {
          for (let x = lines ? 60 : 0; x <= (lines ? 840 : 0); x += 12) {
            const ev = new window.Event("pointermove");
            Object.assign(ev, { clientX: x, clientY: 0 });
            target.dispatchEvent(ev);
            const tip = doc.querySelector(".viz-tooltip");
            const inTable = new Set(figures(tableText(tip.querySelector(".tt-title").textContent.slice(0, 4))));
            tip.querySelectorAll(".tt-val").forEach((v) => figures(v.textContent).forEach((f) => {
              checked++;
              assert.ok(inTable.has(f), `${search} ${name}: ${f} (from "${v.parentElement.textContent}" in "${tip.firstChild.textContent}") isn't in the table`);
            }));
          }
        }
      }
    }
  }
  assert.ok(checked > 5000, `only ${checked} figures checked`);
});

test("emissions by fuel: switches, adds up, and leaves out what an area hardly has", async () => {
  const { window, errors } = await loadApp({ region: "winchester" });
  const doc = window.document;
  const labels = () => Array.from(doc.querySelectorAll('#sector-chart svg text[text-anchor="end"]')).map((t) => t.textContent);
  const cells = () => Array.from(doc.querySelectorAll("#sector-table tbody tr")).map((r) => Array.from(r.children).map((c) => c.textContent));
  const fuels = window.MHE_DATA.regions.winchester.years[window.MHE_DATA.meta.years.at(-1)].fuels_kt_co2e;
  fireClick(window, doc.querySelector('[data-metric="total"]'));
  fireClick(window, doc.querySelector('[data-sector-view="fuel"]'));

  assert.match(doc.getElementById("sector-chart-title").textContent, /^Winchester emissions by fuel, /);
  // Biggest first. Winchester has no large industrial sites, so only the table lists them.
  const order = Object.keys(fuels).sort((a, b) => fuels[b] - fuels[a]);
  assert.deepEqual(cells().map((r) => r[0]), order);
  assert.deepEqual(labels(), order.filter((f) => f !== "Large industrial sites"));
  assert.ok(Math.abs(cells().reduce((sum, r) => sum + parseFloat(r[2]), 0) - 100) < 0.5);

  const box = doc.getElementById("sector-detail-toggle");
  box.checked = true;
  fireChange(window, box);
  assert.ok(cells().some((r) => r[0] === "Gas" && r[1] === "Domestic Gas"));
  assert.ok(labels().includes("Gas — Domestic"), labels().join());

  const names = () => Array.from(doc.querySelectorAll("#sector-chart .line-label")).map((e) => e.textContent);
  fireClick(window, doc.querySelector('[data-view="historical"]'));
  assert.equal(names().length, 5);
  const sel = doc.getElementById("region-select");
  sel.value = "new-forest";
  fireChange(window, sel);
  assert.ok(names().includes("Large industrial sites"));
  // The switch has to stay reachable here, where the sub-sector tickbox beside it is hidden.
  assert.equal(doc.querySelector('[data-sector-view="sector"]').closest(".is-hidden"), null);
  fireClick(window, doc.querySelector('[data-sector-view="sector"]'));
  assert.ok(names().includes("Domestic"));
  assert.deepEqual(errors, []);
});

test("each trend line is named at its end, not only in the colour legend", async () => {
  const { window } = await loadApp({ region: "gosport" });
  const doc = window.document;
  fireClick(window, doc.querySelector('[data-view="historical"]'));
  for (const name of ["sector", "gas", "generation", "consumption"]) {
    const names = (selector) => Array.from(doc.querySelectorAll(`#${name}-chart ${selector}`)).map((e) => e.textContent).sort().join("|");
    assert.ok(names(".line-label").length > 0);
    assert.equal(names(".line-label"), names(".legend-item"));
  }
});

test("buttons say which of them is selected, and a change of view is announced", async () => {
  const { window } = await loadApp();
  const doc = window.document;
  const check = () => doc.querySelectorAll(".seg-btn").forEach((b) =>
    assert.equal(b.getAttribute("aria-pressed"), String(b.classList.contains("is-active")), b.textContent));
  const status = doc.getElementById("chart-status");
  check();
  assert.equal(status.textContent, "");
  fireClick(window, doc.querySelector('[data-metric="total"]'));
  assert.equal(status.textContent, "Charts updated. Now showing " + doc.getElementById("sector-chart-title").textContent + ".");
  for (const selector of ['[data-view="historical"]', '[data-horizon="gwp20"]', '[data-scale-mode="fixed"]', '[data-energy-unit="toe"]', '[data-sector-view="fuel"]', '[data-consumption-view="sector"]', "#reset-controls"]) {
    fireClick(window, doc.querySelector(selector));
    check();
  }
});

test("a dialog takes the focus, shuts off the page behind it, and gives the focus back", async () => {
  const { window } = await loadApp();
  const doc = window.document;
  const opener = doc.querySelector('[data-info="trend-chart"]');
  const main = doc.querySelector("main");
  opener.focus();
  fireClick(window, opener);
  assert.equal(doc.activeElement, doc.querySelector(".modal"));
  assert.ok(main.hasAttribute("inert"));
  fireClick(window, doc.querySelector("#modal-body [data-info]")); // follow a cross-reference
  assert.equal(doc.activeElement, doc.querySelector(".modal"));
  const escape = () => doc.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape" }));
  escape();
  assert.ok(!main.hasAttribute("inert"));
  assert.equal(doc.activeElement, opener);
  // Escape with nothing open leaves the focus alone.
  const other = doc.querySelector('[data-metric="total"]');
  other.focus();
  escape();
  assert.equal(doc.activeElement, other);
});

test("info modal opens with non-empty content and closes on Escape", async () => {
  const dom = await loadApp();
  const { window } = dom;
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-info="trend-chart"]'));
  assert.ok(!doc.getElementById("modal-overlay").classList.contains("is-hidden"));
  assert.ok(doc.getElementById("modal-title").textContent.length > 0);
  assert.ok(doc.getElementById("modal-body").textContent.length > 0);

  doc.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape" }));
  assert.ok(doc.getElementById("modal-overlay").classList.contains("is-hidden"));
});

test("only the area, metric, view and amounts or % change are pinned, and More options says what's been changed inside it", async () => {
  const { window } = await loadApp({ search: "?horizon=20&units=ktoe&metric=total" });
  const doc = window.document;
  const pinned = Array.from(doc.querySelectorAll("#control-panel :is(select, .seg-btn)")).map((e) => e.id || Object.keys(e.dataset)[0]);
  assert.deepEqual([...new Set(pinned)], ["region-select", "metric", "view", "show"]);
  const button = doc.getElementById("more-options-toggle"), panel = doc.getElementById("more-options");
  for (const name of ["horizon", "scale-mode", "energy-unit"]) assert.equal(panel.querySelectorAll(`[data-${name}]`).length, 2);
  assert.equal(button.textContent, "More options: 20-year horizon, ktoe units");
  assert.ok(panel.classList.contains("is-hidden"));
  assert.equal(button.getAttribute("aria-expanded"), "false");
  fireClick(window, button);
  assert.ok(!panel.classList.contains("is-hidden"));
  assert.equal(button.getAttribute("aria-expanded"), "true");
  assert.equal(button.textContent, "More options", "open, the panel itself shows the settings");
  fireClick(window, panel.querySelector('[data-scale-mode="fixed"]'));
  assert.equal(button.textContent, "More options");
  fireClick(window, button);
  assert.equal(button.textContent, "More options: 20-year horizon, fixed scale, ktoe units");
  fireClick(window, doc.getElementById("reset-controls"));
  assert.equal(button.textContent, "More options");
});

test("the comparison box says which areas it will show, for every region", async () => {
  const { window } = await loadApp();
  const doc = window.document, { DATA } = getData(window);
  const byKey = Object.fromEntries(DATA.meta.region_index.map((r) => [r.key, r]));
  const text = doc.getElementById("compare-constituents-toggle-text"), sel = doc.getElementById("region-select");
  for (const r of DATA.meta.region_index) {
    sel.value = r.key;
    fireChange(window, sel);
    const hub = r.group === "historic-district" || ["portsmouth", "southampton"].includes(r.key) ? byKey[r.parent] : r;
    const expected = r.key === "hampshire" ? "Hampshire's 11 districts"
      : hub.group === "proposed-unitary" ? "councils in " + hub.name : "unitaries in Hampshire and the Solent";
    assert.equal(text.textContent, "Compare " + expected, r.key);
    setCompare(window, "constituents");
    assert.ok(doc.getElementById("trend-chart-title").textContent.endsWith(" — " + expected), r.key);
  }
});

test("an option that can't be used is hidden, never greyed out", async () => {
  for (const region of ["winchester", "hampshire"]) {
    for (const search of ["", "&view=trend", "&view=trend&horizon=20", "&consumption=sector", "&view=trend&consumption=sector"]) {
      const { window } = await loadApp({ search: `?region=${region}${search}` });
      window.document.querySelectorAll("#panel-dashboard input").forEach((box) =>
        assert.equal(!!box.closest(".is-hidden"), box.disabled, `${region}${search} ${box.id}`));
    }
  }
});

test("technologies under 0.1% of generation are left off the chart in any units, but not its table", async () => {
  for (const region of ["winchester", "isle-of-wight", "hampshire-solent"]) {
    for (const settings of ["", "&units=ktoe", "&metric=total", "&view=trend", "&view=trend&units=ktoe"]) {
      const { window } = await loadApp({ search: `?region=${region}${settings}` });
      const doc = window.document, { DATA, ENERGY_DATA } = getData(window);
      const latest = latestShownGenerationYear(DATA, ENERGY_DATA);
      const years = Object.entries(ENERGY_DATA.regions[region].generation).filter(([y]) => (settings.includes("trend") ? y <= latest : +y === latest)).map(([, g]) => g);
      const spoken = doc.querySelector("#generation-chart svg").getAttribute("aria-label");
      const table = doc.getElementById("generation-table").textContent;
      Object.keys(years[0].by_technology_mwh).forEach((tech) => {
        // Hidden output counts too, where those plants could have made 2% of what's published.
        const some = years.some((g) => (g.by_technology_mwh[tech] > 0 && g.by_technology_mwh[tech] >= g.total_mwh * 0.001) || hides(g, tech));
        assert.equal(spoken.includes(tech), some, `${region}${settings} ${tech}`);
        assert.ok(table.includes(tech), tech);
      });
    }
  }
});

// Whether DESNZ hides enough of a technology's output for the site to say so.
function hides(g, tech) {
  const mw = Object.values((g.hidden_capacity_mw || {})[tech] || {}).reduce((a, v) => a + v, 0);
  return mw > 0 && mw * 8760 >= g.total_mwh * 0.02;
}

test("generation DESNZ hides is never shown as zero, or a total missing it as exact, for any region", async () => {
  const { DATA } = getData((await loadApp()).window);
  let hidden = 0, minimum = 0;
  for (const { key } of DATA.meta.region_index) {
    for (const search of ["", "&metric=total", "&view=trend"]) {
      const { window } = await loadApp({ search: `?region=${key}${search}` });
      const doc = window.document, { ENERGY_DATA } = getData(window);
      const techs = ENERGY_DATA.meta.technology_groups, rows = tableRows(window, "generation-table");
      const header = Array.from(doc.querySelectorAll("#generation-table thead th")).map((th) => th.textContent);
      const latest = latestShownGenerationYear(DATA, ENERGY_DATA);
      const check = (year, tech, cell) => {
        const g = ENERGY_DATA.regions[key].generation[year];
        const expected = !hides(g, tech) ? /^[\d,.]+/ : g.by_technology_mwh[tech] < g.total_mwh * 0.001 ? /^not published$/ : /^at least [\d,.]+/;
        assert.match(cell, expected, `${key} ${year} ${tech}`);
        if (cell === "not published") hidden++;
        if (cell.startsWith("at least")) minimum++;
      };
      if (search === "&view=trend") rows.forEach((row) => techs.forEach((t) => check(row[0], t, row[header.findIndex((h) => h.startsWith(t))])));
      else rows.forEach((row) => check(latest, row[0], row[1]));
      const any = techs.some((t) => hides(ENERGY_DATA.regions[key].generation[latest], t));
      fireClick(window, doc.querySelector('[data-info="generation-chart"]'));
      const lead = doc.querySelector("#modal-body").textContent;
      assert.equal(/: at least [\d,.]+ .* equivalent to at least/.test(lead), any, key);
    }
  }
  assert.ok(hidden > 50 && minimum > 50, `${hidden} hidden, ${minimum} minimum`);
});

test("Portsmouth's hidden waste plant breaks the trend line rather than taking it to zero", async () => {
  const { window } = await loadApp({ search: "?region=portsmouth&view=trend&metric=total" });
  const doc = window.document;
  const label = Array.from(doc.querySelectorAll("#generation-chart .line-label")).map((t) => t.textContent);
  assert.ok(label.some((t) => t.includes("not published since 2019")), label.join());
  const dashed = doc.querySelectorAll("#generation-chart path[stroke-dasharray]");
  assert.ok(dashed.length > 0);
  assert.match(doc.querySelector("#generation-chart .legend").textContent, /At least this much/);
  fireClick(window, doc.querySelector('[data-info="generation-chart"]'));
  const row = doc.getElementById("modal-body").textContent;
  assert.match(row, /energy from waste \(16 MW\), landfill gas \(4\.2 MW\)\. In 2015, when nothing was hidden, Bioenergy & waste generated 77\.5 GWh here/);
});

test("LULUCF is called Land use & forestry wherever a chart names it", async () => {
  for (const search of ["", "?subsectors=1", "?view=trend"]) {
    const doc = (await loadApp({ search })).window.document;
    const card = doc.getElementById("sector-chart").closest(".card");
    assert.match(card.textContent, /Land use & forestry/);
    assert.doesNotMatch(card.outerHTML, /LULUCF/);
  }
});

test("energy unit toggle converts generation and consumption tables between MWh-based and ktoe-based figures", async () => {
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const { DATA, ENERGY_DATA } = getData(window);
  const doc = window.document;

  fireClick(window, doc.querySelector('.table-toggle[data-target="generation-table"]'));
  fireClick(window, doc.querySelector('.table-toggle[data-target="consumption-table"]'));

  const gy = latestShownGenerationYear(DATA, ENERGY_DATA);
  const cy = ENERGY_DATA.meta.consumption_years[ENERGY_DATA.meta.consumption_years.length - 1];
  const gen = ENERGY_DATA.regions.winchester.generation[gy];
  const con = ENERGY_DATA.regions.winchester.consumption[cy];
  const popGy = DATA.regions.winchester.years[gy].population_thousands;
  const popCy = DATA.regions.winchester.years[cy].population_thousands;
  const KTOE_TO_MWH = 11630;

  // Default is per-capita, MWh-based: generation shows its native kWh/person; consumption is
  // converted from its native toe/person.
  assert.ok(doc.querySelector('[data-energy-unit="kwh"]').classList.contains("is-active"));
  let genSum = tableRows(window, "generation-table").reduce((acc, row) => acc + num(row[1]), 0);
  let conSum = tableRows(window, "consumption-table").reduce((acc, row) => acc + num(row[1]), 0);
  const expectedGenKwh = gen.total_mwh / popGy;
  const expectedConKwh = (con.all_fuels_ktoe / popCy) * KTOE_TO_MWH;
  assert.ok(Math.abs(genSum - expectedGenKwh) < 0.5,
    `generation table sums to ${genSum} kWh/person, expected ~${expectedGenKwh}`);
  assert.ok(Math.abs(conSum - expectedConKwh) < 5,
    `consumption table sums to ${conSum} kWh/person, expected ~${expectedConKwh}`);

  // Switch to ktoe-based: generation is now converted, consumption reverts to its native figure.
  fireClick(window, doc.querySelector('[data-energy-unit="toe"]'));
  assert.ok(doc.querySelector('[data-energy-unit="toe"]').classList.contains("is-active"));
  assert.ok(!doc.querySelector('[data-energy-unit="kwh"]').classList.contains("is-active"));
  genSum = tableRows(window, "generation-table").reduce((acc, row) => acc + num(row[1]), 0);
  conSum = tableRows(window, "consumption-table").reduce((acc, row) => acc + num(row[1]), 0);
  const expectedGenToe = expectedGenKwh / KTOE_TO_MWH;
  const expectedConToe = con.all_fuels_ktoe / popCy;
  assert.ok(Math.abs(genSum - expectedGenToe) < 0.05,
    `generation table sums to ${genSum} toe/person, expected ~${expectedGenToe}`);
  assert.ok(Math.abs(conSum - expectedConToe) < 0.05,
    `consumption table sums to ${conSum} toe/person, expected ~${expectedConToe}`);
});

test("energy unit toggle can be switched in every metric/view combination without error", async () => {
  const dom = await loadApp();
  const { window } = dom;
  const doc = window.document;

  for (const view of ["latest", "historical"]) {
    fireClick(window, doc.querySelector(`[data-view="${view}"]`));
    for (const metric of ["per_capita", "total"]) {
      fireClick(window, doc.querySelector(`[data-metric="${metric}"]`));
      for (const unit of ["kwh", "toe"]) {
        fireClick(window, doc.querySelector(`[data-energy-unit="${unit}"]`));
      }
    }
  }

  assert.deepEqual(dom.errors, [], `unexpected error(s) while cycling energy unit x metric x view: ${dom.errors.map(String)}`);
});

test("generation chart's info modal shows a % of demand figure consistent with the raw MWh totals", async () => {
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const { DATA, ENERGY_DATA } = getData(window);
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-info="generation-chart"]'));
  const bodyText = doc.getElementById("modal-body").textContent;
  const match = bodyText.match(/equivalent to at least ([\d.]+)% of estimated local electricity demand/);
  assert.ok(match, `modal body didn't contain the expected sentence: ${bodyText}`);

  const gy = latestShownGenerationYear(DATA, ENERGY_DATA);
  const gen = ENERGY_DATA.regions.winchester.generation[gy];
  const con = ENERGY_DATA.regions.winchester.consumption[gy];
  const expectedShare = (gen.total_mwh / con.electricity_consumption_mwh) * 100;
  assert.ok(Math.abs(Number(match[1]) - expectedShare) < 0.1,
    `modal shows ${match[1]}%, expected ~${expectedShare.toFixed(1)}%`);
});

// Both patches run in the page (see loadApp's patchData) and pin the generation years relative to
// the emissions years, so these tests hold whichever release the committed data is on.
function generationOneYearAhead(data, energy) {
  const shared = data.meta.years[data.meta.years.length - 1];
  energy.meta.generation_years = energy.meta.generation_years.filter((y) => y <= shared).concat(shared + 1);
  energy.meta.consumption_years = energy.meta.consumption_years.filter((y) => y <= shared);
  for (const r of Object.values(energy.regions)) {
    delete r.consumption[shared + 1];
    const g = r.generation[shared];
    const tech = {};
    for (const t of Object.keys(g.by_technology_mwh)) tech[t] = g.by_technology_mwh[t] * 2;
    r.generation[shared + 1] = { total_mwh: g.total_mwh * 2, by_technology_mwh: tech };
  }
}

function generationSameYears(data, energy) {
  const shared = data.meta.years[data.meta.years.length - 1];
  energy.meta.generation_years = energy.meta.generation_years.filter((y) => y <= shared);
}

// Consumption, too, can only be shown per person where there's a population figure.
function bothEnergyDatasetsOneYearAhead(data, energy) {
  const shared = data.meta.years[data.meta.years.length - 1];
  for (const kind of ["generation", "consumption"]) {
    energy.meta[`${kind}_years`] = energy.meta[`${kind}_years`].filter((y) => y <= shared).concat(shared + 1);
    for (const r of Object.values(energy.regions)) r[kind][shared + 1] = r[kind][shared];
  }
}

for (const [name, patchData] of [
  ["generation is a year ahead of emissions and consumption", generationOneYearAhead],
  ["generation and consumption are both a year ahead of emissions", bothEnergyDatasetsOneYearAhead],
]) {
  test(`when ${name}, the energy charts stop at the latest shared year under both metrics`, async () => {
    const dom = await loadApp({ region: "winchester", patchData });
    const { window } = dom;
    const { DATA } = getData(window);
    const doc = window.document;
    const shared = DATA.meta.years[DATA.meta.years.length - 1];
    for (const metric of ["per_capita", "total"]) {
      fireClick(window, doc.querySelector(`[data-metric="${metric}"]`));
      for (const view of ["latest", "historical"]) {
        fireClick(window, doc.querySelector(`[data-view="${view}"]`));
        for (const chart of ["generation", "consumption"]) {
          const title = doc.getElementById(`${chart}-chart-title`).textContent;
          assert.match(title, new RegExp(`${shared}$`), `${metric} ${view}`);
          if (view === "historical") {
            assert.equal(Number(tableRows(window, `${chart}-table`).at(-1)[0]), shared);
          }
        }
        fireClick(window, doc.querySelector('[data-info="generation-chart"]'));
        const text = doc.getElementById("modal-body").textContent;
        assert.match(text, new RegExp(`, ${shared}: [^—]+ — equivalent to`));
        assert.ok(text.includes(`DESNZ has also published ${shared + 1}, which is left out`), text);
      }
    }
    assert.deepEqual(dom.errors, []);
  });
}

test("a generation year with no population or consumption doesn't break any region or control combination", async () => {
  const dom = await loadApp({ patchData: generationOneYearAhead });
  const { window } = dom;
  const doc = window.document;
  const sel = doc.getElementById("region-select");
  for (const r of getData(window).DATA.meta.region_index) {
    sel.value = r.key;
    fireChange(window, sel);
    for (const view of ["latest", "historical"]) {
      fireClick(window, doc.querySelector(`[data-view="${view}"]`));
      for (const metric of ["per_capita", "total"]) {
        fireClick(window, doc.querySelector(`[data-metric="${metric}"]`));
        const rendered = doc.getElementById("generation-chart").innerHTML + doc.getElementById("generation-table").innerHTML;
        assert.doesNotMatch(rendered, /NaN|undefined|Infinity/, `${r.key} ${view} ${metric}`);
      }
    }
  }
  assert.deepEqual(dom.errors, [], dom.errors.map(String).join());
});

test("when every dataset ends in the same year, generation shows it under both metrics and the dialog mentions no gap", async () => {
  const dom = await loadApp({ region: "winchester", patchData: generationSameYears });
  const { window } = dom;
  const doc = window.document;
  const shared = getData(window).DATA.meta.years.at(-1);
  for (const metric of ["per_capita", "total"]) {
    fireClick(window, doc.querySelector(`[data-metric="${metric}"]`));
    assert.ok(doc.getElementById("generation-chart-title").textContent.endsWith(`, ${shared}`));
    fireClick(window, doc.querySelector('[data-info="generation-chart"]'));
    assert.doesNotMatch(doc.getElementById("modal-body").textContent, /left out/);
  }
  assert.deepEqual(dom.errors, []);
});

test("consumption chart's 'By sector' view sums to the same all_fuels_ktoe total as 'By fuel type', and disables the fuel-detail checkbox", async () => {
  const dom = await loadApp({ region: "new-forest" });
  const { window } = dom;
  const { ENERGY_DATA } = getData(window);
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-metric="total"]'));
  // Compare against the dataset's native ktoe unit directly, rather than the default GWh-based
  // display (which would need its own KTOE_TO_MWH conversion to compare against all_fuels_ktoe).
  fireClick(window, doc.querySelector('[data-energy-unit="toe"]'));
  fireClick(window, doc.querySelector('.table-toggle[data-target="consumption-table"]'));

  const cy = ENERGY_DATA.meta.consumption_years[ENERGY_DATA.meta.consumption_years.length - 1];
  const con = ENERGY_DATA.regions["new-forest"].consumption[cy];

  assert.ok(doc.querySelector('[data-consumption-view="fuel"]').classList.contains("is-active"));
  assert.ok(!doc.getElementById("consumption-detail-toggle").disabled);

  fireClick(window, doc.querySelector('[data-consumption-view="sector"]'));
  assert.ok(doc.querySelector('[data-consumption-view="sector"]').classList.contains("is-active"));
  assert.ok(!doc.querySelector('[data-consumption-view="fuel"]').classList.contains("is-active"));
  assert.ok(doc.getElementById("consumption-detail-toggle").disabled,
    "the 'Show all fuel types' checkbox should be disabled in the 'By sector' view — it doesn't apply to that axis");

  const rows = tableRows(window, "consumption-table");
  assert.equal(rows.length, 3, "expected exactly the three sector rows (Domestic, Transport, Industrial/Commercial/other)");
  const sectorSum = rows.reduce((acc, row) => acc + num(row[1]), 0);
  assert.ok(Math.abs(sectorSum - con.all_fuels_ktoe) < 0.5,
    `sector table sums to ${sectorSum} ktoe, expected ~${con.all_fuels_ktoe} (all_fuels_ktoe)`);

  // New Forest's oil refining should make "Industrial, Commercial and other" the dominant row —
  // this is the anomaly the "By sector" view exists to make visible (see
  // ENERGY_DATA.meta.note_industrial_consumption).
  const industrialRow = rows.find(r => /Industrial/.test(r[0]));
  const domesticRow = rows.find(r => /Domestic/.test(r[0]));
  assert.ok(industrialRow && domesticRow, `expected Domestic and Industrial rows, got: ${JSON.stringify(rows)}`);
  assert.ok(num(industrialRow[1]) > num(domesticRow[1]) * 2,
    `expected New Forest's industrial consumption (${industrialRow[1]}) to dwarf its domestic consumption (${domesticRow[1]})`);
});

test("switching back to 'By fuel type' from 'By sector' re-enables the fuel-detail checkbox and restores its prior state", async () => {
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const doc = window.document;

  fireClick(window, doc.getElementById("consumption-detail-toggle"));
  assert.ok(doc.getElementById("consumption-detail-toggle").checked);

  fireClick(window, doc.querySelector('[data-consumption-view="sector"]'));
  assert.ok(doc.getElementById("consumption-detail-toggle").disabled);

  fireClick(window, doc.querySelector('[data-consumption-view="fuel"]'));
  assert.ok(!doc.getElementById("consumption-detail-toggle").disabled);
  assert.ok(doc.getElementById("consumption-detail-toggle").checked);
});

test("consumption view toggle (By fuel type / By sector) can be switched in every metric/view/energy-unit combination without error", async () => {
  const dom = await loadApp();
  const { window } = dom;
  const doc = window.document;

  for (const view of ["latest", "historical"]) {
    fireClick(window, doc.querySelector(`[data-view="${view}"]`));
    for (const metric of ["per_capita", "total"]) {
      fireClick(window, doc.querySelector(`[data-metric="${metric}"]`));
      for (const unit of ["kwh", "toe"]) {
        fireClick(window, doc.querySelector(`[data-energy-unit="${unit}"]`));
        for (const consView of ["sector", "fuel"]) {
          fireClick(window, doc.querySelector(`[data-consumption-view="${consView}"]`));
        }
      }
    }
  }

  assert.deepEqual(dom.errors, [], `unexpected error(s) while cycling consumption view x metric x view x energy unit: ${dom.errors.map(String)}`);
});

// Pairs each bar's label <text> (text-anchor="end") with the <rect> immediately after it in the
// same row — matches the render order in buildGenerationChartLatest/buildConsumptionChartLatest
// (label, then rect, then value text, per row), so the Nth label corresponds to the Nth rect.
function barWidthsByLabel(window, chartId) {
  const svg = window.document.querySelector(`#${chartId} svg`);
  const labels = Array.from(svg.querySelectorAll('text[text-anchor="end"]')).map((t) => t.textContent);
  const rects = Array.from(svg.querySelectorAll("rect"));
  const out = {};
  labels.forEach((name, i) => { out[name] = Number(rects[i].getAttribute("width")); });
  return out;
}

test("auto scale is the default and comes first, and fills a small area's charts", async () => {
  const auto = (await loadApp({ region: "gosport" })).window;
  const buttons = Array.from(auto.document.querySelectorAll("[data-scale-mode]"));
  assert.equal(buttons.map((b) => b.dataset.scaleMode).join(), "auto,fixed");
  assert.ok(buttons[0].classList.contains("is-active") && !buttons[1].classList.contains("is-active"));

  const fixed = (await loadApp({ region: "gosport", scale: "fixed" })).window;
  const longest = (window) => Math.max(...Array.from(window.document.querySelectorAll("#sector-chart .sector-bar")).map((b) => Number(b.getAttribute("width"))));
  assert.ok(longest(auto) > 2 * longest(fixed));
});

test("fixed scale mode gives regions in the same tier the same px-per-unit axis (generation chart)", async () => {
  const dom = await loadApp({ region: "gosport", scale: "fixed" });
  const { window } = dom;
  const { DATA, ENERGY_DATA } = getData(window);
  const doc = window.document;

  assert.ok(doc.querySelector('[data-scale-mode="fixed"]').classList.contains("is-active"));

  const gy = latestShownGenerationYear(DATA, ENERGY_DATA);
  const perCapita = (regionKey) => ENERGY_DATA.regions[regionKey].generation[gy].by_technology_mwh.Solar
    / DATA.regions[regionKey].years[gy].population_thousands;

  const gosportWidths = barWidthsByLabel(window, "generation-chart");
  doc.getElementById("region-select").value = "test-valley";
  fireChange(window, doc.getElementById("region-select"));
  const testValleyWidths = barWidthsByLabel(window, "generation-chart");

  // Gosport and Test Valley are both current districts (same tier) with a genuinely large
  // (~20x) difference in per-capita solar generation — the exact "Gosport vs Test Valley" example
  // from the feedback this feature was built for. Under a shared (fixed) axis, the same
  // real-world quantity should occupy the same pixels-per-unit regardless of which region's
  // screen you're looking at.
  const gosportPxPerUnit = gosportWidths.Solar / perCapita("gosport");
  const testValleyPxPerUnit = testValleyWidths.Solar / perCapita("test-valley");
  assert.ok(Math.abs(gosportPxPerUnit - testValleyPxPerUnit) < 0.01,
    `expected the same px/unit scale in fixed mode, got Gosport=${gosportPxPerUnit} vs Test Valley=${testValleyPxPerUnit}`);

  // Switching to "Auto scale" should break that equality for Gosport — the small region, not Test
  // Valley (which happens to *be* the tier's own largest region for per-capita solar generation,
  // so fixed and auto scale are legitimately identical for it; that's not a bug, just a
  // coincidence of the data, so it's the wrong region to prove the toggle does anything).
  // Gosport's own auto-scaled max is far smaller than the tier max, so its bar should visibly
  // widen once "Auto scale" refits the axis to its own (much smaller) figures — this is the
  // regression check: without the toggle actually doing anything, this would stay unchanged.
  doc.getElementById("region-select").value = "gosport";
  fireChange(window, doc.getElementById("region-select"));
  fireClick(window, doc.querySelector('[data-scale-mode="auto"]'));
  const gosportAutoWidths = barWidthsByLabel(window, "generation-chart");
  const gosportAutoPxPerUnit = gosportAutoWidths.Solar / perCapita("gosport");
  assert.ok(Math.abs(gosportAutoPxPerUnit - gosportPxPerUnit) > 1,
    "expected auto scale to render a visibly different bar width than fixed scale for Gosport");
});

test("fixed scale mode also applies to the historical trend line (consumption chart, 'By sector' axis)", async () => {
  const dom = await loadApp({ region: "new-forest", scale: "fixed" });
  const { window } = dom;
  const { DATA, ENERGY_DATA } = getData(window);
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-view="historical"]'));
  fireClick(window, doc.querySelector('[data-consumption-view="sector"]'));
  fireClick(window, doc.querySelector('[data-metric="per_capita"]'));
  fireClick(window, doc.querySelector('[data-energy-unit="toe"]')); // native ktoe/toe-per-person units, to compare directly against raw sector_ktoe

  // Independently recompute the expected axis max: the largest per-capita value of any sector, in
  // any year, for any region — per-capita figures now share one scale across all 19 regions, not
  // just New Forest's own tier (see tierScopeKey in app.js) — then compare against the historical
  // chart's actual rendered axis. The y-axis max itself isn't exposed in the DOM, so read it back
  // off the topmost gridline label instead.
  let expectedMax = 0;
  for (const r of DATA.meta.region_index.map((x) => x.key)) {
    for (const year of Object.keys(ENERGY_DATA.regions[r].consumption)) {
      const sectors = ENERGY_DATA.regions[r].consumption[year].sector_ktoe;
      const pop = DATA.regions[r].years[year].population_thousands;
      for (const v of Object.values(sectors)) {
        const perCapita = v / pop;
        if (perCapita > expectedMax) expectedMax = perCapita;
      }
    }
  }

  const svg = doc.querySelector("#consumption-chart svg");
  const gridlineValues = Array.from(svg.querySelectorAll('text[font-size="11"]'))
    .map((t) => t.textContent)
    .filter((t) => t.includes(".")) // excludes the x-axis year labels (plain integers, e.g. "2024")
    .map((t) => Number(t.replace(/,/g, "")));
  const renderedAxisMax = Math.max(...gridlineValues);

  // New Forest's own oil-refining-driven peak should dominate even this site-wide max, so this is
  // also an implicit check that New Forest itself is the region setting the shared scale here.
  assert.ok(Math.abs(renderedAxisMax - expectedMax * 1.08) < 1,
    `rendered axis max ${renderedAxisMax} toe/person, expected ~${(expectedMax * 1.08).toFixed(2)} (max x 1.08 headroom)`);
});

test("fixed scale mode also gives regions in the same tier the same px-per-unit axis on the gas chart", async () => {
  const dom = await loadApp({ region: "gosport", scale: "fixed" });
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-metric="per_capita"]'));

  const ly = DATA.meta.years[DATA.meta.years.length - 1];
  const perCapita = (regionKey) => {
    const yd = DATA.regions[regionKey].years[ly];
    return yd.gases_kt_co2e.CO2 / yd.population_thousands;
  };

  // Gosport (smallest per-capita CO2 among current districts) vs Winchester (the largest) —
  // neither happens to already be the tier's own max across *every* year, unlike the
  // Test-Valley-for-solar coincidence noted below, so both sides of this comparison are
  // meaningful checks, not just a restatement of "this region already sets the scale".
  const gosportWidths = barWidthsByLabel(window, "gas-chart");
  doc.getElementById("region-select").value = "winchester";
  fireChange(window, doc.getElementById("region-select"));
  const winchesterWidths = barWidthsByLabel(window, "gas-chart");

  const gosportPxPerUnit = gosportWidths.CO2 / perCapita("gosport");
  const winchesterPxPerUnit = winchesterWidths.CO2 / perCapita("winchester");
  assert.ok(Math.abs(gosportPxPerUnit - winchesterPxPerUnit) < 0.01,
    `expected the same px/unit scale in fixed mode, got Gosport=${gosportPxPerUnit} vs Winchester=${winchesterPxPerUnit}`);

  doc.getElementById("region-select").value = "gosport";
  fireChange(window, doc.getElementById("region-select"));
  fireClick(window, doc.querySelector('[data-scale-mode="auto"]'));
  const gosportAutoWidths = barWidthsByLabel(window, "gas-chart");
  const gosportAutoPxPerUnit = gosportAutoWidths.CO2 / perCapita("gosport");
  assert.ok(Math.abs(gosportAutoPxPerUnit - gosportPxPerUnit) > 1,
    "expected auto scale to render a visibly different bar width than fixed scale for Gosport");
});

test("per-capita fixed scale gives regions in *different* tiers the same px-per-unit axis (gas chart) — total figures don't", async () => {
  // Gosport is a current district, Portsmouth a current unitary — different tiers, so total
  // figures keep separate scales for them (population/area differ hugely), but per-capita figures
  // now share one scale across every region regardless of tier (see tierScopeKey in app.js), since
  // per-capita values already divide out exactly the difference tiers exist to separate.
  const dom = await loadApp({ region: "gosport", scale: "fixed" });
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-metric="per_capita"]'));

  const ly = DATA.meta.years[DATA.meta.years.length - 1];
  const perCapita = (regionKey) => {
    const yd = DATA.regions[regionKey].years[ly];
    return yd.gases_kt_co2e.CO2 / yd.population_thousands;
  };

  const gosportWidths = barWidthsByLabel(window, "gas-chart");
  doc.getElementById("region-select").value = "portsmouth";
  fireChange(window, doc.getElementById("region-select"));
  const portsmouthWidths = barWidthsByLabel(window, "gas-chart");

  const gosportPxPerUnit = gosportWidths.CO2 / perCapita("gosport");
  const portsmouthPxPerUnit = portsmouthWidths.CO2 / perCapita("portsmouth");
  assert.ok(Math.abs(gosportPxPerUnit - portsmouthPxPerUnit) < 0.01,
    `expected the same px/unit scale across tiers for per-capita, got Gosport=${gosportPxPerUnit} vs Portsmouth=${portsmouthPxPerUnit}`);
});

test("fixed scale holds the axis steady across the 100-year/20-year GWP horizon toggle, for a single region", async () => {
  // Unlike region tier (a population artifact per-capita washes out), a GWP horizon switch is a
  // real change to the underlying numbers — but the fixed-scale range now spans both horizons at
  // once (see withHorizon in app.js), so a region's own gas and sector bars/lines shouldn't resize
  // just from flipping that toggle. CO2's own value is unaffected by the horizon (GWP20/GWP100 both
  // weight it 1x), so its bar width is a direct read of whether the underlying axis moved.
  const dom = await loadApp({ region: "new-forest", scale: "fixed" });
  const { window } = dom;
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-metric="per_capita"]'));
  const gwp100Widths = barWidthsByLabel(window, "gas-chart");

  fireClick(window, doc.querySelector('[data-horizon="gwp20"]'));
  const gwp20Widths = barWidthsByLabel(window, "gas-chart");

  assert.equal(gwp100Widths.CO2, gwp20Widths.CO2,
    `CO2 bar width shouldn't change between horizons under fixed scale, got ${gwp100Widths.CO2}px (100-year) vs ${gwp20Widths.CO2}px (20-year)`);

  // Sector chart's historical-trend axis ticks are also exposed in the DOM (unlike the gas chart's
  // axis) — check those stay put too, covering sectorTierRange's own horizon merge.
  fireClick(window, doc.querySelector('[data-view="historical"]'));
  fireClick(window, doc.querySelector('[data-horizon="gwp100"]'));
  const tickValues = () => Array.from(doc.querySelectorAll('#sector-chart svg text[text-anchor="end"]'))
    .map((t) => Number(t.textContent.replace(/,/g, "")));
  const gwp100Max = Math.max(...tickValues());
  fireClick(window, doc.querySelector('[data-horizon="gwp20"]'));
  const gwp20Max = Math.max(...tickValues());
  assert.equal(gwp100Max, gwp20Max,
    `sector chart's historical-trend axis max shouldn't change between horizons under fixed scale, got ${gwp100Max} (100-year) vs ${gwp20Max} (20-year)`);
});

test("gas chart's fixed-scale latest view scans only the latest year, not full history: Hampshire and the Solent's own largest gas reaches full bar width", async () => {
  // Hampshire and the Solent is the only region in its own tier ("aggregate"), so its fixed-scale
  // max used to come from scanning *its own* history back to 2005 — a genuine regression: local
  // (and UK-wide) CO2 has fallen a lot since then, so the latest year's CO2 bar only reached a
  // fraction of the chart width, comparing today's figure against a peak nobody currently has.
  const dom = await loadApp({ region: "hampshire-solent", scale: "fixed" });
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;

  // Totals metric: per-capita fixed scale now spans every region (see tierScopeKey in app.js —
  // per-person values wash out the population difference tiers exist for), so the aggregate's own
  // tier-of-one triviality this test relies on only holds for totals.
  fireClick(window, doc.querySelector('[data-metric="total"]'));

  const svg = doc.querySelector("#gas-chart svg");
  const vb = svg.getAttribute("viewBox").split(" ").map(Number);
  const M = { left: 150, right: 80 };
  const plotW = vb[2] - M.left - M.right;
  const widths = Array.from(svg.querySelectorAll("rect")).map((r) => Number(r.getAttribute("width")));

  assert.ok(Math.abs(Math.max(...widths) - plotW) < 1,
    `expected the largest gas (CO2) bar to reach the full plot width (${plotW}px) under fixed scale, got ${Math.max(...widths)}px`);

  // Sanity check this isn't trivially true because CO2 happens to be at an all-time high right
  // now — confirm the latest year really is below the all-time peak, so a full-width bar here
  // specifically demonstrates the latest-year-only scoping, not a coincidence of the data.
  const ly = DATA.meta.years[DATA.meta.years.length - 1];
  const latestCO2 = DATA.regions["hampshire-solent"].years[ly].gases_kt_co2e.CO2;
  const historicalPeakCO2 = Math.max(...DATA.meta.years.map((y) => DATA.regions["hampshire-solent"].years[y].gases_kt_co2e.CO2));
  assert.ok(latestCO2 < historicalPeakCO2,
    `test assumption broken: expected ${ly}'s CO2 (${latestCO2}) to be below the historical peak (${historicalPeakCO2}) — otherwise this test can't tell latest-year scoping apart from an all-years scan`);
});

// A bar chart that runs either side of zero: each bar's signed length and label, and the zero line.
function divergingBars(window, chart) {
  const svg = window.document.querySelector(`#${chart}-chart svg`), at = (e, name) => Number(e.getAttribute(name));
  const zero = at(svg.querySelector("line"), "x1");
  return { zero, bars: Array.from(svg.querySelectorAll("rect.sector-bar, rect.change-bar")).map((bar) => {
    const label = Array.from(svg.querySelectorAll("text")).find((t) => t.getAttribute("font-weight") === "700" && Math.abs(at(t, "y") - 4 - at(bar, "y") - at(bar, "height") / 2) < 1);
    const width = label.textContent.length * at(label, "font-size") * 0.56, left = label.getAttribute("text-anchor") === "end";
    return { length: at(bar, "x") + at(bar, "width") / 2 < zero ? -at(bar, "width") : at(bar, "width"), text: label.textContent,
      edge: at(label, "x") + (left ? -width : width) };
  }) };
}

test("bars either side of zero use the whole chart, whether grouped or split up", async () => {
  for (const search of ["?change=1", "?change=1&subsectors=1&fuels=all", "?region=new-forest", "?region=new-forest&subsectors=1&metric=total", "?region=fareham&change=1&metric=total&subsectors=1"]) {
    const { window } = await loadApp({ search });
    for (const chart of search.includes("change=1") ? ["sector", "gas", "consumption"] : ["sector"]) {
      const { zero, bars } = divergingBars(window, chart);
      const ends = bars.map((b) => b.edge).concat(zero);
      // The furthest label on the right reaches the edge, and all of the space between them is used.
      assert.ok(Math.max(...ends) > 845 && Math.max(...ends) <= 860, `${search} ${chart}: right edge ${Math.max(...ends)}`);
      if (bars.some((b) => b.length < 0)) {
        const labels = Array.from(window.document.querySelectorAll(`#${chart}-chart text:not([font-weight="700"])`));
        const labelEnd = Math.max(...labels.map((t) => Number(t.getAttribute("x")) + (t.getAttribute("text-anchor") === "end" ? 0 : t.textContent.length * Number(t.getAttribute("font-size")) * 0.56)));
        const gap = Math.min(...ends) - labelEnd;
        assert.ok(gap >= 0 && gap < 20, `${search} ${chart}: ${gap}px wasted after the labels`);
      }
    }
  }
});

test("fixed scale gives every area's sector chart the same axis on both sides of zero, separately for sub-sectors", async () => {
  for (const search of ["", "&subsectors=1", "&change=1", "&change=1&subsectors=1"]) {
    const seen = new Set();
    for (const region of ["winchester", "new-forest", "gosport", "hampshire-solent"]) {
      const { window } = await loadApp({ search: `?scale=fixed&region=${region}${search}` });
      const { zero, bars } = divergingBars(window, "sector");
      bars.forEach((b) => assert.ok(b.edge >= 0 && b.edge <= 860.5, `${region}${search}: ${b.text} at ${b.edge}`));
      const longest = bars.reduce((a, b) => (Math.abs(b.length) > Math.abs(a.length) ? b : a));
      seen.add(Math.round(zero));
      assert.equal(Math.sign(longest.length), Math.sign(parseFloat(longest.text)), region + search);
    }
    assert.equal(seen.size, 1, `zero moved between areas${search}: ${[...seen]}`);
  }
});

test("fixed scale mode's sector chart historical trend uses the shared range's actual positive/negative extents independently, not a symmetric magnitude", async () => {
  const dom = await loadApp({ region: "new-forest", scale: "fixed" });
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-view="historical"]'));
  fireClick(window, doc.querySelector('[data-metric="per_capita"]'));

  // Independently recompute the expected max and min (not abs) — mirrors sectorTierRange in
  // app.js. Per-capita figures now share one range across *every* region, not just New Forest's
  // own tier (current districts — see tierScopeKey), and that range spans both GWP horizons at
  // once (see withHorizon in app.js), not just the currently-selected one, so both must be scanned
  // here too even though the UI itself is left on the default 100-year view. LULUCF's actual
  // negative range is far smaller in magnitude than some other sector's positive peak, so these
  // two extents genuinely differ — the regression this test guards is the axis wasting space
  // forcing them to match.
  let expectedMax = 0, expectedMin = 0;
  for (const r of DATA.meta.region_index.map((x) => x.key)) {
    for (const year of DATA.meta.years) {
      const yd = DATA.regions[r].years[year];
      for (const sectors of [yd.sectors_kt_co2e, yd.gwp20.sectors_kt_co2e]) {
        for (const v of Object.values(sectors)) {
          const perCapita = v / yd.population_thousands;
          if (perCapita > expectedMax) expectedMax = perCapita;
          if (perCapita < expectedMin) expectedMin = perCapita;
        }
      }
    }
  }
  assert.ok(expectedMax > Math.abs(expectedMin) * 2,
    `test assumption broken: expected the positive peak (${expectedMax}) to clearly exceed the negative magnitude (${expectedMin}) — otherwise this test can't distinguish symmetric from asymmetric axis sizing`);

  // Historical sector chart has no row labels (only axis ticks + a legend), so text-anchor="end"
  // cleanly isolates the y-axis value labels from the x-axis year labels (text-anchor="middle").
  const svg = doc.querySelector("#sector-chart svg");
  const tickValues = Array.from(svg.querySelectorAll('text[text-anchor="end"]'))
    .map((t) => Number(t.textContent.replace(/,/g, "")));
  const renderedAxisMax = Math.max(...tickValues);
  const renderedAxisMin = Math.min(...tickValues);

  assert.ok(Math.abs(renderedAxisMax - expectedMax * 1.08) < 0.5,
    `rendered axis max ${renderedAxisMax} t/person, expected ~${(expectedMax * 1.08).toFixed(2)} (max x 1.08 headroom)`);
  assert.ok(Math.abs(renderedAxisMin - expectedMin * 1.08) < 0.5,
    `rendered axis min ${renderedAxisMin} t/person, expected ~${(expectedMin * 1.08).toFixed(2)} (min x 1.08 headroom) — not the symmetric -${(expectedMax * 1.08).toFixed(2)}`);
});

test("each fixed-scale chart's info dialog states which control combination currently sets its axis", async () => {
  // New Forest's own 2007 Industry sector sets the sector chart's historical-trend ceiling — but
  // via its *20-year* GWP figure, not its 100-year one (its Industry sector has a large enough
  // methane component that GWP20 pushes it above every other region/year/sector/horizon
  // combination) — see sectorTierRange in app.js. The info dialog should say so explicitly, not
  // just render a passing axis: this is the exact confusion a user hit when the axis was higher
  // than New Forest's own 100-year peak while looking at the default 100-year view.
  const dom = await loadApp({ region: "new-forest", scale: "fixed" });
  const { window } = dom;
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-view="historical"]'));
  fireClick(window, doc.querySelector('[data-metric="per_capita"]'));

  // The setter sentence is the final row of the collapsed method block, not the dialog's opening
  // paragraph: a general reader's first sentence should say what the chart shows, not why its
  // axis is a particular height. Selecting the row by its data-row hook, and asserting where it
  // sits, pins this test to that intent rather than to paragraph order.
  function infoIntro(key) {
    fireClick(window, doc.querySelector(`[data-info="${key}"]`));
    const row = doc.querySelector('#modal-body dd[data-row="axis"]');
    assert.ok(row, `no axis-setter row in the "${key}" dialog`);
    assert.ok(row.closest("details.method-block"),
      `the "${key}" dialog's axis-setter row should sit inside the method disclosure, not above it`);
    assert.ok(doc.querySelector("#modal-body p.modal-summary"),
      `the "${key}" dialog should open with a plain-language summary`);
    const text = row.textContent;
    doc.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape" }));
    return text;
  }

  const sectorIntro = infoIntro("sector-chart");
  assert.match(sectorIntro, /New Forest/);
  assert.match(sectorIntro, /Industry/);
  assert.match(sectorIntro, /2007/);
  assert.match(sectorIntro, /20-year GWP/);

  // Gas and trend charts should likewise name a real (region, year[, horizon]) combination, not
  // render an empty dynamicIntro.
  assert.match(infoIntro("gas-chart"), /\b\d{4}\b/);
  assert.match(infoIntro("trend-chart"), /\b\d{4}\b/);

  // The latest-year view uses a different fixed-scale scope (scanning only the latest
  // year) from the historical view's (scanning full history) — so its dialog text should read differently, not just repeat the same sentence.
  fireClick(window, doc.querySelector('[data-view="latest"]'));
  const latestIntro = infoIntro("sector-chart");
  assert.notEqual(latestIntro, sectorIntro,
    `expected the latest-year view's setter sentence to differ from the historical view's, got the same text: ${latestIntro}`);
});

test("sector chart's sub-sector detail view scales fixed axis to the shared latest-year sub-sector max, not full history", async () => {
  const dom = await loadApp({ region: "winchester", scale: "fixed" });
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;

  fireClick(window, doc.getElementById("sector-detail-toggle"));

  // Per-capita figures share one scale across all 19 regions and both GWP horizons at once (see
  // tierScopeKey/withHorizon in app.js), not just Winchester's own tier and the active horizon.
  const ly = DATA.meta.years[DATA.meta.years.length - 1];
  let expectedMax = 0;
  for (const r of DATA.meta.region_index.map((x) => x.key)) {
    const pop = DATA.regions[r].years[ly].population_thousands;
    for (const detailRoot of [DATA.subsector_detail_latest_year, DATA.subsector_detail_latest_year.gwp20]) {
      const detail = detailRoot[r] || {};
      for (const subs of Object.values(detail)) {
        for (const v of Object.values(subs)) {
          const abs = Math.abs(v / pop);
          if (abs > expectedMax) expectedMax = abs;
        }
      }
    }
  }

  const svg = doc.querySelector("#sector-chart svg");
  const vb = svg.getAttribute("viewBox").split(" ").map(Number);
  const rects = Array.from(svg.querySelectorAll("rect.sector-bar"));
  const widestBarWidth = Math.max(...rects.map((r) => Number(r.getAttribute("width"))));

  // A looser check than the exact-pixel comparisons above: no bar goes past the shared maximum.
  const own = Math.max(...Object.values(DATA.subsector_detail_latest_year.winchester).flatMap((subs) => Object.values(subs))) / DATA.regions.winchester.years[ly].population_thousands;
  const plotWidth = (vb[2] - 235) * own / expectedMax;
  assert.ok(widestBarWidth <= plotWidth + 1,
    `widest sub-sector bar (${widestBarWidth}px) shouldn't exceed its share of the fixed axis (${plotWidth}px)`);
  assert.ok(expectedMax > 0, "sanity check: expected some non-zero sub-sector detail somewhere");
});

test("trend chart's fixed scale is one site-wide maximum: Hampshire and the Solent's line doesn't change size when switching between two regions that share a parent", async () => {
  // New Forest and Winchester both roll up to Mid-Hampshire (see la_config.py's REGION_DEFS), so
  // their "context" views both show [self, Mid-Hampshire, Hampshire and the Solent] — the exact
  // regression this test guards: those two shared lines shouldn't change size just because the
  // *third* line (each region's own) differs between the two views.
  const dom = await loadApp({ region: "new-forest", scale: "fixed" });
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-view="historical"]'));
  fireClick(window, doc.querySelector('[data-metric="per_capita"]'));

  // Y-axis tick labels only: text-anchor="end" also matches the net-zero target markers, but
  // those render at font-size 10.5 (and aren't plain numbers), vs the ticks' font-size 11.
  const tickValues = () => Array.from(doc.querySelectorAll("#trend-chart svg text[text-anchor='end'][font-size='11']"))
    .map((t) => Number(t.textContent.replace(/,/g, "")));

  const newForestAxisMax = Math.max(...tickValues());
  doc.getElementById("region-select").value = "winchester";
  fireChange(window, doc.getElementById("region-select"));
  const winchesterAxisMax = Math.max(...tickValues());

  assert.equal(newForestAxisMax, winchesterAxisMax,
    `fixed scale should give New Forest (${newForestAxisMax}) and Winchester (${winchesterAxisMax}) contexts the same axis, since both share Mid-Hampshire as parent`);

  // Independently recompute the expected global max — mirrors trendGlobalMax in app.js, which now
  // scans both GWP horizons (see withHorizon in app.js) rather than just the currently-selected
  // one, so a region's own 100/20-year toggle doesn't rescale this chart either.
  let expectedMax = 0;
  for (const r of DATA.meta.region_index) {
    for (const year of DATA.meta.years) {
      const yd = DATA.regions[r.key].years[year];
      const perCapita = Math.max(yd.per_capita_t_co2e, yd.gwp20.per_capita_t_co2e);
      if (perCapita > expectedMax) expectedMax = perCapita;
    }
  }
  assert.ok(Math.abs(winchesterAxisMax - expectedMax * 1.08) < 0.5,
    `rendered axis max ${winchesterAxisMax}, expected ~${(expectedMax * 1.08).toFixed(2)} (global max x 1.08 headroom)`);

  // Auto mode should let the axis genuinely differ between these two regions' own context sets —
  // otherwise this test couldn't tell "fixed" apart from a chart that just never responds at all.
  fireClick(window, doc.querySelector('[data-scale-mode="auto"]'));
  const winchesterAutoMax = Math.max(...tickValues());
  doc.getElementById("region-select").value = "new-forest";
  fireChange(window, doc.getElementById("region-select"));
  const newForestAutoMax = Math.max(...tickValues());
  assert.notEqual(newForestAutoMax, winchesterAutoMax,
    "auto scale should size the axis to whichever 2-3 regions are shown, which should differ here");
});

test("trend chart's fixed scale also applies to the latest-year bar view", async () => {
  const dom = await loadApp({ region: "new-forest", scale: "fixed" });
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-metric="per_capita"]'));

  const barHeights = () => Array.from(doc.querySelectorAll("#trend-chart svg rect")).map((r) => Number(r.getAttribute("height")));
  const newForestHeights = barHeights();
  doc.getElementById("region-select").value = "winchester";
  fireChange(window, doc.getElementById("region-select"));
  const winchesterHeights = barHeights();

  // Both contexts include Hampshire and the Solent as the last bar; its real value doesn't change
  // between the two, so under fixed scale its rendered bar height shouldn't either.
  assert.equal(newForestHeights[newForestHeights.length - 1], winchesterHeights[winchesterHeights.length - 1],
    "Hampshire and the Solent's bar height shouldn't change when switching the selected region under fixed scale");
});

test("consumption chart's 'By fuel type' defaults to just Fossil fuels and Green energy, summing to the all-fuels total", async () => {
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const { ENERGY_DATA } = getData(window);
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-metric="total"]'));
  fireClick(window, doc.querySelector('[data-energy-unit="toe"]')); // native ktoe, to compare directly against raw fuels_ktoe
  fireClick(window, doc.querySelector('.table-toggle[data-target="consumption-table"]'));

  const rows = tableRows(window, "consumption-table");
  assert.equal(rows.length, 2, `expected exactly Fossil fuels and Green energy rows, got: ${JSON.stringify(rows)}`);
  const fossilRow = rows.find((r) => /Fossil fuels/.test(r[0]));
  const greenRow = rows.find((r) => /Green energy/.test(r[0]));
  assert.ok(fossilRow && greenRow, `expected a Fossil fuels and a Green energy row, got: ${JSON.stringify(rows)}`);

  const c = ENERGY_DATA.regions.winchester.consumption["2024"];
  const mix = ENERGY_DATA.meta.dukes_electricity_mix["2024"];
  const fossilElec = c.fuels_ktoe.Electricity * (mix.fossilPct / 100);
  const renewElec = c.fuels_ktoe.Electricity * (mix.greenPct / 100);
  const expectedFossil = c.fuels_ktoe.Coal + c.fuels_ktoe["Manufactured fuels"] + c.fuels_ktoe.Petroleum + c.fuels_ktoe.Gas + fossilElec;
  const expectedGreen = renewElec + c.fuels_ktoe["Bioenergy and wastes"];

  assert.ok(Math.abs(num(fossilRow[1]) - expectedFossil) < 0.5,
    `Fossil fuels = ${num(fossilRow[1])} ktoe, expected ~${expectedFossil.toFixed(1)}`);
  assert.ok(Math.abs(num(greenRow[1]) - expectedGreen) < 0.5,
    `Green energy = ${num(greenRow[1])} ktoe, expected ~${expectedGreen.toFixed(1)}`);
  assert.ok(Math.abs((num(fossilRow[1]) + num(greenRow[1])) - c.all_fuels_ktoe) < 1,
    `Fossil fuels + Green energy (${num(fossilRow[1]) + num(greenRow[1])}) should sum to all_fuels_ktoe (${c.all_fuels_ktoe})`);
});

test("consumption chart's 'Show all fuel types' expands Electricity into Fossil fuel electricity and Renewable electricity, not a bare Electricity row", async () => {
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const doc = window.document;

  fireClick(window, doc.getElementById("consumption-detail-toggle"));
  fireClick(window, doc.querySelector('.table-toggle[data-target="consumption-table"]'));

  const rows = tableRows(window, "consumption-table");
  const names = rows.map((r) => r[0]);
  assert.equal(rows.length, 7, `expected 7 rows (4 direct fuels + 2 electricity splits + bioenergy), got: ${JSON.stringify(names)}`);
  assert.ok(names.some((n) => /Fossil fuel electricity/.test(n)), `expected a "Fossil fuel electricity" row, got: ${JSON.stringify(names)}`);
  assert.ok(names.some((n) => /Renewable electricity/.test(n)), `expected a "Renewable electricity" row, got: ${JSON.stringify(names)}`);
  assert.ok(!names.some((n) => n === "Electricity"), `"Electricity" should no longer appear as its own bare row, got: ${JSON.stringify(names)}`);
});

test("hovering the 'Fossil fuels'/'Green energy' bars shows the same constituent breakdown 'Show all fuel types' would render, like the sector chart", async () => {
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const { ENERGY_DATA } = getData(window);
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-metric="total"]'));
  const rect = doc.querySelector("#consumption-chart svg rect");
  const ev = new window.MouseEvent("pointermove", { clientX: 10, clientY: 10 });
  rect.dispatchEvent(ev);

  const subRows = Array.from(doc.querySelectorAll(".viz-tooltip .tt-subrow")).map((el) => el.textContent);
  // Whichever of Fossil fuels/Green energy sorts first (larger value) is what's hovered — either
  // way its breakdown should list its own constituent fuels, e.g. "Coal" or "Bioenergy & waste".
  assert.ok(subRows.length >= 2, `expected at least 2 breakdown sub-rows in the tooltip, got: ${JSON.stringify(subRows)}`);
});

test("hovering a derived electricity-split row ('Show all fuel types') shows the actual calculation, not just the result", async () => {
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const { ENERGY_DATA } = getData(window);
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-metric="total"]'));
  fireClick(window, doc.getElementById("consumption-detail-toggle"));

  const rects = Array.from(doc.querySelectorAll("#consumption-chart svg rect"));
  const labels = Array.from(doc.querySelectorAll("#consumption-chart svg text[text-anchor='end']")).map((t) => t.textContent);
  const idx = labels.indexOf("Fossil fuel electricity");
  assert.ok(idx >= 0, `expected to find a "Fossil fuel electricity" row label, got: ${JSON.stringify(labels)}`);

  rects[idx].dispatchEvent(new window.MouseEvent("pointermove", { clientX: 10, clientY: 10 }));
  const subRows = Array.from(doc.querySelectorAll(".viz-tooltip .tt-subrow")).map((el) => el.textContent);
  const mix = ENERGY_DATA.meta.dukes_electricity_mix["2024"];

  assert.ok(subRows.some((r) => /Total electricity/.test(r)), `expected a "Total electricity" calculation row, got: ${JSON.stringify(subRows)}`);
  assert.ok(subRows.some((r) => r.includes(mix.fossilPct.toFixed(1))), `expected the DUKES fossil share (${mix.fossilPct.toFixed(1)}%) shown in the calculation, got: ${JSON.stringify(subRows)}`);
});

test("trend dialog says how much of every region's fall came from electricity, on both horizons", async () => {
  const pct = n => Math.round(n * 100) + "%";
  const { DATA } = getData((await loadApp({ region: "winchester" })).window);
  const years = DATA.meta.years;
  const y0 = years[0], y1 = years[years.length - 1];

  for (const { key, name } of DATA.meta.region_index) {
    const { window } = await loadApp({ region: key });
    const doc = window.document;
    for (const horizon of ["gwp100", "gwp20"]) {
      fireClick(window, doc.querySelector(`[data-horizon="${horizon}"]`));
      fireClick(window, doc.querySelector('[data-info="trend-chart"]'));
      const figure = doc.querySelector("#modal-body .modal-figure");
      assert.ok(figure, `${key} (${horizon}): no explanation of the fall`);

      const at = y => { const yd = DATA.regions[key].years[y]; return horizon === "gwp20" ? yd.gwp20 : yd; };
      const a = at(y0), b = at(y1);
      const fall = a.total_kt_co2e - b.total_kt_co2e;
      const elecFall = a.fuels_kt_co2e.Electricity - b.fuels_kt_co2e.Electricity;
      const rest = yd => yd.total_kt_co2e - yd.fuels_kt_co2e.Electricity;
      const text = figure.textContent;
      [
        `In ${name}, emissions fell ${pct(fall / a.total_kt_co2e)} from ${y0} to ${y1}`,
        `Electricity accounts for ${pct(elecFall / fall)} of that fall`,
        `everything else fell ${pct(1 - rest(b) / rest(a))}`,
        `Electricity is now only ${pct(b.fuels_kt_co2e.Electricity / b.total_kt_co2e)}`
      ].forEach(part => assert.ok(text.includes(part), `${key} (${horizon}): expected "${part}" in "${text}"`));
      doc.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape" }));
    }
  }
});

test("info dialog cross-references open the dialog they name", async () => {
  // Each concept is explained once and linked from everywhere else that touches it ([[key|label]]
  // in INFO_CONTENT). Those links are built when a dialog renders, so they can only work off a
  // delegated click handler — a static querySelectorAll at wire-up never sees them. This test is
  // what catches that regressing back to per-button binding.
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-info="gas-chart"]'));
  const link = doc.querySelector('#modal-body .info-link[data-info="horizon-toggle"]');
  assert.ok(link, "gas chart dialog should link to the time-horizon explanation");

  fireClick(window, link);
  assert.equal(doc.getElementById("modal-title").textContent,
    "100-year vs 20-year time horizon");
});

test("no info dialog leaves an unrendered [[key|label]] marker, or points at a missing entry", async () => {
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const doc = window.document;

  const keys = Array.from(doc.querySelectorAll("[data-info]")).map(b => b.dataset.info);
  assert.ok(keys.length > 0);

  keys.forEach(key => {
    fireClick(window, doc.querySelector(`[data-info="${key}"]`));
    const body = doc.getElementById("modal-body");
    assert.ok(!/\[\[|\]\]/.test(body.textContent),
      `the "${key}" dialog rendered a raw cross-reference marker: ${body.textContent}`);
    body.querySelectorAll(".info-link").forEach(a => {
      fireClick(window, a);
      assert.ok(doc.getElementById("modal-title").textContent.length > 0,
        `"${key}" links to "${a.dataset.info}", which has no INFO_CONTENT entry`);
      fireClick(window, doc.querySelector(`[data-info="${key}"]`));
    });
    doc.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape" }));
  });
});

test("every info dialog follows the same three-part shape, and leads with its summary", async () => {
  // The whole point of the schema is that a reader learns the dialog once: one plain summary
  // first, then how to read the chart, then the method behind a disclosure. A new entry that
  // skips the summary, or puts method rows above it, silently breaks that for every reader.
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const doc = window.document;

  const keys = Array.from(doc.querySelectorAll("[data-info]")).map(b => b.dataset.info);
  assert.ok(keys.length >= 10, `expected the page to expose most dialogs, got ${keys.length}`);

  keys.forEach(key => {
    fireClick(window, doc.querySelector(`[data-info="${key}"]`));
    const body = doc.getElementById("modal-body");

    const summary = body.querySelector("p.modal-summary");
    assert.ok(summary, `the "${key}" dialog has no summary`);
    assert.equal(body.firstElementChild, summary,
      `the "${key}" dialog should open with its summary, not with ${body.firstElementChild.tagName}`);
    assert.ok(summary.textContent.split(/\s+/).length <= 30,
      `the "${key}" dialog's summary is ${summary.textContent.split(/\s+/).length} words; keep it to one sentence`);

    assert.ok(body.querySelector("dl"), `the "${key}" dialog has no method rows`);
    doc.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape" }));
  });
});

test("method detail is collapsed by default, and stays expanded once opened", async () => {
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-info="sector-chart"]'));
  const details = doc.querySelector("#modal-body details.method-block");
  assert.ok(details, "chart dialogs should put their method rows behind a disclosure");
  assert.equal(details.open, false, "method detail should start collapsed for a first-time reader");

  // Expanding is a preference, not a per-dialog state: an expert opens it once and every dialog
  // thereafter opens expanded. jsdom doesn't fire `toggle` off an `open` assignment, so drive it
  // the way a click does.
  details.open = true;
  details.dispatchEvent(new window.Event("toggle"));
  doc.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape" }));

  fireClick(window, doc.querySelector('[data-info="gas-chart"]'));
  assert.equal(doc.querySelector("#modal-body details.method-block").open, true,
    "a different chart's dialog should honour the remembered expanded state");
});

test("the methodology dialog shows its detail without a disclosure", async () => {
  // Someone who clicked "Full methodology & sources" has already asked for the method; putting
  // it behind a second click would be perverse.
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const doc = window.document;

  fireClick(window, doc.querySelector('[data-info="general-methodology"]'));
  assert.equal(doc.querySelector("#modal-body details.method-block"), null);
  assert.ok(doc.querySelector("#modal-body dl dt"), "methodology rows should render directly");
});

test("following a cross-reference shows a breadcrumb back to where it came from", async () => {
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const doc = window.document;
  const back = doc.getElementById("modal-back");

  fireClick(window, doc.querySelector('[data-info="gas-chart"]'));
  assert.ok(back.classList.contains("is-hidden"),
    "a dialog opened from the page has nowhere to go back to");

  fireClick(window, doc.querySelector('#modal-body .info-link[data-info="horizon-toggle"]'));
  assert.equal(doc.getElementById("modal-title").textContent, "100-year vs 20-year time horizon");
  assert.ok(!back.classList.contains("is-hidden"), "breadcrumb should appear after a cross-reference");
  assert.match(back.textContent, /Emissions by greenhouse gas/);

  fireClick(window, back);
  assert.equal(doc.getElementById("modal-title").textContent, "Emissions by greenhouse gas");
  assert.ok(back.classList.contains("is-hidden"), "breadcrumb should clear once back at the root");

  // Opening a dialog from the page again is a fresh start, not a continuation of the old trail.
  fireClick(window, doc.querySelector('#modal-body .info-link[data-info="horizon-toggle"]'));
  doc.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape" }));
  fireClick(window, doc.querySelector('[data-info="sector-chart"]'));
  assert.ok(back.classList.contains("is-hidden"), "closing the dialog should clear the trail");
});

test("the development banner shows on the development GitHub Pages copy only", async () => {
  const dev = await loadApp({ base: "https://garethj.github.io/hampshire-emissions-explorer/" });
  assert.ok(!dev.window.document.getElementById("dev-banner").classList.contains("is-hidden"),
    "the GitHub Pages copy is the development version and should say so");
  const publicLink = dev.window.document.querySelector("#dev-banner a");
  assert.ok(publicLink, "the dev banner should link to the public version");
  assert.equal(publicLink.getAttribute("href"), "https://emissions.winacc.org.uk/");
  assert.deepEqual(dev.errors, []);

  // Releases, wherever they're hosted, including another github.io site and one whose path
  // merely starts with the dev repo's name.
  for (const base of ["http://localhost/", "https://emissions.winacc.org.uk/", "https://emissions.example.org/explorer/",
    "https://garethj.github.io/hampshire-emissions-explorer-release/",
    "https://someone-else.github.io/hampshire-emissions-explorer/"]) {
    const pub = await loadApp({ base });
    assert.ok(pub.window.document.getElementById("dev-banner").classList.contains("is-hidden"),
      `no dev banner expected at ${base}`);
  }
});

test("WinACC branding: header logo and footer credit link out, alongside the source code", async () => {
  const dom = await loadApp();
  const doc = dom.window.document;
  const logoLink = doc.querySelector(".site-header a.brand-mark");
  assert.equal(logoLink.getAttribute("href"), "https://www.winacc.org.uk/");
  assert.equal(logoLink.querySelector("img").getAttribute("alt"), "WinACC");

  const footerLinks = [...doc.querySelectorAll(".site-footer a")].map(a => [a.textContent, a.getAttribute("href")]);
  assert.deepEqual(footerLinks, [
    ["Open Government Licence v3.0", "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/"],
    ["WinACC", "https://www.winacc.org.uk/"],
    ["Source code", "https://github.com/garethj/hampshire-emissions-explorer"],
  ]);

  // DESNZ data is published under the OGL, whose attribution can be included or linked to: the
  // footer names the source and licence, and links to the methodology dialog holding the full
  // statement.
  fireClick(dom.window, doc.querySelector('.site-footer [data-info="general-methodology"]'));
  assert.match(doc.getElementById("modal-body").textContent,
    /Contains public sector information licensed under the Open Government Licence v3\.0\./);
});

test("the 'Provisional' chip shows only while a proposed unitary is selected, and opens the region dialog", async () => {
  // The four proposed unitaries follow an LGR decision that isn't final, so they must be flagged as
  // provisional wherever they're the selected region — and only there, so districts and the
  // Combined County Authority (whose figures won't change) don't carry a warning they don't need.
  const dom = await loadApp({ region: "mid-hampshire" });
  const { window } = dom;
  const doc = window.document;
  const chip = doc.getElementById("provisional-chip");
  const sel = doc.getElementById("region-select");
  const groupOf = Object.fromEntries(getData(window).DATA.meta.region_index.map(r => [r.key, r.group]));

  assert.ok(!chip.classList.contains("is-hidden"), "chip should show on a deep link to a proposed unitary");
  Object.keys(groupOf).forEach(key => {
    sel.value = key;
    fireChange(window, sel);
    assert.equal(chip.classList.contains("is-hidden"), groupOf[key] !== "proposed-unitary",
      `chip visibility is wrong for ${key} (${groupOf[key]})`);
  });

  sel.value = "south-west-hampshire";
  fireChange(window, sel);
  fireClick(window, chip);
  assert.equal(doc.getElementById("modal-title").textContent, "Choosing an area");
  assert.match(doc.getElementById("modal-body").textContent, /12 January 2027/);
});

test("proposed unitaries are labelled provisional in the region select", async () => {
  // Only the selector (plus the chip and dialog) flags them: chart titles, labels and legends
  // deliberately use the plain name, so no chart carries a caveat the others don't.
  const dom = await loadApp({ region: "eastleigh" });
  const doc = dom.window.document;
  const groups = Array.from(doc.querySelectorAll("#region-select optgroup")).map(g => g.label);
  assert.ok(groups.includes("Proposed unitaries (provisional)"), `optgroups were: ${groups.join(", ")}`);
});

// ---------------- estimated consumption footprint ----------------

function setFootprint(window, on) {
  const box = window.document.getElementById("footprint-toggle");
  box.checked = on;
  fireChange(window, box);
}

test("footprint checkbox is only available in the historical view on the 100-year horizon, and remembers being ticked", async () => {
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const doc = window.document;
  const box = doc.getElementById("footprint-toggle");
  const group = doc.getElementById("footprint-toggle-group");

  // Default view is "Latest year": not offered.
  assert.equal(box.disabled, true);
  assert.ok(group.classList.contains("is-hidden"));

  fireClick(window, doc.querySelector('[data-view="historical"]'));
  assert.equal(box.disabled, false);
  assert.ok(!group.classList.contains("is-hidden"));
  setFootprint(window, true);
  assert.ok(doc.querySelectorAll("#trend-chart path.footprint-line").length > 0);

  // 20-year horizon hides it and removes the line…
  fireClick(window, doc.querySelector('[data-horizon="gwp20"]'));
  assert.equal(box.disabled, true);
  assert.equal(box.checked, false);
  assert.ok(group.classList.contains("is-hidden"));
  assert.equal(doc.querySelectorAll("#trend-chart path.footprint-line").length, 0);

  // …and switching back restores the reader's choice rather than clearing it.
  fireClick(window, doc.querySelector('[data-horizon="gwp100"]'));
  assert.equal(box.checked, true);
  assert.ok(doc.querySelectorAll("#trend-chart path.footprint-line").length > 0);
});

test("the trend chart's tickboxes work in every combination, for every region", async () => {
  const { DATA } = getData((await loadApp()).window);
  const set = (window, id, on) => {
    const box = window.document.getElementById(id);
    if (box.disabled || box.checked === on) return;
    box.checked = on;
    fireChange(window, box);
  };
  for (const { key } of DATA.meta.region_index) {
    const dom = await loadApp({ region: key });
    const { window } = dom;
    const doc = window.document;
    fireClick(window, doc.querySelector('[data-view="historical"]'));
    for (const metric of ["total", "per_capita"]) {
      fireClick(window, doc.querySelector(`[data-metric="${metric}"]`));
      for (const compare of [false, true]) {
        for (const pct of [false, true]) {
          for (const footprint of [false, true]) {
            setCompare(window, compare ? "constituents" : "context");
            setChange(window, pct);
            set(window, "footprint-toggle", footprint);
            const combo = `${key} ${metric} compare=${compare} pct=${pct} footprint=${footprint}`;
            assert.deepEqual(dom.errors, [], combo);
            // The legend is drawn last, so it's only there if the whole chart was.
            assert.ok(doc.querySelector("#trend-chart .legend-item"), `${combo}: chart stopped partway`);
          }
        }
      }
    }
  }
});

test("UK average shows per person and in % change, never on plain totals", async () => {
  // Basingstoke's bar ends just below the average, where its value label would meet the line.
  for (const region of ["winchester", "gosport", "basingstoke-and-deane"]) {
    const { window } = await loadApp({ region });
    const { DATA } = getData(window);
    const doc = window.document;
    const refs = () => doc.querySelectorAll("#trend-chart .uk-reference").length;
    const inTable = () => /UK/.test(doc.getElementById("trend-table").textContent);
    const click = (attr, v) => fireClick(window, doc.querySelector(`[data-${attr}="${v}"]`));

    for (const mode of ["auto", "fixed"]) {
      click("scale-mode", mode);
      for (const view of ["latest", "historical"]) {
        click("view", view);
        for (const horizon of ["gwp100", "gwp20"]) {
          click("horizon", horizon);
          click("metric", "total");
          assert.equal(refs(), 0, `${region} ${view}: UK line on totals`);
          assert.ok(!inTable());
          click("metric", "per_capita");
          assert.equal(refs(), 1, `${region} ${view}: no UK line per person`);
          const uk = DATA.uk.years[2024];
          const value = (horizon === "gwp20" ? uk.gwp20 : uk).per_capita_t_co2e;
          assert.ok(doc.getElementById("trend-table").textContent.includes(value.toFixed(2)));
          assert.match(doc.getElementById("trend-chart").textContent, new RegExp("UK average\\s*" + value.toFixed(1)));
          const line = doc.querySelector("#trend-chart line.uk-reference");
          if (line) {
            const y = Number(line.getAttribute("y1"));
            assert.ok(y >= 20, `${region} ${mode}: UK line above the plot`);
            doc.querySelectorAll('#trend-chart text[font-size="13"]').forEach(t => {
              const ty = Number(t.getAttribute("y"));
              assert.ok(ty < y || ty - 11 > y, `${region} ${mode} ${horizon}: UK line runs through "${t.textContent}"`);
            });
          }
        }
        click("horizon", "gwp100");
      }
    }
    setChange(window, true);
    click("metric", "total");
    assert.equal(refs(), 1, "UK should show in % change on totals");
  }
});

test("% change view compares each region with its own 2005 figure, on both metrics and horizons", async () => {
  for (const region of ["winchester", "new-forest", "hampshire-solent"]) {
    const { window } = await loadApp({ region });
    const { DATA } = getData(window);
    const doc = window.document;
    // Off by default.
    assert.doesNotMatch(doc.getElementById("trend-chart-title").textContent, /%/);
    fireClick(window, doc.querySelector('[data-view="historical"]'));
    setChange(window, true);
    setCompare(window, "constituents");

    for (const metric of ["total", "per_capita"]) {
      for (const horizon of ["gwp100", "gwp20"]) {
        fireClick(window, doc.querySelector(`[data-metric="${metric}"]`));
        fireClick(window, doc.querySelector(`[data-horizon="${horizon}"]`));
        assert.match(doc.getElementById("trend-chart-title").textContent, /^% change in /);

        const field = metric === "total" ? "total_kt_co2e" : "per_capita_t_co2e";
        const at = (key, y) => {
          const yd = (key === "uk" ? DATA.uk : DATA.regions[key]).years[y];
          return (horizon === "gwp20" ? yd.gwp20 : yd)[field];
        };
        const rows = Array.from(doc.querySelectorAll("#trend-table tr:not(.pathway tr)")).map(tr => Array.from(tr.children).map(c => c.textContent));
        assert.ok(rows[0].length > 2, "expected several regions to compare");
        rows[0].slice(1).filter(head => !/ population$/.test(head)).forEach((head, i) => {
          const key = head.startsWith("UK") ? "uk"
            : DATA.meta.region_index.find(r => head.startsWith(r.name + " (% change since 2005")).key;
          rows.slice(1).forEach(row => {
            const expected = (at(key, row[0]) / at(key, 2005) - 1) * 100;
            assert.ok(Math.abs(parseFloat(row[i + 1]) - expected) < 0.051,
              `${key} ${row[0]} ${metric} ${horizon}: got ${row[i + 1]}, expected ${expected}`);
          });
        });
      }
    }
  }
});

test("% change axis is the same for every region and scale mode, and its lines stay on the plot", async () => {
  const { DATA } = getData((await loadApp({ region: "winchester" })).window);
  for (const withFootprint of [false, true]) {
  let axis = null;
  for (const { key } of DATA.meta.region_index) {
    const { window } = await loadApp({ region: key });
    const doc = window.document;
    fireClick(window, doc.querySelector('[data-view="historical"]'));
    setChange(window, true);
    if (withFootprint) setFootprint(window, true);
    for (const mode of ["auto", "fixed"]) {
      fireClick(window, doc.querySelector(`[data-scale-mode="${mode}"]`));
      const ticks = Array.from(doc.querySelectorAll('#trend-chart text[text-anchor="end"]'))
        .filter(t => /^-?\d+%$/.test(t.textContent)).map(t => t.textContent + "@" + t.getAttribute("y")).join();
      assert.match(ticks, /^-100%@.*,0%@/);
      axis = axis || ticks;
      assert.equal(ticks, axis, `${key} (${mode}) has a different % axis`);
      doc.querySelectorAll("#trend-chart path").forEach(p => {
        const ys = p.getAttribute("d").match(/,(-?[\d.]+)/g).map(m => parseFloat(m.slice(1)));
        assert.ok(Math.min(...ys) >= 20 && Math.max(...ys) <= 288, `${key}: line leaves the plot area`);
      });
    }
  }
  }
});

test("footprint and % change can be used together, each compared with its own 2005 figure", async () => {
  for (const footprintFirst of [true, false]) {
    const { window } = await loadApp({ region: "winchester" });
    const { DATA } = getData(window);
    const doc = window.document;
    const fp = doc.getElementById("footprint-toggle");
    fireClick(window, doc.querySelector('[data-view="historical"]'));
    if (footprintFirst) { setFootprint(window, true); setChange(window, true); }
    else { setChange(window, true); setFootprint(window, true); }

    // Whichever is ticked first, neither disables or unticks the other.
    assert.ok(!fp.disabled && fp.checked);
    assert.equal(doc.querySelectorAll("#trend-chart path.footprint-line").length, 3);

    const header = Array.from(doc.querySelectorAll("#trend-table thead th")).map((th) => th.textContent);
    const col = header.findIndex((h) => /^Winchester consumption footprint.*% change since 2005/.test(h));
    assert.ok(col > 0, `expected a % footprint column, got ${JSON.stringify(header)}`);
    const ratios = DATA.meta.uk_footprint.years;
    const years = DATA.regions.winchester.years;
    const at = (y) => years[y].per_capita_t_co2e * ratios[y].ratio;
    tableRows(window, "trend-table").forEach((row) => {
      if (!ratios[row[0]]) { assert.equal(row[col], "–"); return; }
      const expected = (at(row[0]) / at(2005) - 1) * 100;
      assert.ok(Math.abs(parseFloat(row[col]) - expected) < 0.051, `${row[0]}: got ${row[col]}, expected ${expected}`);
    });
  }
});

test("latest-year % change ranks every plotted area against the year before, in every combination", async () => {
  const { DATA } = getData((await loadApp()).window);
  const years = DATA.meta.years, ly = years[years.length - 1], py = years[years.length - 2];
  for (const { key: region } of DATA.meta.region_index) {
    const dom = await loadApp({ region });
    const { window } = dom;
    const doc = window.document;
    setChange(window, true);
    for (const compare of ["context", "constituents"]) {
      setCompare(window, compare);
      for (const metric of ["total", "per_capita"]) {
        for (const horizon of ["gwp100", "gwp20"]) {
          fireClick(window, doc.querySelector(`[data-metric="${metric}"]`));
          fireClick(window, doc.querySelector(`[data-horizon="${horizon}"]`));
          const combo = `${region} ${compare} ${metric} ${horizon}`;
          const field = metric === "total" ? "total_kt_co2e" : "per_capita_t_co2e";
          const at = (k, y) => { const yd = (k === "uk" ? DATA.uk : DATA.regions[k]).years[y]; return (horizon === "gwp20" ? yd.gwp20 : yd)[field]; };
          const title = doc.getElementById("trend-chart-title").textContent;
          assert.ok(title.startsWith(`% change in ${metric === "total" ? "total emissions" : "emissions per person"}, ${py}–${ly}`), `${combo}: ${title}`);

          const rows = tableRows(window, "trend-table");
          if (region === "hampshire" && compare === "constituents") assert.equal(rows.length, 12, combo); // 11 districts and the UK
          const expected = rows.map((r) => {
            const k = r[0].startsWith("UK") ? "uk" : DATA.meta.region_index.find((x) => x.name === r[0]).key;
            return (at(k, ly) / at(k, py) - 1) * 100;
          });
          rows.forEach((r, i) => assert.ok(Math.abs(parseFloat(r[3]) - expected[i]) < 0.051, `${combo}: ${r}`));
          expected.forEach((v, i) => assert.ok(i === 0 || v <= expected[i - 1], `${combo}: not ranked at ${rows[i][0]}`));

          // A rise is drawn to the right of zero and a fall to its left, inside the plot.
          const zero = Number(doc.querySelector("#trend-chart svg > line").getAttribute("x1"));
          const bars = Array.from(doc.querySelectorAll("#trend-chart .trend-row-bar"));
          assert.equal(bars.length, rows.length, combo);
          bars.forEach((bar, i) => {
            const x = Number(bar.getAttribute("x")), w = Number(bar.getAttribute("width"));
            assert.ok(x >= 0 && x + w <= 860, combo);
            assert.ok(Math.abs((expected[i] < 0 ? x + w : x) - zero) <= 1, `${combo}: ${rows[i][0]} doesn't start at zero`);
          });
        }
      }
    }
    assert.deepEqual(dom.errors, [], region);
  }
});

test("Winchester's 2024 total rose while its emissions per person fell, and the dialog says so", async () => {
  const { window } = await loadApp({ region: "hampshire" });
  const doc = window.document;
  setChange(window, true);
  setCompare(window, "constituents");
  const winchester = () => tableRows(window, "trend-table").find((r) => r[0] === "Winchester")[3];
  assert.equal(winchester(), "-0.6%");
  fireClick(window, doc.querySelector('[data-metric="total"]'));
  assert.equal(winchester(), "+1.2%");
  assert.equal(tableRows(window, "trend-table")[0][0], "Winchester");
  fireClick(window, doc.querySelector('[data-info="change-toggle"]'));
  const text = doc.getElementById("modal-body").textContent;
  for (const figure of ["+1.2%", "-0.6%", "-12.0%", "+5.2%"]) assert.ok(text.includes(figure), figure);
});

test("latest-year view ignores the footprint tickbox and keeps % change, and going back restores both", async () => {
  const { window } = await loadApp({ region: "winchester" });
  const doc = window.document;
  const box = doc.getElementById("footprint-toggle");
  const title = () => doc.getElementById("trend-chart-title").textContent;
  fireClick(window, doc.querySelector('[data-view="historical"]'));
  setFootprint(window, true);
  setChange(window, true);

  fireClick(window, doc.querySelector('[data-view="latest"]'));
  assert.match(title(), /% change.*2023–2024/);
  assert.ok(box.disabled && !box.checked);

  fireClick(window, doc.querySelector('[data-view="historical"]'));
  assert.match(title(), /% change/);
  assert.ok(!box.disabled && box.checked);
});

// What the breakdown charts show under "% change", worked out from the data by itself: each category's
// figures in the years compared.
function changeFigures(window, region, chart, search) {
  const { DATA, ENERGY_DATA } = getData(window), trend = search.includes("view=trend"), perPerson = !search.includes("metric=total");
  const years = chart === "generation" ? ENERGY_DATA.meta.generation_years.filter((y) => y <= 2024) : DATA.meta.years;
  const shown = trend ? years : years.slice(-2);
  const each = (y, v) => (perPerson ? v / DATA.regions[region].years[y].population_thousands : v);
  const parts = (y) => {
    const yd = DATA.regions[region].years[y], em = search.includes("horizon=20") ? yd.gwp20 : yd, e = ENERGY_DATA.regions[region];
    if (chart === "sector") return search.includes("emissions=fuel") ? em.fuels_kt_co2e : em.sectors_kt_co2e;
    if (chart === "gas") return em.gases_kt_co2e;
    if (chart === "generation") return { Solar: e.generation[y].by_technology_mwh.Solar };
    return e.consumption[y].sector_ktoe;
  };
  return { years: shown, parts: Object.keys(parts(shown[0])).map((name) => ({ name, values: shown.map((y) => each(y, parts(y)[name])) })) };
}

test("% change is right on every breakdown chart, for every region, and n/a where a percentage means nothing", async () => {
  const { window } = await loadApp({ search: "?change=1&consumption=sector" });
  const doc = window.document, { DATA } = getData(window), sel = doc.getElementById("region-select");
  const label = { LULUCF: "Land use & forestry", CH4: "CH4 (methane)", N2O: "N2O (nitrous oxide)", "Industrial, Commercial and other": "Industrial, commercial & other" };
  let checked = 0, na = 0;
  for (const settings of [[], ["metric=total", "emissions=fuel"], ["horizon=20", "scale=fixed"], ["view=trend"], ["view=trend", "metric=total", "emissions=fuel", "horizon=20", "scale=fixed"]]) {
    const search = settings.map((x) => "&" + x).join(""), trend = settings.includes("view=trend");
    fireClick(window, doc.getElementById("reset-controls"));
    ["change=1", "consumption=sector", ...settings].forEach((x) => use(window, LINK_SETTINGS[x]));
    for (const { key } of DATA.meta.region_index) {
      sel.value = key;
      fireChange(window, sel);
      for (const chart of ["sector", "gas", "generation", "consumption"]) {
        const where = `${key}${search} ${chart}`;
        assert.match(doc.getElementById(`${chart}-chart-title`).textContent, /: % change in .*, (2005|2014|2023)–2024/, where);
        const { years, parts } = changeFigures(window, key, chart, search);
        const header = Array.from(doc.querySelectorAll(`#${chart}-table thead th`)).map((th) => th.textContent);
        const rows = tableRows(window, `${chart}-table`);
        const spoken = doc.querySelector(`#${chart}-chart svg`).getAttribute("aria-label");
        for (const { name, values } of parts) {
          const text = label[name] || name, first = values[0];
          const cells = trend ? rows.map((row) => row[header.findIndex((h) => h.startsWith(text + " ("))]) : [rows.find((row) => row[0] === text)[4]];
          const comparable = first > 0;
          cells.forEach((cell, i) => {
            checked++;
            if (!comparable) { na++; assert.match(cell, /^n\/a/, `${where} ${name}`); return; }
            const expected = (values[trend ? i : 1] / first - 1) * 100;
            assert.ok(Math.abs(num(cell) - expected) < 0.06, `${where} ${name} ${years[i]}: ${cell}, expected ${expected}`);
          });
          if (trend) assert.ok(Array.from(doc.querySelectorAll(`#${chart}-chart text`)).some((t) => t.textContent === "0%"), `${where}: no 0% gridline`);
          // A line that can't be drawn is named under the chart instead.
          if (trend) {
            assert.equal(spoken.includes(text + " went"), comparable, `${where} ${name}`);
            assert.equal(/Not shown: (.*)$/.exec(doc.querySelector(`#${chart}-chart .legend`).textContent)?.[1].includes(text) || false, !comparable, `${where} ${name}`);
          }
        }
        // Everything stays inside the plot, with rises right of zero and falls left of it.
        doc.querySelectorAll(`#${chart}-chart rect`).forEach((bar) => {
          const x = Number(bar.getAttribute("x")), w = Number(bar.getAttribute("width"));
          assert.ok(x >= 0 && x + w <= 860.5, `${where}: bar at ${x}, ${w} wide`);
        });
        doc.querySelectorAll(`#${chart}-chart path:not(.label-leader)`).forEach((path) => {
          path.getAttribute("d").match(/,(-?[\d.]+)/g).forEach((m) => assert.ok(+m.slice(1) >= 19.9 && +m.slice(1) <= 308.1, `${where}: line leaves the plot`));
        });
      }
    }
  }
  assert.ok(checked > 5000 && na > 200, `${checked} checked, ${na} n/a`);
});

test("a category that goes below zero is drawn falling past -100%, and tiny sub-sectors stay n/a", async () => {
  const { window } = await loadApp({ search: "?region=new-forest&view=trend&change=1&emissions=fuel&metric=total" });
  const doc = window.document;
  assert.match(doc.querySelector("#sector-chart svg").getAttribute("aria-label"), /Livestock, waste & land went from 0\.0% to -3\d\d\.\d%/);
  const ticks = Array.from(doc.querySelectorAll("#sector-chart text")).map((t) => t.textContent);
  assert.ok(ticks.includes("-400%") && ticks.includes("0%"), ticks.join());

  // Basingstoke's agricultural gas rose several hundred per cent, from under 0.1% of its total.
  for (const search of ["&subsectors=1", ""]) {
    const latest = (await loadApp({ search: "?region=basingstoke-and-deane&change=1&metric=total" + search })).window;
    if (search) {
      assert.equal(tableRows(latest, "sector-table").find((row) => row[1] === "Agriculture Gas")[5], "n/a");
      assert.doesNotMatch(latest.document.querySelector("#sector-chart svg").getAttribute("aria-label"), /Agriculture — Gas/);
    } else {
      // Grouped bars have no such limit, down to large industrial sites at 0.04%.
      use(latest, '[data-sector-view="fuel"]');
      assert.match(latest.document.querySelector("#sector-chart svg").getAttribute("aria-label"), /Large industrial sites: -\d/);
    }
  }
});

test("sub-sectors and fuel types show their change from the year before", async () => {
  const { window } = await loadApp({ search: "?change=1&metric=total&subsectors=1&fuels=all" });
  const { DATA, ENERGY_DATA } = getData(window);
  const subs = (which) => Object.assign({}, ...Object.values(DATA[`subsector_detail_${which}_year`].winchester));
  const before = subs("previous"), after = subs("latest");
  const rows = tableRows(window, "sector-table");
  assert.equal(rows.length, Object.keys(after).length);
  const gas = rows.find((r) => r[1] === "Commercial Gas");
  assert.ok(Math.abs(num(gas[5]) - (after["Commercial Gas"] / before["Commercial Gas"] - 1) * 100) < 0.06, gas.join());
  assert.match(gas[4], /^\+6\.\d kt$/);
  const coal = tableRows(window, "consumption-table").find((r) => /Coal/.test(r[0]));
  const fuels = (y) => ENERGY_DATA.regions.winchester.consumption[y].fuels_ktoe;
  assert.ok(coal && fuels(2024).Coal < fuels(2023).Coal && /^-/.test(coal[3]), String(coal));
});

test("consumption by fuel shows % change since 2005 too, keeping the lines that green energy flattens", async () => {
  for (const [search, lines] of [["", ["Fossil fuels", "Green energy"]], ["&fuels=all", ["Oil (petroleum)", "Gas", "Coal", "Bioenergy & waste", "Renewable electricity"]]]) {
    const { window } = await loadApp({ search: "?view=trend&change=1&metric=total" + search });
    const doc = window.document, { ENERGY_DATA } = getData(window);
    assert.match(doc.getElementById("consumption-chart-title").textContent, /: % change in .*, 2005–2024$/);
    const spoken = doc.querySelector("#consumption-chart svg").getAttribute("aria-label");
    lines.forEach((name) => assert.ok(spoken.includes(name + " went from 0.0% to "), `${name}: ${spoken}`));
    if (!search) continue;
    const header = Array.from(doc.querySelectorAll("#consumption-table thead th")).map((th) => th.textContent);
    const fuels = (y) => ENERGY_DATA.regions.winchester.consumption[y].fuels_ktoe;
    const cell = tableRows(window, "consumption-table").at(-1)[header.findIndex((h) => h.startsWith("Bioenergy"))];
    assert.ok(Math.abs(num(cell) - (fuels(2024)["Bioenergy and wastes"] / fuels(2005)["Bioenergy and wastes"] - 1) * 100) < 0.06, cell);
  }
});

test("a tiny change doesn't show as -0.0%", async () => {
  const { window } = await loadApp({ search: "?change=1" });
  assert.doesNotMatch(window.document.getElementById("panel-dashboard").textContent, /-0\.0%|[+-]0 kg/);
});

test("footprint table columns are territorial × that year's UK ratio, and blank where DEFRA has no figure yet", async () => {
  const dom = await loadApp({ region: "test-valley" });
  const { window } = dom;
  const { DATA } = getData(window);
  const doc = window.document;
  fireClick(window, doc.querySelector('[data-view="historical"]'));
  fireClick(window, doc.querySelector('[data-metric="total"]'));
  setFootprint(window, true);

  const header = Array.from(doc.querySelectorAll("#trend-table thead th")).map((th) => th.textContent);
  const fpCol = header.findIndex((h) => /^Test Valley consumption footprint/.test(h));
  assert.ok(fpCol > 0, `expected a Test Valley footprint column, got ${JSON.stringify(header)}`);

  const rows = tableRows(window, "trend-table");
  const ratios = DATA.meta.uk_footprint.years;
  DATA.meta.years.forEach((year, i) => {
    const cell = rows[i][fpCol];
    if (ratios[year]) {
      const expected = DATA.regions["test-valley"].years[year].total_kt_co2e * ratios[year].ratio;
      assert.ok(Math.abs(num(cell) - expected) < 1, `${year}: table shows ${cell}, expected ~${expected}`);
    } else {
      assert.equal(cell, "–", `${year} has no UK ratio, so the footprint cell should be blank, got ${cell}`);
    }
  });
  // The site's latest DESNZ year is ahead of DEFRA's, so at least the last row is blank.
  assert.equal(rows[rows.length - 1][fpCol], "–");
});

test("one footprint line per plotted region, and the fixed axis rises to fit them", async () => {
  const dom = await loadApp({ region: "hampshire-solent", scale: "fixed" });
  const { window } = dom;
  const doc = window.document;
  fireClick(window, doc.querySelector('[data-view="historical"]'));
  fireClick(window, doc.querySelector('[data-metric="total"]'));
  setFootprint(window, true);

  const regionLines = doc.querySelectorAll("#trend-chart .legend-item:not(.is-reference) .legend-swatch.line").length;
  const fpLines = doc.querySelectorAll("#trend-chart path.footprint-line");
  assert.equal(fpLines.length, regionLines);
  assert.ok(doc.querySelector("#trend-chart .legend .legend-swatch.dashed"), "expected a dashed legend entry");

  // Hampshire and the Solent's total footprint is the largest value on the site, so it sets the
  // fixed axis; every point must sit inside the plot (top margin 20px), not clipped above it.
  fpLines.forEach((path) => {
    const ys = path.getAttribute("d").match(/[ML][\d.]+,([\d.]+)/g).map((seg) => Number(seg.split(",")[1]));
    assert.ok(Math.min(...ys) >= 20, `footprint line runs above the plot area (min y ${Math.min(...ys)})`);
  });

  fireClick(window, doc.querySelector('[data-info="trend-chart"]'));
  assert.match(doc.querySelector('#modal-body dd[data-row="axis"]').textContent, /estimated consumption footprint/);
});

test("footprint dialog says exports are excluded and gives the ratio's local-authority denominator from the data", async () => {
  // Phil pointed out that "incl. imports" read as territorial plus imports, and that DEFRA's UK
  // territorial total doesn't match the sum of DESNZ's local authorities. The ratio divides by
  // that local-authority sum, and the dialog must say so with figures that follow the data.
  const dom = await loadApp({});
  const { window } = dom;
  const doc = window.document;
  fireClick(window, doc.querySelector('[data-info="footprint-toggle"]'));
  const body = doc.getElementById("modal-body").textContent;
  assert.match(body, /including imports and excluding exports/);

  const fp = getData(window).DATA.meta.uk_footprint;
  const ly = Math.max(...Object.keys(fp.years).map(Number));
  const e = fp.years[ly];
  const gap = Math.round((1 - e.la_territorial_mt_co2e / e.territorial_mt_co2e) * 100);
  const terms = Array.from(doc.querySelectorAll("#modal-body dt")).map((dt) => dt.textContent);
  const denom = doc.querySelectorAll("#modal-body dd")[terms.indexOf("Denominator")];
  assert.ok(denom, `expected a Denominator row, got ${JSON.stringify(terms)}`);
  assert.match(denom.textContent, new RegExp(`${gap}% less than the UK's national territorial total in ${ly}`));
  assert.match(body, new RegExp(`\\(${e.ratio.toFixed(2)} in ${ly}\\)`));
});

test("the work-in-progress chip and footer link both open the about dialog, with a contact link", async () => {
  // Chris asked for the site to say what it does, that it's a work in progress, and how to send
  // comments. The chip makes that status visible to everyone; the dialog must carry a real,
  // clickable route to WinACC, not just text naming one.
  const dom = await loadApp({ region: "winchester" });
  const { window } = dom;
  const doc = window.document;

  const openers = doc.querySelectorAll('[data-info="about"]');
  assert.ok(doc.querySelector('.site-header [data-info="about"]'), "the header should have a chip opening the about dialog");
  assert.ok(doc.querySelector('.site-footer [data-info="about"]'), "the footer should link to the about dialog");

  openers.forEach(btn => {
    fireClick(window, btn);
    assert.equal(doc.getElementById("modal-title").textContent, "About this tool");
    assert.match(doc.querySelector("#modal-body p.modal-summary").textContent, /work in progress/);
    const contact = doc.querySelector('#modal-body .read-it a[href="https://www.winacc.org.uk/contact/"]');
    assert.ok(contact, "the about dialog should link to WinACC's contact page");
    assert.equal(contact.rel, "noopener");
    assert.ok(doc.querySelector('#modal-body a[href="https://github.com/garethj/hampshire-emissions-explorer"]'), "the about dialog should link to the GitHub repo");
    doc.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape" }));
  });
});
