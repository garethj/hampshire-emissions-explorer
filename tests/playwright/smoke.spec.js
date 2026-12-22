"use strict";
// UI smoke checks for what only a real browser can verify: actual SVG chart rendering, CSS-driven
// show/hide, and light/dark theme — the jsdom suite in tests/js/ already covers data-and-
// calculation correctness across every control permutation, so these stay few and high-level.
// Run manually via `npm run test:ui`, not on every commit (needs a downloaded browser).
const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  page.on("pageerror", (err) => { throw err; });
});

test("loads Winchester by default and renders the trend chart as SVG", async ({ page }) => {
  await page.goto("index.html");
  await expect(page.locator("#sector-chart-title")).toContainText("Winchester");
  await expect(page.locator("#trend-chart svg")).toBeVisible();
  // Default view is "latest" (bars, one <rect> per region shown); the historical line view is
  // covered separately below.
  await expect(page.locator("#trend-chart svg rect")).not.toHaveCount(0);
});

test("deep link opens directly into the requested region", async ({ page }) => {
  await page.goto("index.html?region=isle-of-wight");
  await expect(page.locator("#region-select")).toHaveValue("isle-of-wight");
  await expect(page.locator("#sector-chart-title")).toContainText("Isle of Wight");
});

test("switching region updates every region-scoped chart title and the URL", async ({ page }) => {
  await page.goto("index.html");
  await page.selectOption("#region-select", "portsmouth");
  await expect(page.locator("#sector-chart-title")).toContainText("Portsmouth");
  await expect(page.locator("#gas-chart-title")).toContainText("Portsmouth");
  await expect(page).toHaveURL(/region=portsmouth/);
});

test("metric/view/horizon toggles switch active state and re-render without a page error", async ({ page }) => {
  await page.goto("index.html");
  await page.click('[data-view="historical"]');
  await expect(page.locator('[data-view="historical"]')).toHaveClass(/is-active/);
  await expect(page.locator("#trend-chart svg polyline, #trend-chart svg path").first()).toBeVisible();

  await page.click('[data-horizon="gwp20"]');
  await expect(page.locator("#horizon-banner")).toBeVisible();
  await expect(page.locator("body")).toHaveClass(/horizon-gwp20/);

  await page.click('[data-metric="total"]');
  await expect(page.locator('[data-metric="total"]')).toHaveClass(/is-active/);
});

test("'Show as table' reveals the data table", async ({ page }) => {
  await page.goto("index.html");
  const table = page.locator("#trend-table");
  await expect(table).toHaveClass(/is-hidden/);
  await page.click('.table-toggle[data-target="trend-table"]');
  await expect(table).not.toHaveClass(/is-hidden/);
  await expect(table.locator("table")).toBeVisible();
});

test("info modal opens on click and closes on Escape", async ({ page }) => {
  await page.goto("index.html");
  await page.click('[data-info="trend-chart"]');
  await expect(page.locator("#modal-overlay")).toBeVisible();
  await expect(page.locator("#modal-title")).not.toBeEmpty();
  await page.keyboard.press("Escape");
  await expect(page.locator("#modal-overlay")).toBeHidden();
});

test("renders without a page error in forced dark mode", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("index.html");
  await expect(page.locator("#trend-chart svg")).toBeVisible();
});

test("modal title and close button stay in view when the body content is scrolled", async ({ page }) => {
  await page.goto("index.html");
  // "Full methodology & sources" is the longest dialog on the site, tall enough to scroll on any
  // reasonably-sized viewport.
  await page.click('[data-info="general-methodology"]');
  const before = await page.locator("#modal-close").boundingBox();

  await page.locator("#modal-body").evaluate((el) => { el.scrollTop = el.scrollHeight; });
  const after = await page.locator("#modal-close").boundingBox();

  expect(after).toEqual(before);
  await expect(page.locator("#modal-close")).toBeInViewport();
  await expect(page.locator("#modal-title")).toBeInViewport();
});

