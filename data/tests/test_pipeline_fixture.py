"""
End-to-end fixture tests for the actual data pipeline scripts (process.py, process_energy.py) —
run the real scripts, unmodified, against tiny synthetic source files in a temp directory, then
check the output against independently hand-computed expectations.

Unlike test_committed_data.py (which checks the *real*, committed output against invariants the
pipeline should always satisfy), this exercises the pipeline code itself on inputs small enough to
verify by hand, catching a change to the aggregation/weighting/rescaling logic that a committed-
output-only check couldn't (e.g. if it broke in a way that happened to still satisfy every
invariant on the real, larger dataset).

Slower than the other test modules (subprocess + real script execution) but still well under a
second for fixtures this small.
"""
import csv
import json
import os
import subprocess
import sys
import unittest
from tempfile import TemporaryDirectory

DATA_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, DATA_DIR)

import la_config as lc  # noqa: E402
from tests.ods_fixture import TITLE as FOOTPRINT_TITLE, write_footprint_ods  # noqa: E402

# Must match process.py's own tables — if DESNZ or process.py's IPCC AR5 source ever changes
# these, update both places.
GWP100 = {"CO2": 1.0, "CH4": 28.0, "N2O": 265.0}
GWP20 = {"CO2": 1.0, "CH4": 84.0, "N2O": 264.0}

YEARS = [2020, 2021]
# DEFRA's footprint runs a year behind DESNZ, so the fixture mirrors that: 2019 (before the DESNZ
# fixture's range, should be dropped), 2020 (overlaps, kept) and nothing for 2021 (should be left
# out, not carried forward from 2020).
FOOTPRINT_YEARS = {2019: (800.0, 450.0), 2020: (700.0, 400.0)}
SECTORS_SUBS = {
    "Transport": ["Transport Road"],
    "Agriculture": ["Agriculture Livestock", "Agriculture 'Other'"],
    "Industry": ["Industry 'Other'", "Large Industrial Installations"],
    "Waste": ["Waste 'Other'"],
    "Domestic": ["Domestic Electricity", "Domestic Gas"],
    "Commercial": ["Commercial Electricity"],
}
GASES = ["CO2", "CH4", "N2O"]
# A local authority outside Hampshire: process.py must ignore it for every region but still count
# it in the UK local-authority total that the footprint ratio divides by.
OTHER_LAS = ["Hartlepool"]
UNALLOCATED_KT = 28.0


def la_base_value(la, year, sector, gas):
    # Deterministic, distinct-per-key value so every (LA, year, sector, gas) combination is
    # independently identifiable in the output — collisions would hide aggregation bugs.
    seed = abs(hash((la, year, sector, gas))) % 97
    return 10.0 + seed * 0.1


def write_fixture_csv(path):
    with open(path, "w", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=[
            "Local Authority", "Calendar Year", "LA GHG Sector", "LA GHG Sub-sector",
            "Greenhouse gas", "Territorial emissions (kt CO2e)", "Mid-year Population (thousands)",
            "Area (km2)",
        ])
        writer.writeheader()
        for la in lc.ALL_LAS + OTHER_LAS:
            for year in YEARS:
                pop = 100.0 + (lc.ALL_LAS + OTHER_LAS).index(la)
                for sector, subs in SECTORS_SUBS.items():
                    for sub in subs:
                        for gas in GASES:
                            writer.writerow({
                                "Local Authority": la,
                                "Calendar Year": year,
                                "LA GHG Sector": sector,
                                "LA GHG Sub-sector": sub,
                                "Greenhouse gas": gas,
                                "Territorial emissions (kt CO2e)": la_base_value(la, year, sector, gas),
                                "Mid-year Population (thousands)": pop,
                                "Area (km2)": 50.0,
                            })
        # DESNZ's rows for emissions it can't place have a blank population.
        for year in YEARS:
            writer.writerow({
                "Local Authority": "Unallocated consumption", "Calendar Year": year,
                "LA GHG Sector": "Domestic", "LA GHG Sub-sector": "Domestic Gas",
                "Greenhouse gas": "CH4", "Territorial emissions (kt CO2e)": UNALLOCATED_KT,
                "Mid-year Population (thousands)": "", "Area (km2)": "",
            })


def expected_region_total(la_list, weight, year):
    total = 0.0
    for la in la_list:
        w = weight[la] if weight else 1.0
        for sector, subs in SECTORS_SUBS.items():
            for gas in GASES:
                total += la_base_value(la, year, sector, gas) * len(subs) * w
    return total


