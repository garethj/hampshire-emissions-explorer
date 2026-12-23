import json
import re
import sys
from collections import defaultdict
from datetime import date

import openpyxl

from la_config import ALL_LAS, REGION_DEFS

RENEWABLE_SRC = sys.argv[1] if len(sys.argv) > 1 else "renewable_electricity_source.xlsx"
TFEC_SRC = sys.argv[2] if len(sys.argv) > 2 else "energy_consumption_source.xlsx"
DUKES_SRC = sys.argv[3] if len(sys.argv) > 3 else "dukes_source.xlsx"

# DUKES/IEA standard conversion, also used by DESNZ itself throughout this dataset family.
KTOE_TO_MWH = 11630.0

# The TFEC workbook's column headers wrap onto several lines and carry footnote markers that
# shift year to year (e.g. "Coal:\nTotal\n[Note 2]") — normalize to a stable "Coal: Total" form
# before matching, rather than relying on the exact (fragile) header text.
def normalize_header(h):
    if not h:
        return h
    h = re.sub(r"\[.*?\]", "", str(h))
    return re.sub(r"\s+", " ", h).strip()


# DESNZ's own fuel categories (in the "energy sources" chart's "complex" view). No suppression
# in this dataset (unlike renewable generation above), so these are used as published.
FUEL_CATEGORIES = ["Coal", "Manufactured fuels", "Petroleum", "Gas", "Electricity", "Bioenergy and wastes"]

# DESNZ's alternate split of the same total — by *sector* (Domestic / Transport / Industrial,
# Commercial and other) rather than by fuel type. Both splits sum to the same "All fuels: Total"
# figure; this one exists so the consumption chart can offer a "by sector" view alongside its
# "by fuel type" one, mainly to make visible how much of an area's consumption total is driven by
# large industrial/commercial energy users (e.g. New Forest's oil refining) rather than households
# — see note_industrial_consumption below for why that distinction matters.
SECTOR_CATEGORIES = ["Domestic", "Transport", "Industrial, Commercial and other"]

# Groups the workbook's 12 raw technology columns into a handful of chart-friendly buckets.
# Wave/Tidal is folded into "Other" rather than "Wind" since it's a distinct (marine, not wind)
# technology that's negligible in these local authorities. "Other" also absorbs any gap between the
# sum of the visible columns and the workbook's own "Total" column, so that the groups always add up
# to it. There's no gap in practice: DESNZ's Total leaves out the cells it suppresses ("[X]"), so
# their output is missing from both. See note_suppression below.
TECH_GROUPS = {
    # Same column under two names: DESNZ renamed it in the release covering 2014-2025.
    "Solar": ["Photovoltaics", "Solar PV"],
    "Wind": ["Onshore Wind", "Offshore Wind"],
    "Hydro": ["Hydro"],
    "Bioenergy & waste": [
        "Anaerobic Digestion", "Sewage Gas", "Landfill Gas", "Municipal Solid Waste",
        "Animal Biomass", "Plant Biomass", "Cofiring",
    ],
    "Other": ["Wave/Tidal"],
}
TECH_GROUP_NAMES = list(TECH_GROUPS.keys())


# Columns the workbook carries alongside the technologies, not used here.
IGNORED_GENERATION_COLUMNS = {"Estimated number of households"}


def check_generation_header(cols, sheet_name):
    """Stop if DESNZ has renamed, added or dropped a technology column.

    An unmatched column would otherwise fail silently: read_generation_year folds any gap against
    the published Total into "Other", so every total would still add up with, say, all solar
    relabelled as "Other".
    """
    known = {c for raw_cols in TECH_GROUPS.values() for c in raw_cols}
    unknown = sorted(set(cols) - known - IGNORED_GENERATION_COLUMNS - {"Total"})
    missing = [c for raw_cols in TECH_GROUPS.values() for c in raw_cols if c not in cols]
    if "Solar PV" in cols or "Photovoltaics" in cols:
        missing = [c for c in missing if c not in TECH_GROUPS["Solar"]]
    if "Total" not in cols:
        missing.append("Total")
    if unknown or missing:
        sys.exit(f"{sheet_name}: unexpected technology columns (unrecognised: {unknown}, missing: {missing}) "
                 "- has the workbook layout changed? Update TECH_GROUPS in process_energy.py.")