// The chart scale toggle now governs every chart including the trend chart (its "fixed" scale is
// a single site-wide maximum there, rather than a per-tier one — see trendGlobalMax in app.js),
// so it lives in the same page-wide region toggle row as the region selector, rather than its own
// separate sticky row, to avoid spending an extra row's worth of vertical space on it.
test("chart scale toggle lives in the region toggle row, above every chart it governs including the trend chart", async ({ page }) => {
  await page.goto("index.html");
  const scaleToggle = page.locator('.region-toggle-row [data-scale-mode="fixed"]');
  await expect(scaleToggle).toBeVisible();

  const scaleToggleBox = await scaleToggle.boundingBox();
  const trendTitleBox = await page.locator("#trend-chart-title").boundingBox();
  expect(scaleToggleBox.y, "chart scale toggle should render above the trend chart's own title").toBeLessThan(trendTitleBox.y);
});

test("energy unit toggle sits above the generation/consumption charts, not the top control panel, and switches units live", async ({ page }) => {
  await page.goto("index.html");
  await expect(page.locator('#control-panel [data-energy-unit]')).toHaveCount(0);
  await expect(page.locator('#energy-scoped [data-energy-unit="toe"]')).toBeVisible();

  await page.click('.table-toggle[data-target="generation-table"]');
  await expect(page.locator("#generation-table thead th").nth(1)).toContainText("kWh/person");

  await page.click('[data-energy-unit="toe"]');
  await expect(page.locator('[data-energy-unit="toe"]')).toHaveClass(/is-active/);
  await expect(page.locator("#generation-table thead th").nth(1)).toContainText("toe/person");
});

test("'Compare all constituents' checkbox changes the number of chart bars/lines shown", async ({ page }) => {
  await page.goto("index.html?region=eastleigh");
  await page.click('[data-view="historical"]');
  const before = await page.locator("#trend-chart .legend-item").count();
  await page.check("#compare-constituents-toggle");
  const after = await page.locator("#trend-chart .legend-item").count();
  expect(after).not.toBe(before);
});

// Regression test for two real bugs, both the same underlying shape: a chart placed a text label
// in a fixed-width margin sized for a shorter string than what actually got rendered there, so it
// got clipped against the SVG's edge. The first (generation/consumption's value+unit labels, e.g.
// "84,519.7 kWh/person", clipped against the right edge by too-narrow a right margin) is what this
// test originally caught; the second (the green/fossil chart's "Fossil fuel (& other
// non-renewable)" row label, clipped against the *left* edge by a rename that outgrew the fixed
// left margin) is why the check below covers every text element and both edges, not just bold
// value labels on the right. Only a real browser can measure actual rendered text width (jsdom's
// getBBox always returns zeros), which is why this lives here rather than in the jsdom suite.
async function overflowingValueLabels(page, svgSelector) {
  return page.locator(svgSelector).evaluate((svg) => {
    const vb = svg.viewBox.baseVal;
    return Array.from(svg.querySelectorAll("text"))
      .map((t) => {
        const box = t.getBBox();
        return { text: t.textContent, left: box.x, right: box.x + box.width, vbLeft: vb.x, vbRight: vb.x + vb.width };
      })
      // small tolerance for sub-pixel rounding
      .filter((r) => r.right > r.vbRight + 0.5 || r.left < r.vbLeft - 0.5);
  });
}