def expected_region_total_gwp20(la_list, weight, year):
    total = 0.0
    for la in la_list:
        w = weight[la] if weight else 1.0
        for sector, subs in SECTORS_SUBS.items():
            for gas in GASES:
                total += la_base_value(la, year, sector, gas) * len(subs) * w * (GWP20[gas] / GWP100[gas])
    return total


class TestProcessPipelineFixture(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmpdir = TemporaryDirectory()
        fixture_csv = os.path.join(cls.tmpdir.name, "fixture.csv")
        write_fixture_csv(fixture_csv)
        fixture_ods = os.path.join(cls.tmpdir.name, "footprint.ods")
        write_footprint_ods(fixture_ods, FOOTPRINT_YEARS)

        env = dict(os.environ, PYTHONPATH=DATA_DIR)
        result = subprocess.run(
            [sys.executable, os.path.join(DATA_DIR, "process.py"), fixture_csv, fixture_ods],
            cwd=cls.tmpdir.name, env=env, capture_output=True, text=True,
        )
        cls.process_result = result
        with open(os.path.join(cls.tmpdir.name, "mid_hampshire_emissions.json")) as f:
            cls.out = json.load(f)

    @classmethod
    def tearDownClass(cls):
        cls.tmpdir.cleanup()

    def test_process_py_exits_cleanly(self):
        # Also covers process.py's own internal cross-check assert (regions/las mismatch would
        # abort with a non-zero exit code and a stack trace on stderr).
        self.assertEqual(self.process_result.returncode, 0, self.process_result.stderr)

    def test_unweighted_region_matches_hand_computed_total(self):
        for year in YEARS:
            expected = expected_region_total(lc.NORTH_HAMPSHIRE_LAS, None, year)
            actual = self.out["regions"]["north-hampshire"]["years"][str(year)]["total_kt_co2e"]
            self.assertAlmostEqual(actual, expected, places=2)

    def test_weighted_region_matches_hand_computed_total(self):
        for year in YEARS:
            expected = expected_region_total(lc.MID_HAMPSHIRE_LAS, lc.MID_HAMPSHIRE_RETAINED_FRACTION, year)
            actual = self.out["regions"]["mid-hampshire"]["years"][str(year)]["total_kt_co2e"]
            self.assertAlmostEqual(actual, expected, places=2)

    def test_gwp20_rescaling_matches_hand_computed_total(self):
        for year in YEARS:
            expected = expected_region_total_gwp20(lc.MID_HAMPSHIRE_LAS, lc.MID_HAMPSHIRE_RETAINED_FRACTION, year)
            actual = self.out["regions"]["mid-hampshire"]["years"][str(year)]["gwp20"]["total_kt_co2e"]
            self.assertAlmostEqual(actual, expected, places=2)

    def test_uk_average_covers_every_local_authority_and_unallocated_emissions(self):
        all_las = lc.ALL_LAS + OTHER_LAS
        pop = sum(100.0 + i for i in range(len(all_las)))
        for year in YEARS:
            uk = self.out["uk"]["years"][str(year)]
            total = expected_region_total(all_las, None, year) + UNALLOCATED_KT
            total_gwp20 = expected_region_total_gwp20(all_las, None, year) + UNALLOCATED_KT * 3
            self.assertAlmostEqual(uk["population_thousands"], pop, places=2)
            self.assertAlmostEqual(uk["total_kt_co2e"], total, places=2)
            self.assertAlmostEqual(uk["per_capita_t_co2e"], total / pop, places=3)
            self.assertAlmostEqual(uk["gwp20"]["per_capita_t_co2e"], total_gwp20 / pop, places=3)

    def test_fuels_regroup_every_subsector_across_sectors(self):
        # Which sectors' sub-sectors make up each fuel. Every sub-sector of a sector has the same
        # value in the fixture. An "'Other'" is fuel, except waste's.
        made_of = {
            "Electricity": ["Domestic", "Commercial"],
            "Gas": ["Domestic"],
            "Transport fuel": ["Transport"],
            "Livestock, waste & land": ["Agriculture", "Waste"],
            "Other fuels": ["Agriculture", "Industry"],
            "Large industrial sites": ["Industry"],
        }
        for year in YEARS:
            yd = self.out["regions"]["mid-hampshire"]["years"][str(year)]
            self.assertEqual(set(yd["fuels_kt_co2e"]), set(made_of))
            for fuel, sectors in made_of.items():
                expected = expected_gwp20 = 0.0
                for la in lc.MID_HAMPSHIRE_LAS:
                    for sector in sectors:
                        for gas in GASES:
                            v = la_base_value(la, year, sector, gas) * lc.MID_HAMPSHIRE_RETAINED_FRACTION[la]
                            expected += v
                            expected_gwp20 += v * GWP20[gas] / GWP100[gas]
                self.assertAlmostEqual(yd["fuels_kt_co2e"][fuel], expected, places=2, msg=fuel)
                self.assertAlmostEqual(yd["gwp20"]["fuels_kt_co2e"][fuel], expected_gwp20, places=2, msg=fuel)

    def test_a_new_kind_of_subsector_stops_the_pipeline(self):
        # Rather than quietly dropping out of the fuel totals.
        with TemporaryDirectory() as tmp:
            src = os.path.join(tmp, "fixture.csv")
            write_fixture_csv(src)
            with open(src) as f:
                text = f.read()
            with open(src, "w") as f:
                f.write(text.replace("Commercial Electricity", "Commercial Hydrogen"))
            ods = os.path.join(tmp, "footprint.ods")
            write_footprint_ods(ods, FOOTPRINT_YEARS)
            result = subprocess.run([sys.executable, os.path.join(DATA_DIR, "process.py"), src, ods], cwd=tmp,
                                    env=dict(os.environ, PYTHONPATH=DATA_DIR), capture_output=True, text=True)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("Commercial Hydrogen", result.stderr)

    def test_per_capita_matches_population_weighted_average(self):
        year = YEARS[0]
        expected_pop = sum(
            (100.0 + lc.ALL_LAS.index(la)) * lc.MID_HAMPSHIRE_RETAINED_FRACTION[la]
            for la in lc.MID_HAMPSHIRE_LAS
        )
        yd = self.out["regions"]["mid-hampshire"]["years"][str(year)]
        self.assertAlmostEqual(yd["population_thousands"], expected_pop, places=2)
        self.assertAlmostEqual(yd["per_capita_t_co2e"], yd["total_kt_co2e"] / expected_pop, places=3)

    def test_hampshire_solent_uses_whole_districts_unweighted(self):
        # Hampshire and the Solent must NOT apply the Mid-Hampshire fractional weighting — same
        # LAs, but whole-district (weight=None), so its total differs from a naive re-use of any
        # split unitary's weighting.
        year = YEARS[0]
        expected = expected_region_total(lc.HAMPSHIRE_SOLENT_LAS, None, year)
        actual = self.out["regions"]["hampshire-solent"]["years"][str(year)]["total_kt_co2e"]
        self.assertAlmostEqual(actual, expected, places=2)

    def test_uk_footprint_ratio_divides_by_every_local_authority_not_the_national_total(self):
        # The ratio is applied to local-authority figures, so its denominator is the sum of every
        # row in the CSV (local authorities no region here uses, and DESNZ's own unallocated rows),
        # not DEFRA's national territorial total (400 in the fixture), which counts more.
        fp = self.out["meta"]["uk_footprint"]
        self.assertEqual(fp["edition"], FOOTPRINT_TITLE)
        entry = fp["years"]["2020"]
        la_sum_mt = (expected_region_total(lc.ALL_LAS + OTHER_LAS, None, 2020) + UNALLOCATED_KT) / 1000
        # process.py rounds this to 3 decimals, so it can be out by a full 0.0005. places=3 fails on
        # exactly that, which the fixture's per-run random values occasionally hit.
        self.assertAlmostEqual(entry["la_territorial_mt_co2e"], la_sum_mt, delta=0.00051)
        self.assertAlmostEqual(entry["ratio"], 700.0 / la_sum_mt, delta=0.01 * 700.0 / la_sum_mt)
        self.assertEqual(entry["consumption_mt_co2e"], 700.0)
        self.assertEqual(entry["territorial_mt_co2e"], 400.0)

    def test_local_authorities_outside_hampshire_dont_leak_into_regions(self):
        hs = self.out["regions"]["hampshire-solent"]
        self.assertNotIn("Hartlepool", hs["las"])
        self.assertNotIn("Hartlepool", self.out["areas_km2"])

    def test_uk_footprint_keeps_only_overlapping_years_and_never_carries_forward(self):
        # 2019 is outside the DESNZ fixture's years; 2021 is a DESNZ year DEFRA hasn't covered.
        # The app relies on a missing year meaning "no estimate", so 2021 must be absent rather
        # than reusing 2020's ratio.
        self.assertEqual(sorted(self.out["meta"]["uk_footprint"]["years"]), ["2020"])


if __name__ == "__main__":
    unittest.main()