def numeric(v):
    return v if isinstance(v, (int, float)) else 0.0


def read_renewable_sheet(wb, sheet_name):
    """One of the workbook's per-year sheets as {local authority: {column: cell}}, or None."""
    if sheet_name not in wb.sheetnames:
        return None
    header = None
    by_la = {}
    for row in wb[sheet_name].iter_rows(values_only=True):
        if header is None:
            if row and row[0] == "Local Authority Code [note 1]":
                header = [normalize_header(h) for h in row]
                check_generation_header([h for h in header[4:] if h], sheet_name)
            continue
        if row[1] in ALL_LAS:
            by_la[row[1]] = {header[i]: row[i] for i in range(4, len(header)) if header[i]}
    return by_la


def read_generation_year(wb, year):
    generation = read_renewable_sheet(wb, f"LA - Generation, {year}")
    if generation is None:
        return None
    # DESNZ hides some plants' output, but not their capacity: the only sign of what's missing.
    capacity = read_renewable_sheet(wb, f"LA - Capacity, {year}")
    if capacity is None:
        sys.exit(f"No capacity sheet for {year}, needed to size the generation DESNZ suppresses.")
    by_la = {}
    for la, cols in generation.items():
        total = numeric(cols.get("Total"))
        groups = {}
        accounted = 0.0
        for group, raw_cols in TECH_GROUPS.items():
            v = sum(numeric(cols.get(c)) for c in raw_cols)
            groups[group] = v
            accounted += v
        # See TECH_GROUPS: keeps the groups adding up to DESNZ's Total.
        groups["Other"] += max(0.0, total - accounted)
        # Suppressed cells count as 0 above, so record them, with the capacity of the plants behind them.
        hidden = {
            group: {c: numeric(capacity[la].get(c)) for c in raw_cols if cols.get(c) == "[X]"}
            for group, raw_cols in TECH_GROUPS.items()
        }
        by_la[la] = {"total_mwh": total, "by_technology_mwh": groups, "hidden": hidden}
    return by_la


def read_tfec_year(wb, year):
    sheet_name = str(year)
    if sheet_name not in wb.sheetnames:
        return None
    ws = wb[sheet_name]
    header = None
    by_la = {}
    for row in ws.iter_rows(values_only=True):
        if header is None:
            if row and row[0] == "Code":
                header = [normalize_header(h) for h in row]
            continue
        la = row[2]
        if la not in ALL_LAS:
            continue
        cols = {header[i]: row[i] for i in range(len(header)) if header[i]}
        fuels_ktoe = {f: numeric(cols.get(f"{f}: Total")) for f in FUEL_CATEGORIES}
        sector_ktoe = {s: numeric(cols.get(f"All fuels: {s}")) for s in SECTOR_CATEGORIES}
        by_la[la] = {
            "electricity_consumption_mwh": fuels_ktoe["Electricity"] * KTOE_TO_MWH,
            "fuels_ktoe": fuels_ktoe,
            "sector_ktoe": sector_ktoe,
            "all_fuels_ktoe": numeric(cols.get("All fuels: Total")),
        }
    return by_la


# DUKES chapter 6 table 6.5a is Great Britain's national electricity generation mix — a single
# time series, not split by local authority, unlike everything else this module parses. "Share of
# renewable generation" is the row DUKES itself uses for this ratio; the residual (100% minus it)
# is nuclear, fossil fuel and net imports combined, not fossil fuel alone — see app.js's
# electricityGreenFossilSplit for how this app discloses that simplification.
def read_dukes_renewable_share(wb):
    ws = wb["6.5a"]
    header = None
    share_row = None
    for row in ws.iter_rows(values_only=True):
        if header is None:
            if row and row[0] == "Electricity generation (ktoe)":
                header = row
            continue
        if row and row[0] == "Share of renewable generation":
            share_row = row
            break
    if header is None or share_row is None:
        sys.exit("Could not find DUKES table 6.5a's \"Share of renewable generation\" row — has the DUKES 6.5 workbook layout changed?")
    mix = {}
    for i in range(1, len(header)):
        if header[i] is None or share_row[i] is None:
            continue
        year = int(str(header[i]).strip())
        green_pct = round(numeric(share_row[i]) * 100, 3)
        mix[year] = {"greenPct": green_pct, "fossilPct": round(100 - green_pct, 3)}
    return mix


