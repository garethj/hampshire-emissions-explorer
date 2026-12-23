import csv
import json
import sys
from collections import defaultdict
from datetime import date

import footprint
from la_config import ALL_LAS, MID_HAMPSHIRE_LAS, MID_HAMPSHIRE_RETAINED_FRACTION, REGION_DEFS

SRC = sys.argv[1] if len(sys.argv) > 1 else "emissions_source.csv"
FOOTPRINT_SRC = sys.argv[2] if len(sys.argv) > 2 else "footprint_source.ods"

# DESNZ's published "Territorial emissions (kt CO2e)" already applies 100-year Global Warming
# Potentials (GWP100, IPCC AR5 Table 8.A.1 without climate-carbon feedbacks: CH4=28, N2O=265,
# CO2=1) to convert each gas to CO2 equivalent. Methane is short-lived but far more potent while
# it lasts, so a 20-year horizon (GWP20, same AR5 table: CH4=84, N2O=264, CO2=1) tells a
# materially different story for methane-heavy sectors (chiefly Agriculture and Waste). Since
# CO2e_gwp20 = native_gas_mass * GWP20 = (CO2e_gwp100 / GWP100) * GWP20, each row's already-
# published CO2e figure can be rescaled directly by GWP20/GWP100 per gas, without needing the
# native tonnage.
GWP100 = {"CO2": 1.0, "CH4": 28.0, "N2O": 265.0}
GWP20 = {"CO2": 1.0, "CH4": 84.0, "N2O": 264.0}
GWP20_OVER_GWP100 = {gas: GWP20[gas] / GWP100[gas] for gas in GWP100}
GASES = ["CO2", "CH4", "N2O"]

# Emissions regrouped by what was burned, from DESNZ's sub-sectors, which are mostly a sector x fuel
# grid ("Domestic Gas", "Commercial Electricity"). Per DESNZ's technical report (2005 to 2024), a
# sector's "'Other'" is its solid and liquid fuels, mostly oil, with a little that isn't fuel (some
# industrial processes, for example). "Large Industrial Installations" mixes gas, other fuels and
# processes without saying how much of each, so it's kept apart rather than guessed at.
FUELS = ["Electricity", "Gas", "Transport fuel", "Livestock, waste & land", "Other fuels", "Large industrial sites"]

def fuel_of(sector, subsector):
    if subsector.endswith(" Electricity"):
        return "Electricity"
    if subsector.endswith(" Gas"):
        return "Gas"
    if sector == "Transport":
        return "Transport fuel"
    if subsector == "Large Industrial Installations":
        return "Large industrial sites"
    if sector in ("Waste", "LULUCF") or subsector in ("Agriculture Livestock", "Agriculture Soils"):
        return "Livestock, waste & land"
    if subsector.endswith(" 'Other'"):
        return "Other fuels"
    sys.exit(f"New DESNZ sub-sector {subsector!r} in {sector!r}: decide which fuel it belongs to in fuel_of()")

detail = defaultdict(lambda: defaultdict(lambda: defaultdict(lambda: defaultdict(float))))
detail_gwp20 = defaultdict(lambda: defaultdict(lambda: defaultdict(lambda: defaultdict(float))))
detail_gas = defaultdict(lambda: defaultdict(lambda: defaultdict(float)))
detail_gas_gwp20 = defaultdict(lambda: defaultdict(lambda: defaultdict(float)))
population = defaultdict(dict)
area = {}
# Territorial emissions summed over every local authority in the CSV, not just the ones this site
# shows: the denominator of the estimated-footprint ratio (see uk_footprint below).
uk_la_total_kt = defaultdict(float)
uk_la_total_kt_gwp20 = defaultdict(float)
# Every local authority's population, for the UK per-person average.
uk_population = defaultdict(dict)

with open(SRC, newline="", encoding="utf-8") as f:
    reader = csv.DictReader(f)
    for row in reader:
        la = row["Local Authority"]
        year = int(row["Calendar Year"])
        uk_val = float(row["Territorial emissions (kt CO2e)"])
        uk_la_total_kt[year] += uk_val
        uk_la_total_kt_gwp20[year] += uk_val * GWP20_OVER_GWP100.get(row["Greenhouse gas"], 1.0)
        # Blank on the few rows DESNZ can't assign to a local authority ("Unallocated
        # consumption" and similar): their emissions still count towards the UK, nobody lives there.
        if row["Mid-year Population (thousands)"]:
            uk_population[year][la] = float(row["Mid-year Population (thousands)"])
        if la not in ALL_LAS:
            continue
        sector = row["LA GHG Sector"]
        subsector = row["LA GHG Sub-sector"]
        gas = row["Greenhouse gas"]
        val = float(row["Territorial emissions (kt CO2e)"])
        detail[year][la][sector][subsector] += val
        detail_gwp20[year][la][sector][subsector] += val * GWP20_OVER_GWP100.get(gas, 1.0)
        detail_gas[year][la][gas] += val
        detail_gas_gwp20[year][la][gas] += val * GWP20_OVER_GWP100.get(gas, 1.0)
        population[year][la] = float(row["Mid-year Population (thousands)"])
        area[la] = float(row["Area (km2)"])