test("bar chart value labels never overflow the chart's SVG viewBox, even for the longest bar", async ({ page }) => {
  // New Forest is the known worst case (its Fossil fuels bar is the longest in the site, and its
  // value label — "84,519.7 kWh/person" — is one of the widest), but Hampshire and the Solent
  // (largest totals) and Winchester (the default, smallest numbers) exercise the same code path
  // at very different magnitudes.
  for (const region of ["new-forest", "hampshire-solent", "winchester"]) {
    await page.goto(`index.html?region=${region}`);
    await page.click('[data-view="latest"]');

    // Both scale modes: fixed mode's margin is sized from the tier's peak value/label rather
    // than the current region's own (see latestBarRightMargin in app.js), a different code path
    // worth its own overflow check.
    for (const scaleMode of ["fixed", "auto"]) {
      await page.click(`[data-scale-mode="${scaleMode}"]`);
      for (const metric of ["per_capita", "total"]) {
        await page.click(`[data-metric="${metric}"]`);

        // Sector and gas charts don't depend on the energy-unit toggle, so check them once per
        // scale mode/metric rather than inside the unit loop below.
        let sectorOverflow = await overflowingValueLabels(page, "#sector-chart svg");
        expect(sectorOverflow, `sector chart (${region}, ${scaleMode}, ${metric}): ${JSON.stringify(sectorOverflow)}`).toEqual([]);

        await page.check("#sector-detail-toggle");
        sectorOverflow = await overflowingValueLabels(page, "#sector-chart svg");
        expect(sectorOverflow, `sector chart, sub-sector detail (${region}, ${scaleMode}, ${metric}): ${JSON.stringify(sectorOverflow)}`).toEqual([]);
        await page.uncheck("#sector-detail-toggle");

        const gasOverflow = await overflowingValueLabels(page, "#gas-chart svg");
        expect(gasOverflow, `gas chart (${region}, ${scaleMode}, ${metric}): ${JSON.stringify(gasOverflow)}`).toEqual([]);

        for (const unit of ["kwh", "toe"]) {
          await page.click(`[data-energy-unit="${unit}"]`);

          let overflow = await overflowingValueLabels(page, "#generation-chart svg");
          expect(overflow, `generation chart (${region}, ${scaleMode}, ${metric}, ${unit}): ${JSON.stringify(overflow)}`).toEqual([]);

          overflow = await overflowingValueLabels(page, "#consumption-chart svg");
          expect(overflow, `consumption chart, By fuel type (${region}, ${scaleMode}, ${metric}, ${unit}): ${JSON.stringify(overflow)}`).toEqual([]);

          await page.check("#consumption-detail-toggle");
          overflow = await overflowingValueLabels(page, "#consumption-chart svg");
          expect(overflow, `consumption chart, all fuel types (${region}, ${scaleMode}, ${metric}, ${unit}): ${JSON.stringify(overflow)}`).toEqual([]);
          await page.uncheck("#consumption-detail-toggle");

          await page.click('[data-consumption-view="sector"]');
          overflow = await overflowingValueLabels(page, "#consumption-chart svg");
          expect(overflow, `consumption chart, By sector (${region}, ${scaleMode}, ${metric}, ${unit}): ${JSON.stringify(overflow)}`).toEqual([]);
          await page.click('[data-consumption-view="fuel"]');
        }
      }
    }
  }
});

// Regression test for a real bug: a card's own heading could render partially hidden behind the
// sticky control panel/region toggle/energy unit row when a browser-driven scroll (in-page
// search, a fragment link, Tab-focusing an element) landed on it, since nothing reserved enough
// clearance above it. scroll-margin-top (see .card in style.css) fixes this for exactly those
// browser-driven jumps — it doesn't and can't prevent a heading briefly sitting under the sticky
// bars mid-scroll during ordinary continuous scrolling, which is normal for any sticky-header
// design, so this test only checks the "jump to element" case, not continuous scrolling.
test("a card's own heading clears the sticky bars above it when scrolled to directly (not covered)", async ({ page }) => {
  await page.goto("index.html");

  // A card above the energy section (two sticky bars: control panel + region toggle).
  let overlap = await page.evaluate(() => {
    document.getElementById("sector-chart-title").scrollIntoView();
    const cp = document.getElementById("control-panel").getBoundingClientRect().bottom;
    const rt = document.querySelector(".region-toggle-row").getBoundingClientRect().bottom;
    const titleTop = document.getElementById("sector-chart-title").getBoundingClientRect().top;
    return titleTop < Math.max(cp, rt);
  });
  expect(overlap, "sector chart title should clear the control panel + region toggle").toBe(false);

  // A card inside #energy-scoped (three sticky bars, including the energy unit row).
  overlap = await page.evaluate(() => {
    document.getElementById("generation-chart-title").scrollIntoView();
    const eur = document.getElementById("energy-unit-row").getBoundingClientRect().bottom;
    const titleTop = document.getElementById("generation-chart-title").getBoundingClientRect().top;
    return titleTop < eur;
  });
  expect(overlap, "generation chart title should clear all three sticky bars, including the energy unit row").toBe(false);
});