def build_region_series(per_year_la, la_list, la_weight, value_key):
    weight = lambda la: (la_weight[la] if la_weight else 1.0)
    out = {}
    for year, by_la in per_year_la.items():
        if by_la is None:
            continue
        present = [la for la in la_list if la in by_la]
        if not present:
            continue
        if value_key == "generation":
            total = sum(by_la[la]["total_mwh"] * weight(la) for la in present)
            groups = {
                g: round(sum(by_la[la]["by_technology_mwh"][g] * weight(la) for la in present), 3)
                for g in TECH_GROUP_NAMES
            }
            out[year] = {"total_mwh": round(total, 3), "by_technology_mwh": groups}
            hidden = {}
            for la in present:
                for group, columns in by_la[la]["hidden"].items():
                    for column, mw in columns.items():
                        found = hidden.setdefault(group, {})
                        found[column] = round(found.get(column, 0) + mw * weight(la), 3)
            if hidden:
                out[year]["hidden_capacity_mw"] = hidden
        else:
            total = sum(by_la[la]["electricity_consumption_mwh"] * weight(la) for la in present)
            fuels = {
                f: round(sum(by_la[la]["fuels_ktoe"][f] * weight(la) for la in present), 4)
                for f in FUEL_CATEGORIES
            }
            sectors = {
                s: round(sum(by_la[la]["sector_ktoe"][s] * weight(la) for la in present), 4)
                for s in SECTOR_CATEGORIES
            }
            all_fuels = round(sum(by_la[la]["all_fuels_ktoe"] * weight(la) for la in present), 4)
            out[year] = {
                "electricity_consumption_mwh": round(total, 3),
                "fuels_ktoe": fuels,
                "sector_ktoe": sectors,
                "all_fuels_ktoe": all_fuels,
            }
    return out


