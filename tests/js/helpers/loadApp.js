"use strict";
// Loads the real index.html + app.js (unmodified) into a jsdom document, exactly as a browser
// would via <script src>, so integration tests exercise the actual control-wiring/rendering code
// path rather than a re-implementation of it. Three jsdom gaps are patched below, for things that
// work fine in a real browser but aren't implemented in jsdom: SVGElement.getBBox() (used for
// label-collision avoidance in the historical trend chart), window.matchMedia (used to re-render on
// OS theme change) and window.scrollTo (used to keep a chart still when a setting changes).

const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const ROOT = path.join(__dirname, "..", "..", "..");

function readFile(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

// Builds a single HTML document with every <script src="..."> in index.html inlined, in the same
// order, so jsdom's parser executes them synchronously exactly like a browser loading the real
// page would — no fetch/network involved.
// `patchData`, if given, is a function (data, energyData) run in the page after the data scripts and
// before app.js, so a test can put the app in front of data the committed files don't contain. It
// is passed as source text, so it can't close over test variables.
function buildInlinedHtml({ patchData } = {}) {
  let html = readFile("index.html");
  html = html.replace(
    /<script src="([^"]+)"><\/script>/g,
    (match, src) => {
      const patch = patchData && src.includes("app.js")
        ? `<script>(${patchData})(window.MHE_DATA, window.MHE_ENERGY_DATA);</script>` : "";
      return `${patch}<script>${readFile(src)}</script>`;
    }
  );
  // The stylesheet <link> isn't needed (jsdom doesn't apply CSS layout) and pulling in Google
  // Fonts would attempt a real network request — strip both <link> tags.
  html = html.replace(/<link[^>]+>/g, "");
  return html;
}

// Every page loaded since takePageErrors() last ran. An error thrown inside an event handler doesn't
// reach the test that fired the event, so without a check after each test a chart can die halfway
// through drawing while everything drawn before the error still satisfies the assertions.
let loadedDoms = [];

function takePageErrors() {
  const errors = loadedDoms.flatMap((dom) => dom.errors.map((e) => (e && e.stack) || String(e)));
  loadedDoms = [];
  return errors;
}

// Loads the app in a fresh jsdom window and resolves once app.js's init() has run (i.e. after
// DOMContentLoaded has fired) — mirrors a real page being ready for interaction.
// `base` sets the page's address, for tests of hostname-dependent behaviour (the dev banner shown
// only on the GitHub Pages copy) — no request is made to it, since every script is inlined.
// `search` is the whole query string, for links that carry more than a region.
// `scale` is "fixed" to start on the fixed axis scale instead of the default auto.
async function loadApp({ region, search, scale, base = "http://localhost/", patchData } = {}) {
  const query = new URLSearchParams(Object.entries({ region, scale }).filter(([, v]) => v)).toString();
  const url = search ? base + search : query ? `${base}?${query}` : base;
  const dom = new JSDOM(buildInlinedHtml({ patchData }), {
    url,
    runScripts: "dangerously",
    pretendToBeVisual: true,
  });

  const { window } = dom;

  // Collects any uncaught script error thrown while jsdom runs app.js (init, or later from a
  // dispatched event handler) — surfaced on dom.errors so a test driving many control
  // combinations can assert none of them crashed the app, without needing to predict which one.
  dom.errors = [];
  loadedDoms.push(dom);
  window.addEventListener("error", (ev) => dom.errors.push(ev.error || ev.message));

  // jsdom doesn't implement SVG layout, so getBBox() throws "not implemented" — the historical
  // trend chart uses it purely to nudge overlapping text labels apart, which has no bearing on
  // the underlying data these tests check, so a fixed zero-size box is a safe stand-in.
  window.SVGElement.prototype.getBBox = () => ({ x: 0, y: 0, width: 0, height: 0 });

  // jsdom's matchMedia is unimplemented by default; app.js only uses it to add a change listener
  // for re-rendering on OS theme change, which these tests never trigger.
  window.matchMedia = window.matchMedia || (() => ({
    matches: false,
    media: "",
    addEventListener: () => {},
    removeEventListener: () => {},
  }));

  // jsdom's scrollTo does nothing but print a "Not implemented" stack trace, once per control
  // change, which buries the test results and reads like a failure. jsdom has no layout to scroll;
  // the Playwright suite checks the scrolling itself.
  window.scrollTo = () => {};

  await new Promise((resolve) => {
    if (window.document.readyState === "complete") {
      resolve();
    } else {
      window.addEventListener("load", resolve);
    }
  });

  return dom;
}

// Fires a native "change" event on a control element (select/checkbox), matching how a real user
// interaction would be dispatched, rather than calling app.js's internal handlers directly.
function fireChange(window, el) {
  el.dispatchEvent(new window.Event("change", { bubbles: true }));
}

function fireClick(window, el) {
  el.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
}

// Reads DATA/ENERGY_DATA straight off window (set by the inlined data scripts) rather than
// re-reading the JSON files separately, so assertions compare the app against the exact same
// object it rendered from.
function getData(window) {
  return { DATA: window.MHE_DATA, ENERGY_DATA: window.MHE_ENERGY_DATA };
}

// Parses a rendered <table> (trend-table / sector-table / etc.) into rows of cell text, skipping
// the header row — the simplest stable way to check what actually landed on screen without
// depending on app.js's internal data structures. Leaves out the net-zero pathway rows.
function tableRows(window, tableId) {
  const table = window.document.querySelector(`#${tableId} table`);
  if (!table) return [];
  return Array.from(table.querySelectorAll("tbody:not(.pathway) tr")).map((tr) =>
    Array.from(tr.querySelectorAll("td, th")).map((cell) => cell.textContent)
  );
}

module.exports = { loadApp, takePageErrors, fireChange, fireClick, getData, tableRows };