for (const colorScheme of ["light", "dark"]) {
  test(`WinACC logo image loads and the footer shows, in ${colorScheme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("index.html");
    const logo = page.locator(".site-header .brand-mark img");
    await expect(logo).toBeVisible();
    expect(await logo.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
    await expect(page.locator(".site-footer")).toContainText("Created by WinACC");
    await expect(page.locator("#dev-banner")).toBeHidden();
  });
}

test("a shared link opens the same view, Reset clears it without moving the page, and the title goes home", async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 900 });
  await page.goto("index.html?region=hampshire");
  const panel = page.locator("#control-panel");
  const height = (await panel.boundingBox()).height;
  await expect(page.locator("#reset-controls")).toBeHidden();
  await page.click('[data-metric="total"]');
  await page.check("#compare-constituents-toggle");
  await page.check("#pct-change-toggle");
  expect(new URL(page.url()).search).toBe("?region=hampshire&metric=total&compare=all&change=1");
  await expect(page.locator("#reset-controls")).toBeVisible();
  expect((await panel.boundingBox()).height).toBe(height);

  const title = await page.locator("#trend-chart-title").textContent();
  await page.reload();
  await expect(page.locator("#trend-chart-title")).toHaveText(title);

  await page.click("#reset-controls");
  expect(new URL(page.url()).search).toBe("?region=hampshire");
  await page.click("#site-title");
  await expect(page.locator("#region-select")).toHaveValue("winchester");
  expect(new URL(page.url()).search).toBe("");
});

// Accessibility (WCAG 2.2 AA), as far as it can be measured. What the page says to a screen reader is
// checked in the jsdom suite.
const EVERYTHING = "&view=trend&footprint=1&fuels=all";

for (const colorScheme of ["light", "dark"]) {
  test(`text and chart colours have enough contrast, in ${colorScheme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    for (const query of ["?region=gosport", "?region=winchester&horizon=20" + EVERYTHING, "?region=portsmouth&compare=all" + EVERYTHING]) {
      await page.goto("index.html" + query);
      await page.locator(".table-toggle").evaluateAll((els) => els.forEach((e) => e.click()));
      for (const dialog of [false, true]) {
        if (dialog) await page.click('[data-info="trend-chart"]');
        const problems = await page.evaluate(() => {
          const parse = (c) => { const m = c.match(/[\d.]+/g).map(Number); return m.length < 4 ? [...m, 1] : m; };
          const over = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
          const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
          const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
          const behind = (e) => {
            const stack = [];
            for (; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c[3] > 0) stack.push(c); if (c[3] === 1) break; }
            return stack.reverse().reduce((b, c) => over(c, b), [255, 255, 255, 1]);
          };
          const out = new Set();
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) {
            const e = walker.currentNode.parentElement;
            // Disabled controls are exempt.
            if (!walker.currentNode.data.trim() || e.closest("script, .is-disabled") || !e.getClientRects().length) continue;
            const s = getComputedStyle(e), bg = behind(e);
            const r = ratio(over(parse(e.closest("svg") ? s.fill : s.color), bg), bg);
            if (r < 4.5) out.add(`${r.toFixed(2)} "${walker.currentNode.data.trim().slice(0, 30)}"`);
          }
          const probe = document.createElement("i");
          document.querySelector(".card").append(probe);
          const token = (name) => { probe.style.color = `var(${name})`; return parse(getComputedStyle(probe).color); };
          for (const name of [1, 2, 3, 4, 5, 6, 7, 8].map((i) => "--series-" + i).concat("--control-active")) {
            const r = ratio(token(name), token("--surface-1"));
            if (r < 3) out.add(`${r.toFixed(2)} ${name}`);
          }
          probe.remove();
          return [...out];
        });
        expect(problems, query + (dialog ? " (dialog)" : "")).toEqual([]);
      }
    }
  });
}