def main():
    renewable_wb = openpyxl.load_workbook(RENEWABLE_SRC, read_only=True, data_only=True)
    tfec_wb = openpyxl.load_workbook(TFEC_SRC, read_only=True, data_only=True)
    dukes_wb = openpyxl.load_workbook(DUKES_SRC, read_only=True, data_only=True)
    dukes_electricity_mix = read_dukes_renewable_share(dukes_wb)

    generation_by_year = {}
    for year in range(2014, 2031):
        by_la = read_generation_year(renewable_wb, year)
        if by_la is not None:
            generation_by_year[year] = by_la

    consumption_by_year = {}
    for year in range(2005, 2031):
        by_la = read_tfec_year(tfec_wb, year)
        if by_la is not None:
            consumption_by_year[year] = by_la

    generation_years = sorted(generation_by_year.keys())
    consumption_years = sorted(consumption_by_year.keys())

    # Same REGION_DEFS as mid_hampshire_emissions.json (see la_config.py) — kept as (key, name,
    # las, weight) tuples here to match this function's existing shape.
    regions_spec = [(r["key"], r["name"], r["las"], r["weight"]) for r in REGION_DEFS]

    out = {
        "meta": {
            "source_renewable": "DESNZ Regional renewable statistics — renewable electricity by local authority",
            "source_renewable_url": "https://www.gov.uk/government/statistics/regional-renewable-statistics",
            "source_consumption": "DESNZ Total final energy consumption at regional and local authority level",
            "source_consumption_url": "https://www.gov.uk/government/collections/total-final-energy-consumption-at-sub-national-level",
            "source_dukes": "DESNZ DUKES table 6.5a — Share of renewable electricity generation (Great Britain)",
            "source_dukes_url": "https://www.gov.uk/government/statistics/renewable-sources-of-energy-chapter-6-digest-of-united-kingdom-energy-statistics-dukes",
            "units": "MWh",
            "generation_years": generation_years,
            "consumption_years": consumption_years,
            "technology_groups": TECH_GROUP_NAMES,
            "fuel_categories": FUEL_CATEGORIES,
            "sector_categories": SECTOR_CATEGORIES,
            "dukes_electricity_mix": dukes_electricity_mix,
            "note_dukes_electricity_mix": "\"greenPct\" is DUKES table 6.5a's \"Share of renewable generation\" for Great Britain as a whole, not a local figure — the national grid pools generation, so no dataset ties a specific area's electricity consumption back to specific generation sources. \"fossilPct\" is the remainder (100 minus greenPct), which is DUKES's usual simplification for a two-way green/fossil split, but strictly includes nuclear and net imports alongside fossil fuel, not fossil fuel alone.",
            "units_consumption": "ktoe (kilotonnes of oil equivalent), except electricity_consumption_mwh which is MWh",
            "note_boundary": "Same Mid-Hampshire / Hampshire and the Solent constituent local authorities and Mid-Hampshire population-based retained fractions as mid_hampshire_emissions.json — see that file's note_boundary for the full explanation.",
            "note_suppression": "DESNZ suppresses some generation cells (marked \"[X]\" in the source workbook) to avoid revealing individual plants' output, and leaves them out of its published local authority totals too. Every generation figure here that covers a suppressed cell is therefore a minimum. hidden_capacity_mw lists, by technology group and then DESNZ's own technology, the capacity in MW of the plants whose output is suppressed that year (capacity isn't suppressed), scaled for split districts like every other figure. Suppression was much heavier from 2019, and 2015 is the only year with none in these local authorities, so totals can't be compared between years where hidden_capacity_mw differs. Solar is never suppressed here. The consumption-by-fuel dataset has no equivalent suppression.",
            "note_ktoe_conversion": "Energy consumption is published in ktoe (kilotonnes of oil equivalent); electricity_consumption_mwh converts the Electricity fuel category to MWh using the standard DUKES/IEA factor of 1 toe = 11.63 MWh, for comparison against renewable generation (also in MWh). The consumption-by-fuel chart displays all fuels in ktoe, DESNZ's native unit.",
            "note_industrial_consumption": "DESNZ's energy consumption dataset counts every unit of fuel burned within a local authority's boundary, including fuel used by large industrial sites (e.g. oil refining) to make products that are then consumed elsewhere — it measures fuel burned on-site, not fuel used by local residents and businesses. DESNZ's emissions statistics attribute CO2 by point-source location under separate rules, and don't necessarily scale with this consumption total in the same way. So a local authority with a large single industrial site (New Forest's oil refining is the clearest example in this dataset) can show a consumption total that looks disproportionately high next to its emissions total, without either figure being wrong — they're measuring different things. The consumption chart's \"by sector\" view (Domestic / Transport / Industrial, Commercial and other) exists to make this visible: a high \"Industrial, Commercial and other\" share relative to Domestic and Transport is the signal that a large non-household energy user, rather than local demand, is driving the area's total.",
            "generated": date.today().isoformat(),
        },
        "regions": {},
    }

    for key, name, la_list, weight in regions_spec:
        out["regions"][key] = {
            "name": name,
            "generation": build_region_series(generation_by_year, la_list, weight, "generation"),
            "consumption": build_region_series(consumption_by_year, la_list, weight, "consumption"),
        }

    with open("mid_hampshire_energy.json", "w") as f:
        json.dump(out, f, indent=1)

    with open("mid_hampshire_energy.js", "w") as f:
        f.write("window.MHE_ENERGY_DATA = ")
        json.dump(out, f, indent=1)
        f.write(";\n")

    print("Generation years:", generation_years[0], "-", generation_years[-1])
    print("Consumption years:", consumption_years[0], "-", consumption_years[-1])
    latest_shared_year = min(generation_years[-1], consumption_years[-1])
    for key, _name, _la_list, _weight in regions_spec:
        r = out["regions"][key]
        gen = r["generation"][latest_shared_year]["total_mwh"]
        con = r["consumption"][latest_shared_year]["electricity_consumption_mwh"]
        print(f"{key} {latest_shared_year}: renewable generation {gen:,.0f} MWh = "
              f"{100 * gen / con:.1f}% of electricity consumption ({con:,.0f} MWh)")


if __name__ == "__main__":
    main()