years = sorted(detail.keys())
sectors = sorted({s for y in detail for la in detail[y] for s in detail[y][la]})

# Estimated-footprint ratio per year: UK consumption-based emissions (DEFRA's Figure 8) divided by
# the sum of every local authority's territorial emissions in this same DESNZ CSV. Not DEFRA's own
# UK territorial column: that's the national inventory total, about 7% higher, because it includes
# emissions DESNZ doesn't assign to any local authority. Dividing by the local-authority sum keeps
# the ratio on the same basis as the figures it's applied to, so every UK area's estimated
# footprint adds up to the UK footprint. Kept only for years both sources cover: years DESNZ has
# but DEFRA doesn't yet (DEFRA runs about a year behind) are left out rather than carried forward,
# so the app's estimated-footprint line simply stops at DEFRA's latest year.
uk_footprint_years = footprint.parse_footprint(FOOTPRINT_SRC)
uk_footprint = {
    "source": footprint.SOURCE_LABEL,
    "source_url": footprint.SOURCE_URL,
    "edition": footprint.published_title(FOOTPRINT_SRC),
    "note": "consumption_mt_co2e is UK consumption-based emissions and territorial_mt_co2e the UK national territorial total, both from DEFRA's Figure 8 (Mt CO2e, AR5 GWP100). la_territorial_mt_co2e is the sum of every UK local authority's territorial emissions in the DESNZ local dataset, which leaves out emissions not assigned to any local authority. ratio = consumption_mt_co2e / la_territorial_mt_co2e. The app multiplies each region's DESNZ territorial figure by that year's ratio to estimate its consumption-based footprint: including emissions embedded in imports, excluding those from making exports. No consumption-based data is published below UK level, so every region gets the same national ratio.",
    "years": {
        y: {
            "consumption_mt_co2e": v["consumption_mt_co2e"],
            "territorial_mt_co2e": v["territorial_mt_co2e"],
            "la_territorial_mt_co2e": round(uk_la_total_kt[y] / 1000, 3),
            "ratio": round(v["consumption_mt_co2e"] / (uk_la_total_kt[y] / 1000), 4),
        }
        for y, v in sorted(uk_footprint_years.items()) if y in detail
    },
}
if not uk_footprint["years"]:
    sys.exit(f"{FOOTPRINT_SRC} shares no years with {SRC} — wrong file?")

def la_year_sector(detail_map, year, la, sector):
    if sector not in detail_map[year][la]:
        return 0.0
    return sum(detail_map[year][la][sector].values())