test("chart text stays full size and inside the chart at every width, without overlapping", async ({ page }) => {
  for (const width of [320, 360, 640, 1100]) {
    await page.setViewportSize({ width, height: 844 });
    for (const query of ["?region=south-west-hampshire&subsectors=1", "?region=new-forest&metric=total&units=ktoe&consumption=sector", "?region=new-forest&metric=total&fuels=all&scale=fixed",
      "?region=winchester" + EVERYTHING, "?region=portsmouth&compare=all" + EVERYTHING, "?region=new-forest&metric=total&view=trend&consumption=sector"]) {
      await page.goto("index.html" + query);
      const problems = await page.evaluate(() => {
        const out = [];
        document.querySelectorAll(".chart-wrap svg").forEach((svg) => {
          const where = svg.parentElement.id, edge = svg.getBoundingClientRect(), scale = svg.getScreenCTM().a;
          const texts = Array.from(svg.querySelectorAll("text")).map((t) => ({ t, b: t.getBoundingClientRect() }));
          texts.forEach(({ t, b }, i) => {
            const size = Number(t.getAttribute("font-size")) * scale;
            if (size < 10) out.push(`${where}: "${t.textContent}" is ${size.toFixed(1)}px`);
            if (b.left < edge.left - 1 || b.right > edge.right + 1 || b.bottom > edge.bottom + 1) out.push(`${where}: "${t.textContent}" is cut off`);
            texts.slice(i + 1).forEach((o) => {
              const x = Math.min(b.right, o.b.right) - Math.max(b.left, o.b.left), y = Math.min(b.bottom, o.b.bottom) - Math.max(b.top, o.b.top);
              if (x > 1 && y > 4) out.push(`${where}: "${t.textContent}" overlaps "${o.t.textContent}"`);
            });
          });
        });
        if (document.documentElement.scrollWidth > innerWidth) out.push("page scrolls sideways");
        return out;
      });
      expect.soft(problems, `${query} at ${width}px`).toEqual([]);
    }
  }
});

test("charts are redrawn to fit when the window changes width", async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 844 });
  await page.goto("index.html");
  await page.setViewportSize({ width: 360, height: 844 });
  await expect.poll(() => page.locator("#sector-chart svg").evaluate((s) => s.getScreenCTM().a)).toBeCloseTo(1, 1);
});

test("tabbing through the page always shows the focus, never under the sticky bars, in either direction", async ({ page }) => {
  for (const viewport of [{ width: 1100, height: 700 }, { width: 320, height: 256 }]) {
    await page.setViewportSize(viewport);
    await page.goto("index.html?region=mid-hampshire&metric=total");
    for (const key of ["Tab", "Shift+Tab"]) {
      let steps = 0;
      for (; steps < 70; steps++) {
        await page.keyboard.press(key);
        const at = await page.evaluate(() => {
          const e = document.activeElement;
          if (e === document.body) return null;
          const b = e.getBoundingClientRect(), s = getComputedStyle(e);
          const seen = [[0.5, 0.5], [0.1, 0.2], [0.9, 0.8]].some(([x, y]) => {
            const t = document.elementFromPoint(b.x + b.width * x, b.y + b.height * y);
            return t && (e.contains(t) || t.contains(e));
          });
          return { name: e.id || e.dataset.info || e.textContent.trim(), seen, outline: s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2 };
        });
        if (!at) break;
        expect(at.seen, `${at.name} hidden (${key}, ${viewport.width}px)`).toBe(true);
        expect(at.outline, `${at.name} has no focus outline`).toBe(true);
      }
      expect(steps).toBeGreaterThan(30);
    }
  }
});

test("a pop-up can be moved onto, and goes on Escape, on leaving and on a click elsewhere", async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 900 });
  for (const [query, chart] of [["?region=winchester", "sector"], ["?region=winchester&view=trend", "trend"], ["?region=winchester&view=trend", "sector"]]) {
    await page.goto("index.html" + query);
    const tip = page.locator(".viz-tooltip");
    const target = page.locator(`#${chart}-chart rect[style*="pointer"]`).first();
    await target.scrollIntoViewIfNeeded();
    const box = await target.boundingBox();
    const x = box.x + box.width / 2, y = box.y + Math.min(20, box.height / 2);
    await page.mouse.move(x, y);
    await expect(tip).toBeVisible();
    const text = await tip.textContent();
    const t = await tip.boundingBox();
    expect(t.y, "off the top").toBeGreaterThanOrEqual(0);
    expect(t.y + t.height, "off the bottom").toBeLessThanOrEqual(900);
    await page.mouse.move(Math.max(x, t.x + 10), t.y > y ? t.y + 10 : t.y + t.height - 10, { steps: 8 });
    await page.waitForTimeout(400);
    await expect(tip, "gone when moved onto").toBeVisible();
    expect(await tip.textContent()).toBe(text);
    await page.mouse.move(2, 2);
    await expect(tip).toBeHidden();
    await page.mouse.move(x, y);
    await expect(tip).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(tip).toBeHidden();
  }
});

test("tapping a chart on a phone shows its pop-up, on screen, until a tap elsewhere", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  for (const query of ["", "?view=trend"]) {
    await page.goto(require("url").pathToFileURL(require("path").join(__dirname, "..", "..", "index.html")) + query);
    await page.locator('#sector-chart rect[style*="pointer"]').first().tap();
    const tip = page.locator(".viz-tooltip");
    await page.waitForTimeout(400);
    await expect(tip).toBeVisible();
    const b = await tip.boundingBox();
    expect(b.x).toBeGreaterThanOrEqual(0);
    expect(b.x + b.width).toBeLessThanOrEqual(360);
    await page.locator("#sector-chart-title").tap();
    await expect(tip).toBeHidden();
  }
  await context.close();
});

test("Tab stays inside an open dialog", async ({ page }) => {
  await page.goto("index.html");
  await page.focus('[data-info="metric-toggle"]');
  await page.keyboard.press("Enter");
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement.closest(".modal"))).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(page.locator('[data-info="metric-toggle"]')).toBeFocused();
});

test("no toolbar squashes its buttons on a narrow screen, and each scrolls to its last control", async ({ page }) => {
  for (const width of [320, 390, 500, 700]) {
    await page.setViewportSize({ width, height: 844 });
    for (const region of ["winchester", "south-west-hampshire"]) {
      await page.goto(`index.html?region=${region}`);
      const problems = await page.evaluate(() => {
        const out = [];
        document.querySelectorAll(".control-panel, .region-toggle-row, .energy-unit-row").forEach((row) => {
          row.querySelectorAll(".seg-toggle").forEach((t) => {
            if (t.scrollWidth > t.clientWidth + 1) out.push(`${row.className}: ${t.textContent.trim()} is clipped`);
          });
          row.scrollLeft = row.scrollWidth;
          const visible = Array.from(row.querySelectorAll("button")).filter((b) => b.offsetWidth);
          const last = visible[visible.length - 1].getBoundingClientRect();
          if (last.right > row.getBoundingClientRect().right + 1) out.push(`${row.className}: last control unreachable`);
        });
        return out;
      });
      expect(problems, `${region} at ${width}px`).toEqual([]);
    }
  }
});

test("the trend chart's options stay on one line on a desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1100, height: 900 });
  await page.goto("index.html");
  const tops = await page.locator("#trend-options-row label").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
  expect(tops.length).toBe(3);
  expect(Math.max(...tops) - Math.min(...tops)).toBeLessThan(6);
});

for (const pct of [false, true]) {
test(`all 11 district names and values fit on a phone, at a readable size (% change ${pct ? "on" : "off"})`, async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("index.html?region=hampshire");
  await page.check("#compare-constituents-toggle");
  if (pct) await page.check("#pct-change-toggle");
  expect(await overflowingValueLabels(page, "#trend-chart svg")).toEqual([]);
  const smallest = await page.locator("#trend-chart svg").evaluate((svg) =>
    Math.min(...Array.from(svg.querySelectorAll("text")).map((t) => t.getBoundingClientRect().height)));
  expect(smallest).toBeGreaterThan(11);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
}

test("'% change' names the year it compares with, and its tooltip stays on screen on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("index.html?region=winchester");
  await expect(page.locator("#pct-change-toggle-label")).toContainText("since 2023");
  await page.click('[data-view="historical"]');
  await page.check("#pct-change-toggle");
  await expect(page.locator("#trend-chart-title")).toContainText("% change");

  const chart = page.locator("#trend-chart svg");
  await chart.scrollIntoViewIfNeeded();
  const box = await chart.boundingBox();
  await page.mouse.move(box.x + box.width * 0.35, box.y + box.height * 0.5);
  const tip = await page.locator(".viz-tooltip").boundingBox();
  expect(tip.x).toBeGreaterThanOrEqual(0);
  expect(tip.x + tip.width).toBeLessThanOrEqual(390);
});