out = {
    "meta": {
        "source": "DESNZ UK local authority and regional greenhouse gas emissions statistics",
        "source_url": "https://www.gov.uk/government/collections/uk-local-authority-and-regional-greenhouse-gas-emissions-statistics",
        "units": "kt CO2e (thousand tonnes carbon dioxide equivalent), territorial basis",
        "years": years,
        "sectors": sectors,
        "gases": GASES,
        "constituent_las": MID_HAMPSHIRE_LAS,
        "note_boundary": "Mid-Hampshire (proposed unitary, per the Government's provisional 'minded-to' LGR decision of 10 December 2026) = East Hampshire + Winchester + New Forest + Test Valley, adjusted to exclude the 7 parishes moving to South-West/South-East Hampshire under the same decision (Clanfield, Horndean, Rowlands Castle from East Hampshire; Newlands from Winchester; Chilworth, Nursling and Rownhams, Valley Park from Test Valley). New Forest is included whole. No official sub-district emissions data exists, so each split district's contribution is scaled down by its 2021 Census parish population share instead of using the whole district — see mid_hampshire_retained_fraction.",
        "mid_hampshire_retained_fraction": {la: round(f, 4) for la, f in MID_HAMPSHIRE_RETAINED_FRACTION.items()},
        "note_hampshire_solent": "Hampshire and the Solent Combined County Authority (established 4 June 2026 under SI 2026/595) = Hampshire County Council + Portsmouth City Council + Southampton City Council + Isle of Wight Council. Modelled here as the sum of all 11 current Hampshire districts plus Portsmouth, Southampton and Isle of Wight (Hampshire CC itself isn't a DESNZ-reporting unit). This total isn't affected by the 7-parish boundary change above, since those parishes stay within the CCA regardless of which new unitary they land in.",
        "note_other_unitaries": "The minded-to decision of 10 December 2026 would create three further new unitaries alongside Mid-Hampshire: North Hampshire (Basingstoke and Deane + Hart + Rushmoor, no parish split) and South-East/South-West Hampshire (each combining whole neighbouring districts with the moving-parish fraction of a Mid-Hampshire district that joins them instead — see note_boundary above for which parishes). Isle of Wight is unaffected and remains standalone. Portsmouth and Southampton do NOT remain standalone unitaries — they're absorbed into South-East and South-West Hampshire respectively. The decision is provisional: representations close on 12 January 2027, and a final decision and Parliamentary approval would follow. It replaces the March 2026 decision, withdrawn on 7 September 2026, which also moved four New Forest parishes to South-West Hampshire. These four unitaries will be recalculated if the final boundaries differ. Sources: https://questions-statements.parliament.uk/written-statements/detail/2026-12-10/hcws568 and https://www.hants.gov.uk/News/20261210LGR_minded_to_decision",
        "region_index": [{"key": r["key"], "name": r["name"], "group": r["group"], "parent": r["parent"]} for r in REGION_DEFS],
        "note_gwp20": "DESNZ's published figures (everything outside the 'gwp20' keys below) use 100-year Global Warming Potentials (GWP100), the international reporting standard, converting CH4 and N2O to CO2e using IPCC AR5 values. This site additionally computes an unofficial 20-year-horizon view (GWP20, same AR5 table) by rescaling each gas's already-published CO2e contribution by GWP20/GWP100 for that gas — methane is ~3x more potent on a 20-year view than on the standard 100-year one, so this shifts sectors, gases and regions with more Agriculture (livestock) and Waste (landfill) noticeably higher relative to their official figure. Nested 'gwp20' objects mirror the shape of their parent (same keys: total_kt_co2e, per_capita_t_co2e, sectors_kt_co2e, gases_kt_co2e, fuels_kt_co2e).",
        "note_fuels": "fuels_kt_co2e regroups DESNZ's sub-sectors by what was burned (fuel_of_subsector says which goes where). It adds up to total_kt_co2e, like sectors_kt_co2e. Electricity is emissions from power stations, which DESNZ allocates to where the electricity is used.",
        "fuels": FUELS,
        "fuel_of_subsector": {sub: fuel_of(s, sub) for s in sectors for sub in sorted({x for y in detail for la in detail[y] for x in detail[y][la].get(s, {})})},
        "gwp100_factors": {"CO2": GWP100["CO2"], "CH4": GWP100["CH4"], "N2O": GWP100["N2O"]},
        "gwp20_factors": {"CO2": GWP20["CO2"], "CH4": GWP20["CH4"], "N2O": GWP20["N2O"]},
        "note_uk": "'uk' is the reference line on the trend chart: every row in the DESNZ local dataset, including the small amount it can't assign to a local authority, divided by the summed population of every UK local authority.",
        "uk_footprint": uk_footprint,
        "generated": date.today().isoformat()
    },
    "areas_km2": area,
    "regions": {}
}

def sector_totals_for(detail_map, y, la_list, la_weight):
    return {
        s: round(sum(la_year_sector(detail_map, y, la, s) * (la_weight[la] if la_weight else 1.0) for la in la_list), 4)
        for s in sectors
    }

def gas_totals_for(detail_map, y, la_list, la_weight):
    return {
        g: round(sum(detail_map[y][la].get(g, 0.0) * (la_weight[la] if la_weight else 1.0) for la in la_list), 4)
        for g in GASES
    }

# DESNZ allocates power station emissions to wherever the electricity is used, so "Electricity" is a
# region's use of it, not its power stations.
def fuel_totals_for(detail_map, y, la_list, la_weight):
    totals = dict.fromkeys(FUELS, 0.0)
    for la in la_list:
        for sector, subs in detail_map[y][la].items():
            for sub, v in subs.items():
                totals[fuel_of(sector, sub)] += v * (la_weight[la] if la_weight else 1.0)
    return {f: round(v, 4) for f, v in totals.items()}

def build_region(name, la_list, la_weight=None):
    r = {"name": name, "las": la_list, "years": {}}
    for y in years:
        pop = sum(population[y][la] * (la_weight[la] if la_weight else 1.0) for la in la_list if la in population[y])
        sector_totals = sector_totals_for(detail, y, la_list, la_weight)
        sector_totals_gwp20 = sector_totals_for(detail_gwp20, y, la_list, la_weight)
        gas_totals = gas_totals_for(detail_gas, y, la_list, la_weight)
        gas_totals_gwp20 = gas_totals_for(detail_gas_gwp20, y, la_list, la_weight)
        total = round(sum(sector_totals.values()), 4)
        total_gwp20 = round(sum(sector_totals_gwp20.values()), 4)
        r["years"][y] = {
            "total_kt_co2e": total,
            "population_thousands": round(pop, 3),
            "per_capita_t_co2e": round((total * 1000) / (pop * 1000), 4) if pop else None,
            "sectors_kt_co2e": sector_totals,
            "gases_kt_co2e": gas_totals,
            "fuels_kt_co2e": fuel_totals_for(detail, y, la_list, la_weight),
            "gwp20": {
                "total_kt_co2e": total_gwp20,
                "per_capita_t_co2e": round((total_gwp20 * 1000) / (pop * 1000), 4) if pop else None,
                "sectors_kt_co2e": sector_totals_gwp20,
                "gases_kt_co2e": gas_totals_gwp20,
                "fuels_kt_co2e": fuel_totals_for(detail_gwp20, y, la_list, la_weight)
            }
        }
    return r

# The trend chart's UK reference line. Kept out of "regions" because it isn't one: it can't be
# selected, and it mustn't join the region set that fixed-scale maxima are taken over.
def uk_year(y):
    pop = sum(uk_population[y].values())
    total, total_gwp20 = uk_la_total_kt[y], uk_la_total_kt_gwp20[y]
    return {
        "total_kt_co2e": round(total, 4),
        "population_thousands": round(pop, 3),
        "per_capita_t_co2e": round(total / pop, 4),
        "gwp20": {"total_kt_co2e": round(total_gwp20, 4), "per_capita_t_co2e": round(total_gwp20 / pop, 4)},
    }

out["uk"] = {"years": {y: uk_year(y) for y in years}}

for r in REGION_DEFS:
    out["regions"][r["key"]] = build_region(r["name"], r["las"], r["weight"])

latest = years[-1]
def subsector_detail(detail_map, la_list, year, la_weight=None):
    agg = defaultdict(lambda: defaultdict(float))
    for la in la_list:
        w = la_weight[la] if la_weight else 1.0
        for sector, subs in detail_map[year][la].items():
            for sub, v in subs.items():
                agg[sector][sub] += v * w
    return {s: {k: round(v, 4) for k, v in subs.items()} for s, subs in agg.items()}

# The latest year's, and the year before's for the site's % change view.
for name, year in (("latest", latest), ("previous", years[-2])):
    out[f"subsector_detail_{name}_year"] = {
        "year": year,
        **{r["key"]: subsector_detail(detail, r["las"], year, r["weight"]) for r in REGION_DEFS},
        "gwp20": {r["key"]: subsector_detail(detail_gwp20, r["las"], year, r["weight"]) for r in REGION_DEFS}
    }

with open("mid_hampshire_emissions.json", "w") as f:
    json.dump(out, f, indent=1)

with open("mid_hampshire_emissions.js", "w") as f:
    f.write("window.MHE_DATA = ")
    json.dump(out, f, indent=1)
    f.write(";\n")

print("years:", years[0], "-", years[-1])
fp_years = sorted(uk_footprint["years"])
print(f"UK footprint ratio: {fp_years[0]}-{fp_years[-1]}, latest {uk_footprint['years'][fp_years[-1]]['ratio']}")
print("regions built:", len(REGION_DEFS))
print("Mid-Hampshire retained fraction per district:", {la: round(f, 4) for la, f in MID_HAMPSHIRE_RETAINED_FRACTION.items()})
print("Winchester latest total:", out["regions"]["winchester"]["years"][latest]["total_kt_co2e"], "kt CO2e")
print("Mid-Hampshire latest total:", out["regions"]["mid-hampshire"]["years"][latest]["total_kt_co2e"], "kt CO2e")
print("Hampshire and the Solent latest total:", out["regions"]["hampshire-solent"]["years"][latest]["total_kt_co2e"], "kt CO2e")

# Sanity check: the four proposed unitaries + Isle of Wight should sum to exactly the same total
# as Hampshire and the Solent (they're built from the same 14 local authorities, just regrouped),
# modulo rounding. A mismatch here would mean a local authority is missing or double-counted
# somewhere in REGION_DEFS.
future_split_total = sum(
    out["regions"][k]["years"][latest]["total_kt_co2e"]
    for k in ["north-hampshire", "mid-hampshire", "south-east-hampshire", "south-west-hampshire", "isle-of-wight"]
)
solent_total = out["regions"]["hampshire-solent"]["years"][latest]["total_kt_co2e"]
assert abs(future_split_total - solent_total) < 0.5, \
    f"Future unitaries ({future_split_total}) don't sum to Hampshire and the Solent ({solent_total}) — check REGION_DEFS"
print(f"Cross-check OK: North + Mid + South-East + South-West Hampshire + Isle of Wight = {future_split_total:.1f} kt CO2e "
      f"vs Hampshire and the Solent = {solent_total:.1f} kt CO2e")
