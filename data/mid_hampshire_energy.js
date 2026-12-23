window.MHE_ENERGY_DATA = {
 "meta": {
  "source_renewable": "DESNZ Regional renewable statistics \u2014 renewable electricity by local authority",
  "source_renewable_url": "https://www.gov.uk/government/statistics/regional-renewable-statistics",
  "source_consumption": "DESNZ Total final energy consumption at regional and local authority level",
  "source_consumption_url": "https://www.gov.uk/government/collections/total-final-energy-consumption-at-sub-national-level",
  "source_dukes": "DESNZ DUKES table 6.5a \u2014 Share of renewable electricity generation (Great Britain)",
  "source_dukes_url": "https://www.gov.uk/government/statistics/renewable-sources-of-energy-chapter-6-digest-of-united-kingdom-energy-statistics-dukes",
  "units": "MWh",
  "generation_years": [
   2014,
   2015,
   2016,
   2017,
   2018,
   2019,
   2020,
   2021,
   2022,
   2023,
   2024,
   2025
  ],
  "consumption_years": [
   2005,
   2006,
   2007,
   2008,
   2009,
   2010,
   2011,
   2012,
   2013,
   2014,
   2015,
   2016,
   2017,
   2018,
   2019,
   2020,
   2021,
   2022,
   2023,
   2024
  ],
  "technology_groups": [
   "Solar",
   "Wind",
   "Hydro",
   "Bioenergy & waste",
   "Other"
  ],
  "fuel_categories": [
   "Coal",
   "Manufactured fuels",
   "Petroleum",
   "Gas",
   "Electricity",
   "Bioenergy and wastes"
  ],
  "sector_categories": [
   "Domestic",
   "Transport",
   "Industrial, Commercial and other"
  ],
  "dukes_electricity_mix": {
   "1996": {
    "greenPct": 1.62,
    "fossilPct": 98.38
   },
   "1997": {
    "greenPct": 1.981,
    "fossilPct": 98.019
   },
   "1998": {
    "greenPct": 2.384,
    "fossilPct": 97.616
   },
   "1999": {
    "greenPct": 2.612,
    "fossilPct": 97.388
   },
   "2000": {
    "greenPct": 2.629,
    "fossilPct": 97.371
   },
   "2001": {
    "greenPct": 2.482,
    "fossilPct": 97.518
   },
   "2002": {
    "greenPct": 2.873,
    "fossilPct": 97.127
   },
   "2003": {
    "greenPct": 2.662,
    "fossilPct": 97.338
   },
   "2004": {
    "greenPct": 3.591,
    "fossilPct": 96.409
   },
   "2005": {
    "greenPct": 4.251,
    "fossilPct": 95.749
   },
   "2006": {
    "greenPct": 4.557,
    "fossilPct": 95.443
   },
   "2007": {
    "greenPct": 4.962,
    "fossilPct": 95.038
   },
   "2008": {
    "greenPct": 5.611,
    "fossilPct": 94.389
   },
   "2009": {
    "greenPct": 6.691,
    "fossilPct": 93.309
   },
   "2010": {
    "greenPct": 6.852,
    "fossilPct": 93.148
   },
   "2011": {
    "greenPct": 9.569,
    "fossilPct": 90.431
   },
   "2012": {
    "greenPct": 11.336,
    "fossilPct": 88.664
   },
   "2013": {
    "greenPct": 14.852,
    "fossilPct": 85.148
   },
   "2014": {
    "greenPct": 19.089,
    "fossilPct": 80.911
   },
   "2015": {
    "greenPct": 24.637,
    "fossilPct": 75.363
   },
   "2016": {
    "greenPct": 24.65,
    "fossilPct": 75.35
   },
   "2017": {
    "greenPct": 29.436,
    "fossilPct": 70.564
   },
   "2018": {
    "greenPct": 33.228,
    "fossilPct": 66.772
   },
   "2019": {
    "greenPct": 36.871,
    "fossilPct": 63.129
   },
   "2020": {
    "greenPct": 43.343,
    "fossilPct": 56.657
   },
   "2021": {
    "greenPct": 40.089,
    "fossilPct": 59.911
   },
   "2022": {
    "greenPct": 41.975,
    "fossilPct": 58.025
   },
   "2023": {
    "greenPct": 46.948,
    "fossilPct": 53.052
   },
   "2024": {
    "greenPct": 50.755,
    "fossilPct": 49.245
   },
   "2025": {
    "greenPct": 52.382,
    "fossilPct": 47.618
   }
  },
  "note_dukes_electricity_mix": "\"greenPct\" is DUKES table 6.5a's \"Share of renewable generation\" for Great Britain as a whole, not a local figure \u2014 the national grid pools generation, so no dataset ties a specific area's electricity consumption back to specific generation sources. \"fossilPct\" is the remainder (100 minus greenPct), which is DUKES's usual simplification for a two-way green/fossil split, but strictly includes nuclear and net imports alongside fossil fuel, not fossil fuel alone.",
  "units_consumption": "ktoe (kilotonnes of oil equivalent), except electricity_consumption_mwh which is MWh",
  "note_boundary": "Same Mid-Hampshire / Hampshire and the Solent constituent local authorities and Mid-Hampshire population-based retained fractions as mid_hampshire_emissions.json \u2014 see that file's note_boundary for the full explanation.",
  "note_suppression": "DESNZ suppresses some generation cells (marked \"[X]\" in the source workbook) to avoid revealing individual plants' output, and leaves them out of its published local authority totals too. Every generation figure here that covers a suppressed cell is therefore a minimum. hidden_capacity_mw lists, by technology group and then DESNZ's own technology, the capacity in MW of the plants whose output is suppressed that year (capacity isn't suppressed), scaled for split districts like every other figure. Suppression was much heavier from 2019, and 2015 is the only year with none in these local authorities, so totals can't be compared between years where hidden_capacity_mw differs. Solar is never suppressed here. The consumption-by-fuel dataset has no equivalent suppression.",
  "note_ktoe_conversion": "Energy consumption is published in ktoe (kilotonnes of oil equivalent); electricity_consumption_mwh converts the Electricity fuel category to MWh using the standard DUKES/IEA factor of 1 toe = 11.63 MWh, for comparison against renewable generation (also in MWh). The consumption-by-fuel chart displays all fuels in ktoe, DESNZ's native unit.",
  "note_industrial_consumption": "DESNZ's energy consumption dataset counts every unit of fuel burned within a local authority's boundary, including fuel used by large industrial sites (e.g. oil refining) to make products that are then consumed elsewhere \u2014 it measures fuel burned on-site, not fuel used by local residents and businesses. DESNZ's emissions statistics attribute CO2 by point-source location under separate rules, and don't necessarily scale with this consumption total in the same way. So a local authority with a large single industrial site (New Forest's oil refining is the clearest example in this dataset) can show a consumption total that looks disproportionately high next to its emissions total, without either figure being wrong \u2014 they're measuring different things. The consumption chart's \"by sector\" view (Domestic / Transport / Industrial, Commercial and other) exists to make this visible: a high \"Industrial, Commercial and other\" share relative to Domestic and Transport is the signal that a large non-household energy user, rather than local demand, is driving the area's total.",
  "generated": "2026-12-23"
 },
 "regions": {
  "hampshire-solent": {
   "name": "Hampshire and the Solent",
   "generation": {
    "2014": {
     "total_mwh": 385639.06,
     "by_technology_mwh": {
      "Solar": 223204.41,
      "Wind": 3385.88,
      "Hydro": 37.9,
      "Bioenergy & waste": 159010.88,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 41.5
      }
     }
    },
    "2015": {
     "total_mwh": 663603.84,
     "by_technology_mwh": {
      "Solar": 336014.51,
      "Wind": 3013.39,
      "Hydro": 41.83,
      "Bioenergy & waste": 324534.09,
      "Other": 0.02
     }
    },
    "2016": {
     "total_mwh": 639373.28,
     "by_technology_mwh": {
      "Solar": 496036.61,
      "Wind": 174.34,
      "Hydro": 86.36,
      "Bioenergy & waste": 143075.98,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.01
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 43.8,
       "Plant Biomass": 2.39
      }
     }
    },
    "2017": {
     "total_mwh": 672482.02,
     "by_technology_mwh": {
      "Solar": 532016.55,
      "Wind": 194.86,
      "Hydro": 118.57,
      "Bioenergy & waste": 140152.06,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.01
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 43.8,
       "Plant Biomass": 2.39
      }
     }
    },
    "2018": {
     "total_mwh": 747954.46,
     "by_technology_mwh": {
      "Solar": 593471.23,
      "Wind": 1969.33,
      "Hydro": 125.6,
      "Bioenergy & waste": 152388.29,
      "Other": 0.02
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 43.8
      }
     }
    },
    "2019": {
     "total_mwh": 656305.73,
     "by_technology_mwh": {
      "Solar": 587182.28,
      "Wind": 65.21,
      "Hydro": 135.12,
      "Bioenergy & waste": 68923.1,
      "Other": 0.02
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 6.68,
       "Landfill Gas": 10.14,
       "Municipal Solid Waste": 42.0,
       "Plant Biomass": 2.79,
       "Anaerobic Digestion": 1.4
      }
     }
    },
    "2020": {
     "total_mwh": 683670.86,
     "by_technology_mwh": {
      "Solar": 615529.38,
      "Wind": 72.84,
      "Hydro": 147.13,
      "Bioenergy & waste": 67921.5,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 6.68,
       "Landfill Gas": 10.14,
       "Municipal Solid Waste": 42.0,
       "Plant Biomass": 2.79,
       "Anaerobic Digestion": 1.4
      }
     }
    },
    "2021": {
     "total_mwh": 620534.72,
     "by_technology_mwh": {
      "Solar": 550669.54,
      "Wind": 58.87,
      "Hydro": 118.79,
      "Bioenergy & waste": 69687.53,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 6.68,
       "Landfill Gas": 10.14,
       "Municipal Solid Waste": 42.0,
       "Plant Biomass": 2.79,
       "Anaerobic Digestion": 4.4
      }
     }
    },
    "2022": {
     "total_mwh": 681809.43,
     "by_technology_mwh": {
      "Solar": 615392.81,
      "Wind": 45.14,
      "Hydro": 85.24,
      "Bioenergy & waste": 66286.23,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 6.68,
       "Landfill Gas": 10.14,
       "Municipal Solid Waste": 40.0,
       "Plant Biomass": 2.79,
       "Anaerobic Digestion": 4.4
      }
     }
    },
    "2023": {
     "total_mwh": 741725.59,
     "by_technology_mwh": {
      "Solar": 668640.86,
      "Wind": 50.06,
      "Hydro": 97.55,
      "Bioenergy & waste": 72937.14,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 6.68,
       "Landfill Gas": 9.54,
       "Municipal Solid Waste": 40.0,
       "Plant Biomass": 2.79,
       "Anaerobic Digestion": 4.4
      }
     }
    },
    "2024": {
     "total_mwh": 753550.03,
     "by_technology_mwh": {
      "Solar": 685257.77,
      "Wind": 44.99,
      "Hydro": 83.27,
      "Bioenergy & waste": 68164.01,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 6.68,
       "Landfill Gas": 10.14,
       "Municipal Solid Waste": 40.0,
       "Plant Biomass": 2.79,
       "Anaerobic Digestion": 4.4
      }
     }
    },
    "2025": {
     "total_mwh": 904720.52,
     "by_technology_mwh": {
      "Solar": 836773.47,
      "Wind": 50.61,
      "Hydro": 143.88,
      "Bioenergy & waste": 67752.56,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 6.68,
       "Landfill Gas": 10.14,
       "Municipal Solid Waste": 40.0,
       "Plant Biomass": 2.79,
       "Anaerobic Digestion": 4.4
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 9255223.78,
     "fuels_ktoe": {
      "Coal": 28.7977,
      "Manufactured fuels": 216.5456,
      "Petroleum": 2884.2466,
      "Gas": 1473.953,
      "Electricity": 795.806,
      "Bioenergy and wastes": 32.843
     },
     "sector_ktoe": {
      "Domestic": 1441.5234,
      "Transport": 1390.6033,
      "Industrial, Commercial and other": 2600.0653
     },
     "all_fuels_ktoe": 5432.1919
    },
    "2006": {
     "electricity_consumption_mwh": 9052024.42,
     "fuels_ktoe": {
      "Coal": 26.2453,
      "Manufactured fuels": 204.8811,
      "Petroleum": 2753.7937,
      "Gas": 1377.012,
      "Electricity": 778.334,
      "Bioenergy and wastes": 41.8882
     },
     "sector_ktoe": {
      "Domestic": 1418.203,
      "Transport": 1411.6285,
      "Industrial, Commercial and other": 2352.3199
     },
     "all_fuels_ktoe": 5182.1514
    },
    "2007": {
     "electricity_consumption_mwh": 8762530.46,
     "fuels_ktoe": {
      "Coal": 26.0795,
      "Manufactured fuels": 214.0911,
      "Petroleum": 2720.2112,
      "Gas": 1344.987,
      "Electricity": 753.442,
      "Bioenergy and wastes": 40.084
     },
     "sector_ktoe": {
      "Domestic": 1380.3281,
      "Transport": 1422.8203,
      "Industrial, Commercial and other": 2295.7454
     },
     "all_fuels_ktoe": 5098.8938
    },
    "2008": {
     "electricity_consumption_mwh": 8833985.18,
     "fuels_ktoe": {
      "Coal": 29.4561,
      "Manufactured fuels": 226.7778,
      "Petroleum": 2465.3388,
      "Gas": 1272.599,
      "Electricity": 759.586,
      "Bioenergy and wastes": 54.0588
     },
     "sector_ktoe": {
      "Domestic": 1340.766,
      "Transport": 1398.7262,
      "Industrial, Commercial and other": 2068.3244
     },
     "all_fuels_ktoe": 4807.8166
    },
    "2009": {
     "electricity_consumption_mwh": 8626635.268,
     "fuels_ktoe": {
      "Coal": 31.6935,
      "Manufactured fuels": 205.2785,
      "Petroleum": 2599.2986,
      "Gas": 1163.5425,
      "Electricity": 741.7571,
      "Bioenergy and wastes": 58.1061
     },
     "sector_ktoe": {
      "Domestic": 1255.7443,
      "Transport": 1369.0981,
      "Industrial, Commercial and other": 2174.8359
     },
     "all_fuels_ktoe": 4799.6783
    },
    "2010": {
     "electricity_consumption_mwh": 8574891.22,
     "fuels_ktoe": {
      "Coal": 36.3893,
      "Manufactured fuels": 215.8305,
      "Petroleum": 2556.8335,
      "Gas": 1174.9549,
      "Electricity": 737.3079,
      "Bioenergy and wastes": 68.4846
     },
     "sector_ktoe": {
      "Domestic": 1263.6136,
      "Transport": 1357.0305,
      "Industrial, Commercial and other": 2169.1566
     },
     "all_fuels_ktoe": 4789.8008
    },
    "2011": {
     "electricity_consumption_mwh": 8389843.626,
     "fuels_ktoe": {
      "Coal": 35.3197,
      "Manufactured fuels": 317.3115,
      "Petroleum": 2344.8047,
      "Gas": 1104.2815,
      "Electricity": 721.3967,
      "Bioenergy and wastes": 65.6128
     },
     "sector_ktoe": {
      "Domestic": 1192.8667,
      "Transport": 1341.0036,
      "Industrial, Commercial and other": 2054.8565
     },
     "all_fuels_ktoe": 4588.7269
    },
    "2012": {
     "electricity_consumption_mwh": 8340590.338,
     "fuels_ktoe": {
      "Coal": 35.5248,
      "Manufactured fuels": 263.6725,
      "Petroleum": 2339.9199,
      "Gas": 1103.1744,
      "Electricity": 717.1617,
      "Bioenergy and wastes": 65.04
     },
     "sector_ktoe": {
      "Domestic": 1197.1082,
      "Transport": 1338.0644,
      "Industrial, Commercial and other": 1989.3206
     },
     "all_fuels_ktoe": 4524.4932
    },
    "2013": {
     "electricity_consumption_mwh": 8232940.728,
     "fuels_ktoe": {
      "Coal": 39.96,
      "Manufactured fuels": 233.6753,
      "Petroleum": 2431.8016,
      "Gas": 1069.9061,
      "Electricity": 707.9055,
      "Bioenergy and wastes": 71.1049
     },
     "sector_ktoe": {
      "Domestic": 1176.5241,
      "Transport": 1332.2394,
      "Industrial, Commercial and other": 2045.5899
     },
     "all_fuels_ktoe": 4554.3534
    },
    "2014": {
     "electricity_consumption_mwh": 8300756.745,
     "fuels_ktoe": {
      "Coal": 35.9748,
      "Manufactured fuels": 225.0332,
      "Petroleum": 2396.9115,
      "Gas": 1071.2992,
      "Electricity": 713.7366,
      "Bioenergy and wastes": 77.7637
     },
     "sector_ktoe": {
      "Domestic": 1169.5567,
      "Transport": 1358.5854,
      "Industrial, Commercial and other": 1992.5769
     },
     "all_fuels_ktoe": 4520.7191
    },
    "2015": {
     "electricity_consumption_mwh": 8183262.97,
     "fuels_ktoe": {
      "Coal": 28.8226,
      "Manufactured fuels": 216.4989,
      "Petroleum": 2450.6657,
      "Gas": 1064.9601,
      "Electricity": 703.634,
      "Bioenergy and wastes": 72.9595
     },
     "sector_ktoe": {
      "Domestic": 1161.7806,
      "Transport": 1384.1063,
      "Industrial, Commercial and other": 1991.6539
     },
     "all_fuels_ktoe": 4537.5407
    },
    "2016": {
     "electricity_consumption_mwh": 7930891.357,
     "fuels_ktoe": {
      "Coal": 28.4108,
      "Manufactured fuels": 211.0169,
      "Petroleum": 2430.7459,
      "Gas": 1057.8199,
      "Electricity": 681.9339,
      "Bioenergy and wastes": 80.0749
     },
     "sector_ktoe": {
      "Domestic": 1160.1308,
      "Transport": 1403.2865,
      "Industrial, Commercial and other": 1926.585
     },
     "all_fuels_ktoe": 4490.0023
    },
    "2017": {
     "electricity_consumption_mwh": 7966638.489,
     "fuels_ktoe": {
      "Coal": 25.1412,
      "Manufactured fuels": 210.1262,
      "Petroleum": 2418.7676,
      "Gas": 1059.8221,
      "Electricity": 685.0076,
      "Bioenergy and wastes": 82.684
     },
     "sector_ktoe": {
      "Domestic": 1171.5145,
      "Transport": 1408.3034,
      "Industrial, Commercial and other": 1901.7308
     },
     "all_fuels_ktoe": 4481.5487
    },
    "2018": {
     "electricity_consumption_mwh": 7968113.373,
     "fuels_ktoe": {
      "Coal": 23.6048,
      "Manufactured fuels": 170.5181,
      "Petroleum": 2414.2117,
      "Gas": 1095.135,
      "Electricity": 685.1344,
      "Bioenergy and wastes": 103.8495
     },
     "sector_ktoe": {
      "Domestic": 1172.6578,
      "Transport": 1383.4044,
      "Industrial, Commercial and other": 1936.3912
     },
     "all_fuels_ktoe": 4492.4534
    },
    "2019": {
     "electricity_consumption_mwh": 7829549.988,
     "fuels_ktoe": {
      "Coal": 19.5951,
      "Manufactured fuels": 225.8273,
      "Petroleum": 2345.3727,
      "Gas": 1086.2434,
      "Electricity": 673.2201,
      "Bioenergy and wastes": 119.5998
     },
     "sector_ktoe": {
      "Domestic": 1181.4794,
      "Transport": 1376.1815,
      "Industrial, Commercial and other": 1912.1976
     },
     "all_fuels_ktoe": 4469.8585
    },
    "2020": {
     "electricity_consumption_mwh": 7448746.857,
     "fuels_ktoe": {
      "Coal": 18.142,
      "Manufactured fuels": 190.4108,
      "Petroleum": 1924.7956,
      "Gas": 1122.9407,
      "Electricity": 640.4769,
      "Bioenergy and wastes": 119.019
     },
     "sector_ktoe": {
      "Domestic": 1215.212,
      "Transport": 1078.6943,
      "Industrial, Commercial and other": 1721.8788
     },
     "all_fuels_ktoe": 4015.7851
    },
    "2021": {
     "electricity_consumption_mwh": 7408406.509,
     "fuels_ktoe": {
      "Coal": 17.7355,
      "Manufactured fuels": 188.0583,
      "Petroleum": 2115.6197,
      "Gas": 1078.0027,
      "Electricity": 637.0083,
      "Bioenergy and wastes": 118.4327
     },
     "sector_ktoe": {
      "Domestic": 1159.5683,
      "Transport": 1175.4415,
      "Industrial, Commercial and other": 1819.8475
     },
     "all_fuels_ktoe": 4154.8573
    },
    "2022": {
     "electricity_consumption_mwh": 7106704.803,
     "fuels_ktoe": {
      "Coal": 15.9442,
      "Manufactured fuels": 200.3505,
      "Petroleum": 2231.5559,
      "Gas": 956.2989,
      "Electricity": 611.0666,
      "Bioenergy and wastes": 135.1351
     },
     "sector_ktoe": {
      "Domestic": 1035.2096,
      "Transport": 1244.5771,
      "Industrial, Commercial and other": 1870.5646
     },
     "all_fuels_ktoe": 4150.3512
    },
    "2023": {
     "electricity_consumption_mwh": 7096526.398,
     "fuels_ktoe": {
      "Coal": 11.3781,
      "Manufactured fuels": 194.3292,
      "Petroleum": 2187.1653,
      "Gas": 942.2636,
      "Electricity": 610.1914,
      "Bioenergy and wastes": 147.5097
     },
     "sector_ktoe": {
      "Domestic": 1052.0264,
      "Transport": 1238.2738,
      "Industrial, Commercial and other": 1802.537
     },
     "all_fuels_ktoe": 4092.8373
    },
    "2024": {
     "electricity_consumption_mwh": 7088445.74,
     "fuels_ktoe": {
      "Coal": 5.2528,
      "Manufactured fuels": 177.3518,
      "Petroleum": 2218.9442,
      "Gas": 931.3591,
      "Electricity": 609.4966,
      "Bioenergy and wastes": 145.9048
     },
     "sector_ktoe": {
      "Domestic": 1056.4199,
      "Transport": 1222.7439,
      "Industrial, Commercial and other": 1809.1455
     },
     "all_fuels_ktoe": 4088.3093
    }
   }
  },
  "north-hampshire": {
   "name": "North Hampshire",
   "generation": {
    "2014": {
     "total_mwh": 43770.69,
     "by_technology_mwh": {
      "Solar": 17059.54,
      "Wind": 2092.59,
      "Hydro": 0.0,
      "Bioenergy & waste": 24618.57,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 8.0
      }
     }
    },
    "2015": {
     "total_mwh": 91079.46,
     "by_technology_mwh": {
      "Solar": 28874.57,
      "Wind": 2789.86,
      "Hydro": 0.0,
      "Bioenergy & waste": 59415.03,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 73409.47,
     "by_technology_mwh": {
      "Solar": 44681.41,
      "Wind": 9.95,
      "Hydro": 0.0,
      "Bioenergy & waste": 28718.11,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.0
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 8.1,
       "Plant Biomass": 0.75
      }
     }
    },
    "2017": {
     "total_mwh": 83094.77,
     "by_technology_mwh": {
      "Solar": 48209.62,
      "Wind": 11.12,
      "Hydro": 0.0,
      "Bioenergy & waste": 34874.04,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.0
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 8.1,
       "Plant Biomass": 0.75
      }
     }
    },
    "2018": {
     "total_mwh": 91044.89,
     "by_technology_mwh": {
      "Solar": 52659.11,
      "Wind": 1786.14,
      "Hydro": 0.0,
      "Bioenergy & waste": 36599.64,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 8.1
      }
     }
    },
    "2019": {
     "total_mwh": 72939.77,
     "by_technology_mwh": {
      "Solar": 52073.69,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 20866.07,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.01
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 1.4,
       "Municipal Solid Waste": 8.1,
       "Plant Biomass": 0.8
      }
     }
    },
    "2020": {
     "total_mwh": 76696.66,
     "by_technology_mwh": {
      "Solar": 55745.24,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 20951.42,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.01
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 1.4,
       "Municipal Solid Waste": 8.0,
       "Plant Biomass": 0.8
      }
     }
    },
    "2021": {
     "total_mwh": 73601.04,
     "by_technology_mwh": {
      "Solar": 49097.62,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 24503.43,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.01
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 1.4,
       "Municipal Solid Waste": 8.0,
       "Plant Biomass": 0.8
      }
     }
    },
    "2022": {
     "total_mwh": 86957.62,
     "by_technology_mwh": {
      "Solar": 59616.05,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 27341.57,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.01
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 1.4,
       "Municipal Solid Waste": 8.0,
       "Plant Biomass": 0.8
      }
     }
    },
    "2023": {
     "total_mwh": 141437.83,
     "by_technology_mwh": {
      "Solar": 106619.52,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 34818.32,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.01
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 0.8,
       "Municipal Solid Waste": 8.0,
       "Plant Biomass": 0.8
      }
     }
    },
    "2024": {
     "total_mwh": 145022.28,
     "by_technology_mwh": {
      "Solar": 111551.87,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 33470.41,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.01
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 1.4,
       "Municipal Solid Waste": 8.0,
       "Plant Biomass": 0.8
      }
     }
    },
    "2025": {
     "total_mwh": 169896.9,
     "by_technology_mwh": {
      "Solar": 135874.91,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 34021.99,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.01
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 1.4,
       "Municipal Solid Waste": 8.0,
       "Plant Biomass": 0.8
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 1758269.92,
     "fuels_ktoe": {
      "Coal": 5.8469,
      "Manufactured fuels": 1.9674,
      "Petroleum": 364.8087,
      "Gas": 297.86,
      "Electricity": 151.184,
      "Bioenergy and wastes": 7.2585
     },
     "sector_ktoe": {
      "Domestic": 274.072,
      "Transport": 310.515,
      "Industrial, Commercial and other": 244.3386
     },
     "all_fuels_ktoe": 828.9255
    },
    "2006": {
     "electricity_consumption_mwh": 1772865.57,
     "fuels_ktoe": {
      "Coal": 5.2077,
      "Manufactured fuels": 1.895,
      "Petroleum": 371.2234,
      "Gas": 282.04,
      "Electricity": 152.439,
      "Bioenergy and wastes": 9.0609
     },
     "sector_ktoe": {
      "Domestic": 275.1665,
      "Transport": 318.8484,
      "Industrial, Commercial and other": 227.8521
     },
     "all_fuels_ktoe": 821.867
    },
    "2007": {
     "electricity_consumption_mwh": 1730171.84,
     "fuels_ktoe": {
      "Coal": 5.4779,
      "Manufactured fuels": 1.7528,
      "Petroleum": 370.6048,
      "Gas": 279.407,
      "Electricity": 148.768,
      "Bioenergy and wastes": 8.6148
     },
     "sector_ktoe": {
      "Domestic": 271.2528,
      "Transport": 320.5914,
      "Industrial, Commercial and other": 222.7812
     },
     "all_fuels_ktoe": 814.6254
    },
    "2008": {
     "electricity_consumption_mwh": 1739813.11,
     "fuels_ktoe": {
      "Coal": 5.8021,
      "Manufactured fuels": 2.0361,
      "Petroleum": 361.3644,
      "Gas": 267.219,
      "Electricity": 149.597,
      "Bioenergy and wastes": 11.8744
     },
     "sector_ktoe": {
      "Domestic": 263.8372,
      "Transport": 319.6219,
      "Industrial, Commercial and other": 214.434
     },
     "all_fuels_ktoe": 797.8931
    },
    "2009": {
     "electricity_consumption_mwh": 1722563.75,
     "fuels_ktoe": {
      "Coal": 5.9303,
      "Manufactured fuels": 1.3578,
      "Petroleum": 346.7119,
      "Gas": 242.8063,
      "Electricity": 148.1138,
      "Bioenergy and wastes": 12.6906
     },
     "sector_ktoe": {
      "Domestic": 247.2416,
      "Transport": 309.5441,
      "Industrial, Commercial and other": 200.8261
     },
     "all_fuels_ktoe": 757.6118
    },
    "2010": {
     "electricity_consumption_mwh": 1695164.624,
     "fuels_ktoe": {
      "Coal": 7.0379,
      "Manufactured fuels": 1.635,
      "Petroleum": 348.0221,
      "Gas": 243.2686,
      "Electricity": 145.7579,
      "Bioenergy and wastes": 14.7962
     },
     "sector_ktoe": {
      "Domestic": 248.357,
      "Transport": 306.8955,
      "Industrial, Commercial and other": 205.2652
     },
     "all_fuels_ktoe": 760.5177
    },
    "2011": {
     "electricity_consumption_mwh": 1681205.849,
     "fuels_ktoe": {
      "Coal": 6.9421,
      "Manufactured fuels": 1.4114,
      "Petroleum": 336.1725,
      "Gas": 227.6542,
      "Electricity": 144.5577,
      "Bioenergy and wastes": 14.1298
     },
     "sector_ktoe": {
      "Domestic": 237.4648,
      "Transport": 301.3136,
      "Industrial, Commercial and other": 192.0892
     },
     "all_fuels_ktoe": 730.8676
    },
    "2012": {
     "electricity_consumption_mwh": 1623519.146,
     "fuels_ktoe": {
      "Coal": 6.5025,
      "Manufactured fuels": 1.5654,
      "Petroleum": 333.7235,
      "Gas": 228.1856,
      "Electricity": 139.5975,
      "Bioenergy and wastes": 13.6452
     },
     "sector_ktoe": {
      "Domestic": 237.9663,
      "Transport": 297.5213,
      "Industrial, Commercial and other": 187.7321
     },
     "all_fuels_ktoe": 723.2197
    },
    "2013": {
     "electricity_consumption_mwh": 1586488.258,
     "fuels_ktoe": {
      "Coal": 7.1415,
      "Manufactured fuels": 1.9227,
      "Petroleum": 331.5886,
      "Gas": 223.0792,
      "Electricity": 136.4134,
      "Bioenergy and wastes": 14.9948
     },
     "sector_ktoe": {
      "Domestic": 235.2539,
      "Transport": 296.578,
      "Industrial, Commercial and other": 183.3084
     },
     "all_fuels_ktoe": 715.1402
    },
    "2014": {
     "electricity_consumption_mwh": 1613230.845,
     "fuels_ktoe": {
      "Coal": 6.6637,
      "Manufactured fuels": 1.6109,
      "Petroleum": 336.1915,
      "Gas": 225.6629,
      "Electricity": 138.7129,
      "Bioenergy and wastes": 16.8262
     },
     "sector_ktoe": {
      "Domestic": 233.5775,
      "Transport": 303.1874,
      "Industrial, Commercial and other": 188.9033
     },
     "all_fuels_ktoe": 725.6681
    },
    "2015": {
     "electricity_consumption_mwh": 1629755.829,
     "fuels_ktoe": {
      "Coal": 5.2668,
      "Manufactured fuels": 1.4369,
      "Petroleum": 345.7509,
      "Gas": 223.2104,
      "Electricity": 140.1338,
      "Bioenergy and wastes": 15.7109
     },
     "sector_ktoe": {
      "Domestic": 232.3008,
      "Transport": 309.01,
      "Industrial, Commercial and other": 190.1989
     },
     "all_fuels_ktoe": 731.5097
    },
    "2016": {
     "electricity_consumption_mwh": 1596217.499,
     "fuels_ktoe": {
      "Coal": 5.291,
      "Manufactured fuels": 1.4103,
      "Petroleum": 349.1437,
      "Gas": 219.3191,
      "Electricity": 137.25,
      "Bioenergy and wastes": 17.7317
     },
     "sector_ktoe": {
      "Domestic": 232.4167,
      "Transport": 313.728,
      "Industrial, Commercial and other": 184.0013
     },
     "all_fuels_ktoe": 730.1459
    },
    "2017": {
     "electricity_consumption_mwh": 1598589.203,
     "fuels_ktoe": {
      "Coal": 5.0113,
      "Manufactured fuels": 1.5557,
      "Petroleum": 349.9371,
      "Gas": 211.4509,
      "Electricity": 137.4539,
      "Bioenergy and wastes": 18.1862
     },
     "sector_ktoe": {
      "Domestic": 232.8093,
      "Transport": 313.9944,
      "Industrial, Commercial and other": 176.7915
     },
     "all_fuels_ktoe": 723.5952
    },
    "2018": {
     "electricity_consumption_mwh": 1605997.65,
     "fuels_ktoe": {
      "Coal": 4.736,
      "Manufactured fuels": 1.5726,
      "Petroleum": 345.4104,
      "Gas": 224.3067,
      "Electricity": 138.0909,
      "Bioenergy and wastes": 22.5262
     },
     "sector_ktoe": {
      "Domestic": 234.7616,
      "Transport": 310.7489,
      "Industrial, Commercial and other": 191.1325
     },
     "all_fuels_ktoe": 736.643
    },
    "2019": {
     "electricity_consumption_mwh": 1602154.572,
     "fuels_ktoe": {
      "Coal": 3.0431,
      "Manufactured fuels": 1.5182,
      "Petroleum": 343.6858,
      "Gas": 225.7181,
      "Electricity": 137.7605,
      "Bioenergy and wastes": 25.679
     },
     "sector_ktoe": {
      "Domestic": 237.9704,
      "Transport": 311.3421,
      "Industrial, Commercial and other": 188.0923
     },
     "all_fuels_ktoe": 737.4047
    },
    "2020": {
     "electricity_consumption_mwh": 1571371.124,
     "fuels_ktoe": {
      "Coal": 2.9001,
      "Manufactured fuels": 1.3921,
      "Petroleum": 274.5147,
      "Gas": 228.9745,
      "Electricity": 135.1136,
      "Bioenergy and wastes": 24.654
     },
     "sector_ktoe": {
      "Domestic": 244.0714,
      "Transport": 240.5523,
      "Industrial, Commercial and other": 182.9252
     },
     "all_fuels_ktoe": 667.549
    },
    "2021": {
     "electricity_consumption_mwh": 1564823.761,
     "fuels_ktoe": {
      "Coal": 2.9195,
      "Manufactured fuels": 1.3439,
      "Petroleum": 301.4595,
      "Gas": 220.3215,
      "Electricity": 134.5506,
      "Bioenergy and wastes": 23.5365
     },
     "sector_ktoe": {
      "Domestic": 235.272,
      "Transport": 266.2364,
      "Industrial, Commercial and other": 182.623
     },
     "all_fuels_ktoe": 684.1314
    },
    "2022": {
     "electricity_consumption_mwh": 1492604.736,
     "fuels_ktoe": {
      "Coal": 2.6996,
      "Manufactured fuels": 1.5914,
      "Petroleum": 301.1757,
      "Gas": 188.3868,
      "Electricity": 128.3409,
      "Bioenergy and wastes": 27.2704
     },
     "sector_ktoe": {
      "Domestic": 210.011,
      "Transport": 281.0594,
      "Industrial, Commercial and other": 158.3944
     },
     "all_fuels_ktoe": 649.4648
    },
    "2023": {
     "electricity_consumption_mwh": 1477601.685,
     "fuels_ktoe": {
      "Coal": 1.7255,
      "Manufactured fuels": 1.5413,
      "Petroleum": 301.9631,
      "Gas": 181.8916,
      "Electricity": 127.0509,
      "Bioenergy and wastes": 29.8636
     },
     "sector_ktoe": {
      "Domestic": 212.9235,
      "Transport": 279.8133,
      "Industrial, Commercial and other": 151.2991
     },
     "all_fuels_ktoe": 644.0359
    },
    "2024": {
     "electricity_consumption_mwh": 1504053.589,
     "fuels_ktoe": {
      "Coal": 0.6746,
      "Manufactured fuels": 1.5678,
      "Petroleum": 304.5311,
      "Gas": 182.4293,
      "Electricity": 129.3253,
      "Bioenergy and wastes": 29.1689
     },
     "sector_ktoe": {
      "Domestic": 216.4689,
      "Transport": 277.3117,
      "Industrial, Commercial and other": 153.9166
     },
     "all_fuels_ktoe": 647.6971
    }
   }
  },
  "mid-hampshire": {
   "name": "Mid-Hampshire",
   "generation": {
    "2014": {
     "total_mwh": 160303.944,
     "by_technology_mwh": {
      "Solar": 101229.122,
      "Wind": 1127.943,
      "Hydro": 36.122,
      "Bioenergy & waste": 57910.766,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 17.5
      }
     }
    },
    "2015": {
     "total_mwh": 301305.317,
     "by_technology_mwh": {
      "Solar": 173505.687,
      "Wind": 174.411,
      "Hydro": 40.009,
      "Bioenergy & waste": 127585.192,
      "Other": 0.018
     }
    },
    "2016": {
     "total_mwh": 328715.693,
     "by_technology_mwh": {
      "Solar": 279973.805,
      "Wind": 138.595,
      "Hydro": 83.528,
      "Bioenergy & waste": 48519.765,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 17.9,
       "Plant Biomass": 1.5
      }
     }
    },
    "2017": {
     "total_mwh": 351333.799,
     "by_technology_mwh": {
      "Solar": 308434.219,
      "Wind": 154.905,
      "Hydro": 114.845,
      "Bioenergy & waste": 42629.83,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 17.9,
       "Plant Biomass": 1.5
      }
     }
    },
    "2018": {
     "total_mwh": 388888.181,
     "by_technology_mwh": {
      "Solar": 339046.124,
      "Wind": 145.467,
      "Hydro": 121.794,
      "Bioenergy & waste": 49574.796,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 17.9
      }
     }
    },
    "2019": {
     "total_mwh": 367544.004,
     "by_technology_mwh": {
      "Solar": 332561.283,
      "Wind": 42.474,
      "Hydro": 132.046,
      "Bioenergy & waste": 34808.19,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.057
      },
      "Bioenergy & waste": {
       "Plant Biomass": 1.842,
       "Municipal Solid Waste": 17.9,
       "Anaerobic Digestion": 0.009,
       "Sewage Gas": 0.293,
       "Landfill Gas": 0.87
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    },
    "2020": {
     "total_mwh": 377715.787,
     "by_technology_mwh": {
      "Solar": 342712.237,
      "Wind": 47.447,
      "Hydro": 143.783,
      "Bioenergy & waste": 34812.32,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.057
      },
      "Bioenergy & waste": {
       "Plant Biomass": 1.842,
       "Municipal Solid Waste": 18.0,
       "Anaerobic Digestion": 0.009,
       "Sewage Gas": 0.293,
       "Landfill Gas": 0.87
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    },
    "2021": {
     "total_mwh": 344028.033,
     "by_technology_mwh": {
      "Solar": 310805.33,
      "Wind": 38.345,
      "Hydro": 116.088,
      "Bioenergy & waste": 33068.27,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.057
      },
      "Bioenergy & waste": {
       "Plant Biomass": 1.842,
       "Municipal Solid Waste": 18.0,
       "Anaerobic Digestion": 0.009,
       "Sewage Gas": 0.293,
       "Landfill Gas": 0.87
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    },
    "2022": {
     "total_mwh": 366758.917,
     "by_technology_mwh": {
      "Solar": 337803.014,
      "Wind": 29.402,
      "Hydro": 83.301,
      "Bioenergy & waste": 28843.19,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.057
      },
      "Bioenergy & waste": {
       "Plant Biomass": 1.842,
       "Municipal Solid Waste": 16.0,
       "Anaerobic Digestion": 0.009,
       "Sewage Gas": 0.293,
       "Landfill Gas": 0.87
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    },
    "2023": {
     "total_mwh": 378812.719,
     "by_technology_mwh": {
      "Solar": 349905.74,
      "Wind": 32.608,
      "Hydro": 95.331,
      "Bioenergy & waste": 28779.05,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.057
      },
      "Bioenergy & waste": {
       "Plant Biomass": 1.842,
       "Municipal Solid Waste": 16.0,
       "Anaerobic Digestion": 0.009,
       "Sewage Gas": 0.293,
       "Landfill Gas": 0.87
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    },
    "2024": {
     "total_mwh": 390605.217,
     "by_technology_mwh": {
      "Solar": 364950.195,
      "Wind": 29.305,
      "Hydro": 81.376,
      "Bioenergy & waste": 25544.35,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.057
      },
      "Bioenergy & waste": {
       "Plant Biomass": 1.842,
       "Municipal Solid Waste": 16.0,
       "Anaerobic Digestion": 0.009,
       "Sewage Gas": 0.293,
       "Landfill Gas": 0.87
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    },
    "2025": {
     "total_mwh": 460887.354,
     "by_technology_mwh": {
      "Solar": 435491.354,
      "Wind": 32.963,
      "Hydro": 140.607,
      "Bioenergy & waste": 25222.43,
      "Other": 0.009
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.057
      },
      "Bioenergy & waste": {
       "Plant Biomass": 1.842,
       "Municipal Solid Waste": 16.0,
       "Anaerobic Digestion": 0.009,
       "Sewage Gas": 0.293,
       "Landfill Gas": 0.87
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 2432403.037,
     "fuels_ktoe": {
      "Coal": 8.5921,
      "Manufactured fuels": 208.7253,
      "Petroleum": 1854.8031,
      "Gas": 386.1591,
      "Electricity": 209.149,
      "Bioenergy and wastes": 10.048
     },
     "sector_ktoe": {
      "Domestic": 407.8615,
      "Transport": 532.6222,
      "Industrial, Commercial and other": 1736.9928
     },
     "all_fuels_ktoe": 2677.4766
    },
    "2006": {
     "electricity_consumption_mwh": 2359530.385,
     "fuels_ktoe": {
      "Coal": 8.0073,
      "Manufactured fuels": 197.1551,
      "Petroleum": 1712.3886,
      "Gas": 348.5479,
      "Electricity": 202.8831,
      "Bioenergy and wastes": 12.9003
     },
     "sector_ktoe": {
      "Domestic": 404.0204,
      "Transport": 541.5896,
      "Industrial, Commercial and other": 1536.2713
     },
     "all_fuels_ktoe": 2481.8814
    },
    "2007": {
     "electricity_consumption_mwh": 2329981.289,
     "fuels_ktoe": {
      "Coal": 7.9061,
      "Manufactured fuels": 206.8779,
      "Petroleum": 1685.4339,
      "Gas": 337.9824,
      "Electricity": 200.3423,
      "Bioenergy and wastes": 13.5138
     },
     "sector_ktoe": {
      "Domestic": 391.887,
      "Transport": 548.0709,
      "Industrial, Commercial and other": 1512.0978
     },
     "all_fuels_ktoe": 2452.0557
    },
    "2008": {
     "electricity_consumption_mwh": 2335409.569,
     "fuels_ktoe": {
      "Coal": 8.6924,
      "Manufactured fuels": 218.4787,
      "Petroleum": 1483.8043,
      "Gas": 318.0456,
      "Electricity": 200.8091,
      "Bioenergy and wastes": 19.304
     },
     "sector_ktoe": {
      "Domestic": 382.6035,
      "Transport": 542.6233,
      "Industrial, Commercial and other": 1323.9054
     },
     "all_fuels_ktoe": 2249.1323
    },
    "2009": {
     "electricity_consumption_mwh": 2322183.308,
     "fuels_ktoe": {
      "Coal": 9.4589,
      "Manufactured fuels": 199.6824,
      "Petroleum": 1646.7432,
      "Gas": 291.8084,
      "Electricity": 199.6718,
      "Bioenergy and wastes": 21.3151
     },
     "sector_ktoe": {
      "Domestic": 360.8154,
      "Transport": 528.5821,
      "Industrial, Commercial and other": 1479.2815
     },
     "all_fuels_ktoe": 2368.679
    },
    "2010": {
     "electricity_consumption_mwh": 2323008.508,
     "fuels_ktoe": {
      "Coal": 10.1657,
      "Manufactured fuels": 209.021,
      "Petroleum": 1602.1406,
      "Gas": 290.9088,
      "Electricity": 199.7428,
      "Bioenergy and wastes": 24.9377
     },
     "sector_ktoe": {
      "Domestic": 367.1165,
      "Transport": 524.0683,
      "Industrial, Commercial and other": 1445.7316
     },
     "all_fuels_ktoe": 2336.9165
    },
    "2011": {
     "electricity_consumption_mwh": 2298234.382,
     "fuels_ktoe": {
      "Coal": 10.1576,
      "Manufactured fuels": 311.5058,
      "Petroleum": 1410.7572,
      "Gas": 276.2058,
      "Electricity": 197.6126,
      "Bioenergy and wastes": 23.958
     },
     "sector_ktoe": {
      "Domestic": 345.2579,
      "Transport": 518.7148,
      "Industrial, Commercial and other": 1366.2242
     },
     "all_fuels_ktoe": 2230.1969
    },
    "2012": {
     "electricity_consumption_mwh": 2292204.377,
     "fuels_ktoe": {
      "Coal": 9.9159,
      "Manufactured fuels": 257.1861,
      "Petroleum": 1410.885,
      "Gas": 278.8009,
      "Electricity": 197.0941,
      "Bioenergy and wastes": 23.4267
     },
     "sector_ktoe": {
      "Domestic": 346.9944,
      "Transport": 513.8621,
      "Industrial, Commercial and other": 1316.4521
     },
     "all_fuels_ktoe": 2177.3086
    },
    "2013": {
     "electricity_consumption_mwh": 2281831.672,
     "fuels_ktoe": {
      "Coal": 10.3799,
      "Manufactured fuels": 225.5713,
      "Petroleum": 1513.7971,
      "Gas": 277.801,
      "Electricity": 196.2022,
      "Bioenergy and wastes": 25.9177
     },
     "sector_ktoe": {
      "Domestic": 343.8601,
      "Transport": 515.3717,
      "Industrial, Commercial and other": 1390.4374
     },
     "all_fuels_ktoe": 2249.6692
    },
    "2014": {
     "electricity_consumption_mwh": 2300067.193,
     "fuels_ktoe": {
      "Coal": 8.8769,
      "Manufactured fuels": 218.4765,
      "Petroleum": 1464.8906,
      "Gas": 276.4045,
      "Electricity": 197.7702,
      "Bioenergy and wastes": 28.2554
     },
     "sector_ktoe": {
      "Domestic": 340.5184,
      "Transport": 530.7059,
      "Industrial, Commercial and other": 1323.4497
     },
     "all_fuels_ktoe": 2194.674
    },
    "2015": {
     "electricity_consumption_mwh": 2249454.796,
     "fuels_ktoe": {
      "Coal": 7.1251,
      "Manufactured fuels": 210.833,
      "Petroleum": 1496.0321,
      "Gas": 272.0139,
      "Electricity": 193.4183,
      "Bioenergy and wastes": 26.2304
     },
     "sector_ktoe": {
      "Domestic": 338.9221,
      "Transport": 542.7366,
      "Industrial, Commercial and other": 1323.9942
     },
     "all_fuels_ktoe": 2205.6529
    },
    "2016": {
     "electricity_consumption_mwh": 2172713.458,
     "fuels_ktoe": {
      "Coal": 6.9331,
      "Manufactured fuels": 205.4746,
      "Petroleum": 1475.4424,
      "Gas": 271.4419,
      "Electricity": 186.8197,
      "Bioenergy and wastes": 28.3604
     },
     "sector_ktoe": {
      "Domestic": 340.1145,
      "Transport": 552.5699,
      "Industrial, Commercial and other": 1281.7878
     },
     "all_fuels_ktoe": 2174.4722
    },
    "2017": {
     "electricity_consumption_mwh": 2206822.157,
     "fuels_ktoe": {
      "Coal": 6.0001,
      "Manufactured fuels": 203.9866,
      "Petroleum": 1471.7087,
      "Gas": 271.164,
      "Electricity": 189.7526,
      "Bioenergy and wastes": 29.0024
     },
     "sector_ktoe": {
      "Domestic": 342.3897,
      "Transport": 556.5683,
      "Industrial, Commercial and other": 1272.6565
     },
     "all_fuels_ktoe": 2171.6144
    },
    "2018": {
     "electricity_consumption_mwh": 2199292.099,
     "fuels_ktoe": {
      "Coal": 5.9543,
      "Manufactured fuels": 164.4084,
      "Petroleum": 1486.5188,
      "Gas": 286.1019,
      "Electricity": 189.1051,
      "Bioenergy and wastes": 36.2787
     },
     "sector_ktoe": {
      "Domestic": 344.3504,
      "Transport": 551.4931,
      "Industrial, Commercial and other": 1272.5237
     },
     "all_fuels_ktoe": 2168.3672
    },
    "2019": {
     "electricity_consumption_mwh": 2166697.428,
     "fuels_ktoe": {
      "Coal": 5.5056,
      "Manufactured fuels": 219.9369,
      "Petroleum": 1433.4087,
      "Gas": 278.9125,
      "Electricity": 186.3024,
      "Bioenergy and wastes": 42.8574
     },
     "sector_ktoe": {
      "Domestic": 345.8138,
      "Transport": 547.2708,
      "Industrial, Commercial and other": 1273.8389
     },
     "all_fuels_ktoe": 2166.9235
    },
    "2020": {
     "electricity_consumption_mwh": 2100972.114,
     "fuels_ktoe": {
      "Coal": 5.1901,
      "Manufactured fuels": 184.9496,
      "Petroleum": 1194.8802,
      "Gas": 284.1615,
      "Electricity": 180.6511,
      "Bioenergy and wastes": 42.3749
     },
     "sector_ktoe": {
      "Domestic": 356.4004,
      "Transport": 431.783,
      "Industrial, Commercial and other": 1104.024
     },
     "all_fuels_ktoe": 1892.2074
    },
    "2021": {
     "electricity_consumption_mwh": 2094257.509,
     "fuels_ktoe": {
      "Coal": 5.5232,
      "Manufactured fuels": 182.8605,
      "Petroleum": 1327.989,
      "Gas": 273.745,
      "Electricity": 180.0737,
      "Bioenergy and wastes": 42.939
     },
     "sector_ktoe": {
      "Domestic": 341.0365,
      "Transport": 477.6947,
      "Industrial, Commercial and other": 1194.3992
     },
     "all_fuels_ktoe": 2013.1304
    },
    "2022": {
     "electricity_consumption_mwh": 2009870.507,
     "fuels_ktoe": {
      "Coal": 5.0959,
      "Manufactured fuels": 194.2231,
      "Petroleum": 1432.6818,
      "Gas": 243.9334,
      "Electricity": 172.8178,
      "Bioenergy and wastes": 49.9753
     },
     "sector_ktoe": {
      "Domestic": 303.1265,
      "Transport": 502.3874,
      "Industrial, Commercial and other": 1293.2133
     },
     "all_fuels_ktoe": 2098.7272
    },
    "2023": {
     "electricity_consumption_mwh": 2003876.94,
     "fuels_ktoe": {
      "Coal": 3.7588,
      "Manufactured fuels": 188.449,
      "Petroleum": 1392.0736,
      "Gas": 241.797,
      "Electricity": 172.3024,
      "Bioenergy and wastes": 54.2674
     },
     "sector_ktoe": {
      "Domestic": 308.3085,
      "Transport": 500.821,
      "Industrial, Commercial and other": 1243.5186
     },
     "all_fuels_ktoe": 2052.6482
    },
    "2024": {
     "electricity_consumption_mwh": 1984680.684,
     "fuels_ktoe": {
      "Coal": 1.7769,
      "Manufactured fuels": 171.4739,
      "Petroleum": 1423.253,
      "Gas": 241.2093,
      "Electricity": 170.6518,
      "Bioenergy and wastes": 51.1688
     },
     "sector_ktoe": {
      "Domestic": 312.3217,
      "Transport": 498.6499,
      "Industrial, Commercial and other": 1248.562
     },
     "all_fuels_ktoe": 2059.5336
    }
   }
  },
  "south-east-hampshire": {
   "name": "South East Hampshire",
   "generation": {
    "2014": {
     "total_mwh": 70620.01,
     "by_technology_mwh": {
      "Solar": 34865.958,
      "Wind": 6.554,
      "Hydro": 0.629,
      "Bioenergy & waste": 35746.87,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2015": {
     "total_mwh": 143337.062,
     "by_technology_mwh": {
      "Solar": 46291.699,
      "Wind": 7.472,
      "Hydro": 0.73,
      "Bioenergy & waste": 97037.16,
      "Other": 0.002
     }
    },
    "2016": {
     "total_mwh": 75857.277,
     "by_technology_mwh": {
      "Solar": 50552.596,
      "Wind": 5.937,
      "Hydro": 1.743,
      "Bioenergy & waste": 25297.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2017": {
     "total_mwh": 76727.814,
     "by_technology_mwh": {
      "Solar": 52039.308,
      "Wind": 6.636,
      "Hydro": 2.435,
      "Bioenergy & waste": 24679.435,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2018": {
     "total_mwh": 84063.467,
     "by_technology_mwh": {
      "Solar": 58964.366,
      "Wind": 6.232,
      "Hydro": 2.615,
      "Bioenergy & waste": 25090.254,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2019": {
     "total_mwh": 60538.236,
     "by_technology_mwh": {
      "Solar": 60535.162,
      "Wind": 0.0,
      "Hydro": 3.074,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 6.26,
       "Municipal Solid Waste": 16.0,
       "Plant Biomass": 0.008
      },
      "Wind": {
       "Onshore Wind": 0.003
      }
     }
    },
    "2020": {
     "total_mwh": 57065.755,
     "by_technology_mwh": {
      "Solar": 57062.408,
      "Wind": 0.0,
      "Hydro": 3.347,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 6.26,
       "Municipal Solid Waste": 16.0,
       "Plant Biomass": 0.008
      },
      "Wind": {
       "Onshore Wind": 0.003
      }
     }
    },
    "2021": {
     "total_mwh": 58409.303,
     "by_technology_mwh": {
      "Solar": 58406.601,
      "Wind": 0.0,
      "Hydro": 2.702,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 6.26,
       "Municipal Solid Waste": 16.0,
       "Plant Biomass": 0.008
      },
      "Wind": {
       "Onshore Wind": 0.003
      }
     }
    },
    "2022": {
     "total_mwh": 70277.911,
     "by_technology_mwh": {
      "Solar": 70275.972,
      "Wind": 0.0,
      "Hydro": 1.939,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 6.26,
       "Municipal Solid Waste": 16.0,
       "Plant Biomass": 0.008
      },
      "Wind": {
       "Onshore Wind": 0.003
      }
     }
    },
    "2023": {
     "total_mwh": 70011.486,
     "by_technology_mwh": {
      "Solar": 70009.267,
      "Wind": 0.0,
      "Hydro": 2.219,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 6.26,
       "Municipal Solid Waste": 16.0,
       "Plant Biomass": 0.008
      },
      "Wind": {
       "Onshore Wind": 0.003
      }
     }
    },
    "2024": {
     "total_mwh": 69188.302,
     "by_technology_mwh": {
      "Solar": 69186.407,
      "Wind": 0.0,
      "Hydro": 1.894,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 6.26,
       "Municipal Solid Waste": 16.0,
       "Plant Biomass": 0.008
      },
      "Wind": {
       "Onshore Wind": 0.003
      }
     }
    },
    "2025": {
     "total_mwh": 93048.048,
     "by_technology_mwh": {
      "Solar": 93044.775,
      "Wind": 0.0,
      "Hydro": 3.273,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 6.26,
       "Municipal Solid Waste": 16.0,
       "Plant Biomass": 0.008
      },
      "Wind": {
       "Onshore Wind": 0.003
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 2553433.649,
     "fuels_ktoe": {
      "Coal": 8.6407,
      "Manufactured fuels": 3.064,
      "Petroleum": 339.5288,
      "Gas": 391.9418,
      "Electricity": 219.5558,
      "Bioenergy and wastes": 8.2941
     },
     "sector_ktoe": {
      "Domestic": 392.3729,
      "Transport": 289.2695,
      "Industrial, Commercial and other": 289.3828
     },
     "all_fuels_ktoe": 971.0252
    },
    "2006": {
     "electricity_consumption_mwh": 2486348.298,
     "fuels_ktoe": {
      "Coal": 7.9606,
      "Manufactured fuels": 3.0855,
      "Petroleum": 339.1307,
      "Gas": 376.4287,
      "Electricity": 213.7875,
      "Bioenergy and wastes": 11.0615
     },
     "sector_ktoe": {
      "Domestic": 381.5145,
      "Transport": 291.6045,
      "Industrial, Commercial and other": 278.3343
     },
     "all_fuels_ktoe": 951.4534
    },
    "2007": {
     "electricity_consumption_mwh": 2390511.907,
     "fuels_ktoe": {
      "Coal": 7.7328,
      "Manufactured fuels": 2.8774,
      "Petroleum": 338.5681,
      "Gas": 364.2177,
      "Electricity": 205.547,
      "Bioenergy and wastes": 9.4453
     },
     "sector_ktoe": {
      "Domestic": 369.5812,
      "Transport": 292.4065,
      "Industrial, Commercial and other": 266.4004
     },
     "all_fuels_ktoe": 928.3881
    },
    "2008": {
     "electricity_consumption_mwh": 2411006.753,
     "fuels_ktoe": {
      "Coal": 9.2596,
      "Manufactured fuels": 3.2838,
      "Petroleum": 317.4539,
      "Gas": 350.3821,
      "Electricity": 207.3093,
      "Bioenergy and wastes": 12.178
     },
     "sector_ktoe": {
      "Domestic": 357.9794,
      "Transport": 284.4338,
      "Industrial, Commercial and other": 257.4561
     },
     "all_fuels_ktoe": 899.8693
    },
    "2009": {
     "electricity_consumption_mwh": 2327025.987,
     "fuels_ktoe": {
      "Coal": 10.0184,
      "Manufactured fuels": 2.2206,
      "Petroleum": 309.5435,
      "Gas": 319.3443,
      "Electricity": 200.0882,
      "Bioenergy and wastes": 12.494
     },
     "sector_ktoe": {
      "Domestic": 333.8052,
      "Transport": 281.9509,
      "Industrial, Commercial and other": 237.9539
     },
     "all_fuels_ktoe": 853.71
    },
    "2010": {
     "electricity_consumption_mwh": 2337155.774,
     "fuels_ktoe": {
      "Coal": 12.5034,
      "Manufactured fuels": 2.8434,
      "Petroleum": 308.8621,
      "Gas": 317.3499,
      "Electricity": 200.9592,
      "Bioenergy and wastes": 15.0623
     },
     "sector_ktoe": {
      "Domestic": 334.5988,
      "Transport": 278.3028,
      "Industrial, Commercial and other": 244.6787
     },
     "all_fuels_ktoe": 857.5803
    },
    "2011": {
     "electricity_consumption_mwh": 2262002.081,
     "fuels_ktoe": {
      "Coal": 11.7489,
      "Manufactured fuels": 2.3083,
      "Petroleum": 305.0579,
      "Gas": 297.485,
      "Electricity": 194.4972,
      "Bioenergy and wastes": 14.4525
     },
     "sector_ktoe": {
      "Domestic": 315.3162,
      "Transport": 275.0858,
      "Industrial, Commercial and other": 235.1478
     },
     "all_fuels_ktoe": 825.5499
    },
    "2012": {
     "electricity_consumption_mwh": 2254321.602,
     "fuels_ktoe": {
      "Coal": 12.5252,
      "Manufactured fuels": 2.6992,
      "Petroleum": 306.3729,
      "Gas": 293.435,
      "Electricity": 193.8368,
      "Bioenergy and wastes": 14.7867
     },
     "sector_ktoe": {
      "Domestic": 316.13,
      "Transport": 281.0883,
      "Industrial, Commercial and other": 226.4376
     },
     "all_fuels_ktoe": 823.6558
    },
    "2013": {
     "electricity_consumption_mwh": 2242911.286,
     "fuels_ktoe": {
      "Coal": 15.2472,
      "Manufactured fuels": 3.5911,
      "Petroleum": 301.5618,
      "Gas": 286.9685,
      "Electricity": 192.8557,
      "Bioenergy and wastes": 15.8375
     },
     "sector_ktoe": {
      "Domestic": 308.3014,
      "Transport": 277.0334,
      "Industrial, Commercial and other": 230.727
     },
     "all_fuels_ktoe": 816.0617
    },
    "2014": {
     "electricity_consumption_mwh": 2245077.426,
     "fuels_ktoe": {
      "Coal": 14.0967,
      "Manufactured fuels": 2.7018,
      "Petroleum": 305.3464,
      "Gas": 282.9598,
      "Electricity": 193.0419,
      "Bioenergy and wastes": 17.53
     },
     "sector_ktoe": {
      "Domestic": 307.6174,
      "Transport": 279.1615,
      "Industrial, Commercial and other": 228.8978
     },
     "all_fuels_ktoe": 815.6766
    },
    "2015": {
     "electricity_consumption_mwh": 2210501.01,
     "fuels_ktoe": {
      "Coal": 11.1767,
      "Manufactured fuels": 2.2156,
      "Petroleum": 312.7064,
      "Gas": 279.6221,
      "Electricity": 190.0689,
      "Bioenergy and wastes": 16.5657
     },
     "sector_ktoe": {
      "Domestic": 305.3293,
      "Transport": 282.968,
      "Industrial, Commercial and other": 224.058
     },
     "all_fuels_ktoe": 812.3553
    },
    "2016": {
     "electricity_consumption_mwh": 2133069.353,
     "fuels_ktoe": {
      "Coal": 10.9793,
      "Manufactured fuels": 2.1634,
      "Petroleum": 312.344,
      "Gas": 278.8129,
      "Electricity": 183.411,
      "Bioenergy and wastes": 18.4701
     },
     "sector_ktoe": {
      "Domestic": 303.1042,
      "Transport": 285.1287,
      "Industrial, Commercial and other": 217.9477
     },
     "all_fuels_ktoe": 806.1805
    },
    "2017": {
     "electricity_consumption_mwh": 2108486.158,
     "fuels_ktoe": {
      "Coal": 9.5872,
      "Manufactured fuels": 2.3884,
      "Petroleum": 307.6869,
      "Gas": 286.3106,
      "Electricity": 181.2972,
      "Bioenergy and wastes": 19.653
     },
     "sector_ktoe": {
      "Domestic": 307.8391,
      "Transport": 285.9729,
      "Industrial, Commercial and other": 213.1113
     },
     "all_fuels_ktoe": 806.9233
    },
    "2018": {
     "electricity_consumption_mwh": 2108728.574,
     "fuels_ktoe": {
      "Coal": 8.6047,
      "Manufactured fuels": 2.4185,
      "Petroleum": 299.329,
      "Gas": 293.0589,
      "Electricity": 181.318,
      "Bioenergy and wastes": 25.8858
     },
     "sector_ktoe": {
      "Domestic": 305.2369,
      "Transport": 276.1083,
      "Industrial, Commercial and other": 229.2699
     },
     "all_fuels_ktoe": 810.615
    },
    "2019": {
     "electricity_consumption_mwh": 2055190.332,
     "fuels_ktoe": {
      "Coal": 7.0595,
      "Manufactured fuels": 2.3775,
      "Petroleum": 294.9782,
      "Gas": 289.0139,
      "Electricity": 176.7146,
      "Bioenergy and wastes": 28.9542
     },
     "sector_ktoe": {
      "Domestic": 307.5004,
      "Transport": 275.6532,
      "Industrial, Commercial and other": 215.9442
     },
     "all_fuels_ktoe": 799.0979
    },
    "2020": {
     "electricity_consumption_mwh": 1898714.727,
     "fuels_ktoe": {
      "Coal": 6.3121,
      "Manufactured fuels": 2.2514,
      "Petroleum": 236.6806,
      "Gas": 306.7721,
      "Electricity": 163.2601,
      "Bioenergy and wastes": 30.1181
     },
     "sector_ktoe": {
      "Domestic": 315.4325,
      "Transport": 216.4091,
      "Industrial, Commercial and other": 213.5528
     },
     "all_fuels_ktoe": 745.3945
    },
    "2021": {
     "electricity_consumption_mwh": 1876120.008,
     "fuels_ktoe": {
      "Coal": 5.0441,
      "Manufactured fuels": 2.1036,
      "Petroleum": 254.8604,
      "Gas": 291.3134,
      "Electricity": 161.3173,
      "Bioenergy and wastes": 27.7803
     },
     "sector_ktoe": {
      "Domestic": 298.3142,
      "Transport": 231.7384,
      "Industrial, Commercial and other": 212.3664
     },
     "all_fuels_ktoe": 742.419
    },
    "2022": {
     "electricity_consumption_mwh": 1798331.273,
     "fuels_ktoe": {
      "Coal": 4.4507,
      "Manufactured fuels": 2.4472,
      "Petroleum": 261.8139,
      "Gas": 257.0377,
      "Electricity": 154.6287,
      "Bioenergy and wastes": 30.9328
     },
     "sector_ktoe": {
      "Domestic": 266.2754,
      "Transport": 247.8094,
      "Industrial, Commercial and other": 197.2262
     },
     "all_fuels_ktoe": 711.3109
    },
    "2023": {
     "electricity_consumption_mwh": 1800702.287,
     "fuels_ktoe": {
      "Coal": 3.257,
      "Manufactured fuels": 2.3177,
      "Petroleum": 257.9102,
      "Gas": 255.2586,
      "Electricity": 154.8325,
      "Bioenergy and wastes": 33.7694
     },
     "sector_ktoe": {
      "Domestic": 271.488,
      "Transport": 245.1363,
      "Industrial, Commercial and other": 190.7212
     },
     "all_fuels_ktoe": 707.3455
    },
    "2024": {
     "electricity_consumption_mwh": 1783583.608,
     "fuels_ktoe": {
      "Coal": 1.513,
      "Manufactured fuels": 2.2667,
      "Petroleum": 254.3604,
      "Gas": 251.5444,
      "Electricity": 153.3606,
      "Bioenergy and wastes": 33.9569
     },
     "sector_ktoe": {
      "Domestic": 269.2807,
      "Transport": 237.3063,
      "Industrial, Commercial and other": 190.4149
     },
     "all_fuels_ktoe": 697.002
    }
   }
  },
  "south-west-hampshire": {
   "name": "South West Hampshire",
   "generation": {
    "2014": {
     "total_mwh": 50333.256,
     "by_technology_mwh": {
      "Solar": 20785.83,
      "Wind": 142.043,
      "Hydro": 1.149,
      "Bioenergy & waste": 29404.224,
      "Other": 0.01
     }
    },
    "2015": {
     "total_mwh": 52827.041,
     "by_technology_mwh": {
      "Solar": 25635.764,
      "Wind": 22.548,
      "Hydro": 1.091,
      "Bioenergy & waste": 27167.638,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 64625.971,
     "by_technology_mwh": {
      "Solar": 37786.389,
      "Wind": 4.678,
      "Hydro": 1.088,
      "Bioenergy & waste": 26833.825,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      }
     }
    },
    "2017": {
     "total_mwh": 64525.987,
     "by_technology_mwh": {
      "Solar": 40376.083,
      "Wind": 5.229,
      "Hydro": 1.29,
      "Bioenergy & waste": 24143.385,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      }
     }
    },
    "2018": {
     "total_mwh": 71609.592,
     "by_technology_mwh": {
      "Solar": 50279.86,
      "Wind": 15.56,
      "Hydro": 1.191,
      "Bioenergy & waste": 21312.981,
      "Other": 0.0
     }
    },
    "2019": {
     "total_mwh": 64540.681,
     "by_technology_mwh": {
      "Solar": 51286.485,
      "Wind": 5.356,
      "Hydro": 0.0,
      "Bioenergy & waste": 13248.84,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Sewage Gas": 1.137,
       "Anaerobic Digestion": 0.001,
       "Landfill Gas": 0.11
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    },
    "2020": {
     "total_mwh": 60473.867,
     "by_technology_mwh": {
      "Solar": 48310.115,
      "Wind": 5.983,
      "Hydro": 0.0,
      "Bioenergy & waste": 12157.76,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Sewage Gas": 1.137,
       "Anaerobic Digestion": 0.001,
       "Landfill Gas": 0.11
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    },
    "2021": {
     "total_mwh": 61189.894,
     "by_technology_mwh": {
      "Solar": 49069.229,
      "Wind": 4.835,
      "Hydro": 0.0,
      "Bioenergy & waste": 12115.83,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 3.001,
       "Sewage Gas": 1.137,
       "Landfill Gas": 0.11
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    },
    "2022": {
     "total_mwh": 66105.372,
     "by_technology_mwh": {
      "Solar": 56000.194,
      "Wind": 3.708,
      "Hydro": 0.0,
      "Bioenergy & waste": 10101.47,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 3.001,
       "Sewage Gas": 1.137,
       "Landfill Gas": 0.11
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    },
    "2023": {
     "total_mwh": 65365.215,
     "by_technology_mwh": {
      "Solar": 56021.333,
      "Wind": 4.112,
      "Hydro": 0.0,
      "Bioenergy & waste": 9339.77,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 3.001,
       "Sewage Gas": 1.137,
       "Landfill Gas": 0.11
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    },
    "2024": {
     "total_mwh": 65615.822,
     "by_technology_mwh": {
      "Solar": 56462.878,
      "Wind": 3.695,
      "Hydro": 0.0,
      "Bioenergy & waste": 9149.25,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 3.001,
       "Sewage Gas": 1.137,
       "Landfill Gas": 0.11
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    },
    "2025": {
     "total_mwh": 82007.388,
     "by_technology_mwh": {
      "Solar": 73495.09,
      "Wind": 4.157,
      "Hydro": 0.0,
      "Bioenergy & waste": 8508.14,
      "Other": 0.001
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 3.001,
       "Sewage Gas": 1.137,
       "Landfill Gas": 0.11
      },
      "Hydro": {
       "Hydro": 0.0
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 1885748.814,
     "fuels_ktoe": {
      "Coal": 3.7527,
      "Manufactured fuels": 1.9369,
      "Petroleum": 260.4997,
      "Gas": 279.2711,
      "Electricity": 162.1452,
      "Bioenergy and wastes": 5.1548
     },
     "sector_ktoe": {
      "Domestic": 257.3603,
      "Transport": 212.348,
      "Industrial, Commercial and other": 243.052
     },
     "all_fuels_ktoe": 712.7603
    },
    "2006": {
     "electricity_consumption_mwh": 1831543.967,
     "fuels_ktoe": {
      "Coal": 3.322,
      "Manufactured fuels": 1.9426,
      "Petroleum": 265.3577,
      "Gas": 259.0195,
      "Electricity": 157.4844,
      "Bioenergy and wastes": 6.2787
     },
     "sector_ktoe": {
      "Domestic": 250.1308,
      "Transport": 212.3427,
      "Industrial, Commercial and other": 230.9296
     },
     "all_fuels_ktoe": 693.403
    },
    "2007": {
     "electricity_consumption_mwh": 1736319.985,
     "fuels_ktoe": {
      "Coal": 3.3182,
      "Manufactured fuels": 1.8459,
      "Petroleum": 261.2584,
      "Gas": 253.6159,
      "Electricity": 149.2966,
      "Bioenergy and wastes": 6.0436
     },
     "sector_ktoe": {
      "Domestic": 243.7214,
      "Transport": 214.5088,
      "Industrial, Commercial and other": 217.1484
     },
     "all_fuels_ktoe": 675.3786
    },
    "2008": {
     "electricity_consumption_mwh": 1759812.728,
     "fuels_ktoe": {
      "Coal": 3.7348,
      "Manufactured fuels": 2.1155,
      "Petroleum": 241.5678,
      "Gas": 237.2854,
      "Electricity": 151.3167,
      "Bioenergy and wastes": 7.8731
     },
     "sector_ktoe": {
      "Domestic": 235.6334,
      "Transport": 206.2836,
      "Industrial, Commercial and other": 201.975
     },
     "all_fuels_ktoe": 643.892
    },
    "2009": {
     "electricity_consumption_mwh": 1686291.626,
     "fuels_ktoe": {
      "Coal": 4.0283,
      "Manufactured fuels": 1.4425,
      "Petroleum": 237.287,
      "Gas": 223.3529,
      "Electricity": 144.995,
      "Bioenergy and wastes": 8.6256
     },
     "sector_ktoe": {
      "Domestic": 219.5559,
      "Transport": 204.2581,
      "Industrial, Commercial and other": 195.9171
     },
     "all_fuels_ktoe": 619.7311
    },
    "2010": {
     "electricity_consumption_mwh": 1646004.235,
     "fuels_ktoe": {
      "Coal": 4.3022,
      "Manufactured fuels": 1.6429,
      "Petroleum": 237.5717,
      "Gas": 219.4969,
      "Electricity": 141.5309,
      "Bioenergy and wastes": 10.1448
     },
     "sector_ktoe": {
      "Domestic": 218.4041,
      "Transport": 203.3171,
      "Industrial, Commercial and other": 192.9682
     },
     "all_fuels_ktoe": 614.6894
    },
    "2011": {
     "electricity_consumption_mwh": 1607727.544,
     "fuels_ktoe": {
      "Coal": 4.1371,
      "Manufactured fuels": 1.4931,
      "Petroleum": 234.1659,
      "Gas": 204.8676,
      "Electricity": 138.2397,
      "Bioenergy and wastes": 9.6878
     },
     "sector_ktoe": {
      "Domestic": 206.0515,
      "Transport": 201.7852,
      "Industrial, Commercial and other": 184.7545
     },
     "all_fuels_ktoe": 592.5912
    },
    "2012": {
     "electricity_consumption_mwh": 1614818.021,
     "fuels_ktoe": {
      "Coal": 4.0798,
      "Manufactured fuels": 1.518,
      "Petroleum": 231.7138,
      "Gas": 206.7761,
      "Electricity": 138.8494,
      "Bioenergy and wastes": 9.5812
     },
     "sector_ktoe": {
      "Domestic": 205.7239,
      "Transport": 201.7863,
      "Industrial, Commercial and other": 185.0081
     },
     "all_fuels_ktoe": 592.5183
    },
    "2013": {
     "electricity_consumption_mwh": 1575906.779,
     "fuels_ktoe": {
      "Coal": 4.4245,
      "Manufactured fuels": 1.7217,
      "Petroleum": 227.9542,
      "Gas": 193.82,
      "Electricity": 135.5036,
      "Bioenergy and wastes": 10.4887
     },
     "sector_ktoe": {
      "Domestic": 201.0375,
      "Transport": 199.8828,
      "Industrial, Commercial and other": 172.9923
     },
     "all_fuels_ktoe": 573.9126
    },
    "2014": {
     "electricity_consumption_mwh": 1578015.923,
     "fuels_ktoe": {
      "Coal": 4.0126,
      "Manufactured fuels": 1.5558,
      "Petroleum": 233.4003,
      "Gas": 195.1889,
      "Electricity": 135.6849,
      "Bioenergy and wastes": 11.2119
     },
     "sector_ktoe": {
      "Domestic": 200.393,
      "Transport": 201.5105,
      "Industrial, Commercial and other": 179.1509
     },
     "all_fuels_ktoe": 581.0544
    },
    "2015": {
     "electricity_consumption_mwh": 1539477.97,
     "fuels_ktoe": {
      "Coal": 3.3033,
      "Manufactured fuels": 1.3901,
      "Petroleum": 236.8131,
      "Gas": 195.1831,
      "Electricity": 132.3713,
      "Bioenergy and wastes": 10.5278
     },
     "sector_ktoe": {
      "Domestic": 197.7393,
      "Transport": 204.802,
      "Industrial, Commercial and other": 177.0473
     },
     "all_fuels_ktoe": 579.5885
    },
    "2016": {
     "electricity_consumption_mwh": 1484457.392,
     "fuels_ktoe": {
      "Coal": 3.3315,
      "Manufactured fuels": 1.3559,
      "Petroleum": 235.1603,
      "Gas": 192.7585,
      "Electricity": 127.6404,
      "Bioenergy and wastes": 11.3821
     },
     "sector_ktoe": {
      "Domestic": 197.7939,
      "Transport": 206.7542,
      "Industrial, Commercial and other": 167.0806
     },
     "all_fuels_ktoe": 571.6287
    },
    "2017": {
     "electricity_consumption_mwh": 1505630.07,
     "fuels_ktoe": {
      "Coal": 3.0246,
      "Manufactured fuels": 1.5207,
      "Petroleum": 232.7283,
      "Gas": 195.6189,
      "Electricity": 129.4609,
      "Bioenergy and wastes": 11.5197
     },
     "sector_ktoe": {
      "Domestic": 200.3653,
      "Transport": 206.5272,
      "Industrial, Commercial and other": 166.9805
     },
     "all_fuels_ktoe": 573.8731
    },
    "2018": {
     "electricity_consumption_mwh": 1509202.898,
     "fuels_ktoe": {
      "Coal": 2.8042,
      "Manufactured fuels": 1.4281,
      "Petroleum": 226.3359,
      "Gas": 198.3074,
      "Electricity": 129.7681,
      "Bioenergy and wastes": 14.0639
     },
     "sector_ktoe": {
      "Domestic": 200.8821,
      "Transport": 200.3625,
      "Industrial, Commercial and other": 171.4629
     },
     "all_fuels_ktoe": 572.7075
    },
    "2019": {
     "electricity_consumption_mwh": 1470102.077,
     "fuels_ktoe": {
      "Coal": 2.5806,
      "Manufactured fuels": 1.3034,
      "Petroleum": 218.3658,
      "Gas": 200.2936,
      "Electricity": 126.406,
      "Bioenergy and wastes": 16.2413
     },
     "sector_ktoe": {
      "Domestic": 202.0645,
      "Transport": 197.6027,
      "Industrial, Commercial and other": 165.5235
     },
     "all_fuels_ktoe": 565.1907
    },
    "2020": {
     "electricity_consumption_mwh": 1372614.519,
     "fuels_ktoe": {
      "Coal": 2.4439,
      "Manufactured fuels": 1.1851,
      "Petroleum": 173.244,
      "Gas": 207.2479,
      "Electricity": 118.0236,
      "Bioenergy and wastes": 16.0036
     },
     "sector_ktoe": {
      "Domestic": 208.7021,
      "Transport": 155.653,
      "Industrial, Commercial and other": 153.793
     },
     "all_fuels_ktoe": 518.1482
    },
    "2021": {
     "electricity_consumption_mwh": 1368342.592,
     "fuels_ktoe": {
      "Coal": 2.8955,
      "Manufactured fuels": 1.1501,
      "Petroleum": 181.8595,
      "Gas": 199.0193,
      "Electricity": 117.6563,
      "Bioenergy and wastes": 17.5072
     },
     "sector_ktoe": {
      "Domestic": 199.1746,
      "Transport": 161.8095,
      "Industrial, Commercial and other": 159.1039
     },
     "all_fuels_ktoe": 520.0879
    },
    "2022": {
     "electricity_consumption_mwh": 1323397.25,
     "fuels_ktoe": {
      "Coal": 2.4719,
      "Manufactured fuels": 1.3752,
      "Petroleum": 186.1066,
      "Gas": 182.6924,
      "Electricity": 113.7917,
      "Bioenergy and wastes": 19.6503
     },
     "sector_ktoe": {
      "Domestic": 180.1696,
      "Transport": 172.425,
      "Industrial, Commercial and other": 153.4934
     },
     "all_fuels_ktoe": 506.088
    },
    "2023": {
     "electricity_consumption_mwh": 1334703.029,
     "fuels_ktoe": {
      "Coal": 1.8234,
      "Manufactured fuels": 1.3308,
      "Petroleum": 185.3132,
      "Gas": 179.5987,
      "Electricity": 114.7638,
      "Bioenergy and wastes": 21.8677
     },
     "sector_ktoe": {
      "Domestic": 182.3862,
      "Transport": 171.678,
      "Industrial, Commercial and other": 150.6334
     },
     "all_fuels_ktoe": 504.6976
    },
    "2024": {
     "electricity_consumption_mwh": 1344734.334,
     "fuels_ktoe": {
      "Coal": 0.877,
      "Manufactured fuels": 1.3445,
      "Petroleum": 185.938,
      "Gas": 173.2927,
      "Electricity": 115.6263,
      "Bioenergy and wastes": 22.7887
     },
     "sector_ktoe": {
      "Domestic": 181.9102,
      "Transport": 169.3269,
      "Industrial, Commercial and other": 148.6302
     },
     "all_fuels_ktoe": 499.8673
    }
   }
  },
  "isle-of-wight": {
   "name": "Isle of Wight",
   "generation": {
    "2014": {
     "total_mwh": 60611.16,
     "by_technology_mwh": {
      "Solar": 49263.96,
      "Wind": 16.75,
      "Hydro": 0.0,
      "Bioenergy & waste": 11330.45,
      "Other": 0.0
     }
    },
    "2015": {
     "total_mwh": 75054.96,
     "by_technology_mwh": {
      "Solar": 61706.79,
      "Wind": 19.1,
      "Hydro": 0.0,
      "Bioenergy & waste": 13329.07,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 96764.87,
     "by_technology_mwh": {
      "Solar": 83042.41,
      "Wind": 15.18,
      "Hydro": 0.0,
      "Bioenergy & waste": 13707.28,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 1.8,
       "Plant Biomass": 0.14
      }
     }
    },
    "2017": {
     "total_mwh": 96799.65,
     "by_technology_mwh": {
      "Solar": 82957.32,
      "Wind": 16.97,
      "Hydro": 0.0,
      "Bioenergy & waste": 13825.37,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 1.8,
       "Plant Biomass": 0.14
      }
     }
    },
    "2018": {
     "total_mwh": 112348.33,
     "by_technology_mwh": {
      "Solar": 92521.77,
      "Wind": 15.93,
      "Hydro": 0.0,
      "Bioenergy & waste": 19810.62,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 1.8
      }
     }
    },
    "2019": {
     "total_mwh": 90743.04,
     "by_technology_mwh": {
      "Solar": 90725.66,
      "Wind": 17.38,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Anaerobic Digestion": 1.39,
       "Sewage Gas": 0.35,
       "Landfill Gas": 1.5,
       "Plant Biomass": 0.14
      }
     }
    },
    "2020": {
     "total_mwh": 111718.79,
     "by_technology_mwh": {
      "Solar": 111699.38,
      "Wind": 19.41,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Anaerobic Digestion": 1.39,
       "Sewage Gas": 0.35,
       "Landfill Gas": 1.5,
       "Plant Biomass": 0.14
      }
     }
    },
    "2021": {
     "total_mwh": 83306.45,
     "by_technology_mwh": {
      "Solar": 83290.76,
      "Wind": 15.69,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Anaerobic Digestion": 1.39,
       "Sewage Gas": 0.35,
       "Landfill Gas": 1.5,
       "Plant Biomass": 0.14
      }
     }
    },
    "2022": {
     "total_mwh": 91709.61,
     "by_technology_mwh": {
      "Solar": 91697.58,
      "Wind": 12.03,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Anaerobic Digestion": 1.39,
       "Sewage Gas": 0.35,
       "Landfill Gas": 1.5,
       "Plant Biomass": 0.14
      }
     }
    },
    "2023": {
     "total_mwh": 86098.34,
     "by_technology_mwh": {
      "Solar": 86085.0,
      "Wind": 13.34,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Anaerobic Digestion": 1.39,
       "Sewage Gas": 0.35,
       "Landfill Gas": 1.5,
       "Plant Biomass": 0.14
      }
     }
    },
    "2024": {
     "total_mwh": 83118.41,
     "by_technology_mwh": {
      "Solar": 83106.42,
      "Wind": 11.99,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Anaerobic Digestion": 1.39,
       "Sewage Gas": 0.35,
       "Landfill Gas": 1.5,
       "Plant Biomass": 0.14
      }
     }
    },
    "2025": {
     "total_mwh": 98880.83,
     "by_technology_mwh": {
      "Solar": 98867.34,
      "Wind": 13.49,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Anaerobic Digestion": 1.39,
       "Sewage Gas": 0.35,
       "Landfill Gas": 1.5,
       "Plant Biomass": 0.14
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 625368.36,
     "fuels_ktoe": {
      "Coal": 1.9653,
      "Manufactured fuels": 0.8519,
      "Petroleum": 64.6064,
      "Gas": 118.721,
      "Electricity": 53.772,
      "Bioenergy and wastes": 2.0876
     },
     "sector_ktoe": {
      "Domestic": 109.8568,
      "Transport": 45.8485,
      "Industrial, Commercial and other": 86.299
     },
     "all_fuels_ktoe": 242.0043
    },
    "2006": {
     "electricity_consumption_mwh": 601736.2,
     "fuels_ktoe": {
      "Coal": 1.7476,
      "Manufactured fuels": 0.8028,
      "Petroleum": 65.6934,
      "Gas": 110.976,
      "Electricity": 51.74,
      "Bioenergy and wastes": 2.5868
     },
     "sector_ktoe": {
      "Domestic": 107.3707,
      "Transport": 47.2433,
      "Industrial, Commercial and other": 78.9326
     },
     "all_fuels_ktoe": 233.5466
    },
    "2007": {
     "electricity_consumption_mwh": 575545.44,
     "fuels_ktoe": {
      "Coal": 1.6444,
      "Manufactured fuels": 0.7372,
      "Petroleum": 64.346,
      "Gas": 109.764,
      "Electricity": 49.488,
      "Bioenergy and wastes": 2.4664
     },
     "sector_ktoe": {
      "Domestic": 103.8857,
      "Transport": 47.2427,
      "Industrial, Commercial and other": 77.3178
     },
     "all_fuels_ktoe": 228.4461
    },
    "2008": {
     "electricity_consumption_mwh": 587943.02,
     "fuels_ktoe": {
      "Coal": 1.9673,
      "Manufactured fuels": 0.8637,
      "Petroleum": 61.1484,
      "Gas": 99.667,
      "Electricity": 50.554,
      "Bioenergy and wastes": 2.8294
     },
     "sector_ktoe": {
      "Domestic": 100.7125,
      "Transport": 45.7635,
      "Industrial, Commercial and other": 70.5539
     },
     "all_fuels_ktoe": 217.0298
    },
    "2009": {
     "electricity_consumption_mwh": 568570.596,
     "fuels_ktoe": {
      "Coal": 2.2577,
      "Manufactured fuels": 0.5752,
      "Petroleum": 59.013,
      "Gas": 86.2305,
      "Electricity": 48.8883,
      "Bioenergy and wastes": 2.9808
     },
     "sector_ktoe": {
      "Domestic": 94.3262,
      "Transport": 44.7629,
      "Industrial, Commercial and other": 60.8573
     },
     "all_fuels_ktoe": 199.9464
    },
    "2010": {
     "electricity_consumption_mwh": 573558.08,
     "fuels_ktoe": {
      "Coal": 2.3802,
      "Manufactured fuels": 0.6882,
      "Petroleum": 60.237,
      "Gas": 103.9308,
      "Electricity": 49.3171,
      "Bioenergy and wastes": 3.5436
     },
     "sector_ktoe": {
      "Domestic": 95.1372,
      "Transport": 44.4468,
      "Industrial, Commercial and other": 80.5129
     },
     "all_fuels_ktoe": 220.0969
    },
    "2011": {
     "electricity_consumption_mwh": 540673.77,
     "fuels_ktoe": {
      "Coal": 2.334,
      "Manufactured fuels": 0.5929,
      "Petroleum": 58.6512,
      "Gas": 98.0688,
      "Electricity": 46.4896,
      "Bioenergy and wastes": 3.3848
     },
     "sector_ktoe": {
      "Domestic": 88.7762,
      "Transport": 44.1043,
      "Industrial, Commercial and other": 76.6409
     },
     "all_fuels_ktoe": 209.5213
    },
    "2012": {
     "electricity_consumption_mwh": 555727.193,
     "fuels_ktoe": {
      "Coal": 2.5013,
      "Manufactured fuels": 0.7037,
      "Petroleum": 57.2247,
      "Gas": 95.9767,
      "Electricity": 47.7839,
      "Bioenergy and wastes": 3.6003
     },
     "sector_ktoe": {
      "Domestic": 90.2936,
      "Transport": 43.8064,
      "Industrial, Commercial and other": 73.6908
     },
     "all_fuels_ktoe": 207.7907
    },
    "2013": {
     "electricity_consumption_mwh": 545802.734,
     "fuels_ktoe": {
      "Coal": 2.7669,
      "Manufactured fuels": 0.8685,
      "Petroleum": 56.8999,
      "Gas": 88.2375,
      "Electricity": 46.9306,
      "Bioenergy and wastes": 3.8662
     },
     "sector_ktoe": {
      "Domestic": 88.0711,
      "Transport": 43.3737,
      "Industrial, Commercial and other": 68.1249
     },
     "all_fuels_ktoe": 199.5697
    },
    "2014": {
     "electricity_consumption_mwh": 564365.357,
     "fuels_ktoe": {
      "Coal": 2.325,
      "Manufactured fuels": 0.6882,
      "Petroleum": 57.0829,
      "Gas": 91.0831,
      "Electricity": 48.5267,
      "Bioenergy and wastes": 3.9401
     },
     "sector_ktoe": {
      "Domestic": 87.4505,
      "Transport": 44.0202,
      "Industrial, Commercial and other": 72.1753
     },
     "all_fuels_ktoe": 203.646
    },
    "2015": {
     "electricity_consumption_mwh": 554073.364,
     "fuels_ktoe": {
      "Coal": 1.9507,
      "Manufactured fuels": 0.6233,
      "Petroleum": 59.3632,
      "Gas": 94.9306,
      "Electricity": 47.6417,
      "Bioenergy and wastes": 3.9247
     },
     "sector_ktoe": {
      "Domestic": 87.4891,
      "Transport": 44.5897,
      "Industrial, Commercial and other": 76.3555
     },
     "all_fuels_ktoe": 208.4343
    },
    "2016": {
     "electricity_consumption_mwh": 544433.655,
     "fuels_ktoe": {
      "Coal": 1.8758,
      "Manufactured fuels": 0.6127,
      "Petroleum": 58.6554,
      "Gas": 95.4874,
      "Electricity": 46.8129,
      "Bioenergy and wastes": 4.1306
     },
     "sector_ktoe": {
      "Domestic": 86.7016,
      "Transport": 45.1058,
      "Industrial, Commercial and other": 75.7676
     },
     "all_fuels_ktoe": 207.575
    },
    "2017": {
     "electricity_consumption_mwh": 547110.901,
     "fuels_ktoe": {
      "Coal": 1.5179,
      "Manufactured fuels": 0.6747,
      "Petroleum": 56.7066,
      "Gas": 95.2777,
      "Electricity": 47.0431,
      "Bioenergy and wastes": 4.3226
     },
     "sector_ktoe": {
      "Domestic": 88.111,
      "Transport": 45.2406,
      "Industrial, Commercial and other": 72.1911
     },
     "all_fuels_ktoe": 205.5427
    },
    "2018": {
     "electricity_consumption_mwh": 544892.151,
     "fuels_ktoe": {
      "Coal": 1.5056,
      "Manufactured fuels": 0.6904,
      "Petroleum": 56.6176,
      "Gas": 93.3601,
      "Electricity": 46.8523,
      "Bioenergy and wastes": 5.0948
     },
     "sector_ktoe": {
      "Domestic": 87.4268,
      "Transport": 44.6917,
      "Industrial, Commercial and other": 72.0023
     },
     "all_fuels_ktoe": 204.1208
    },
    "2019": {
     "electricity_consumption_mwh": 535405.579,
     "fuels_ktoe": {
      "Coal": 1.4063,
      "Manufactured fuels": 0.6913,
      "Petroleum": 54.9343,
      "Gas": 92.3053,
      "Electricity": 46.0366,
      "Bioenergy and wastes": 5.868
     },
     "sector_ktoe": {
      "Domestic": 88.1303,
      "Transport": 44.3127,
      "Industrial, Commercial and other": 68.7987
     },
     "all_fuels_ktoe": 201.2417
    },
    "2020": {
     "electricity_consumption_mwh": 505074.371,
     "fuels_ktoe": {
      "Coal": 1.2958,
      "Manufactured fuels": 0.6326,
      "Petroleum": 45.4762,
      "Gas": 95.7846,
      "Electricity": 43.4286,
      "Bioenergy and wastes": 5.8684
     },
     "sector_ktoe": {
      "Domestic": 90.6056,
      "Transport": 34.2968,
      "Industrial, Commercial and other": 67.5837
     },
     "all_fuels_ktoe": 192.4861
    },
    "2021": {
     "electricity_consumption_mwh": 504862.64,
     "fuels_ktoe": {
      "Coal": 1.3533,
      "Manufactured fuels": 0.6003,
      "Petroleum": 49.4514,
      "Gas": 93.6036,
      "Electricity": 43.4104,
      "Bioenergy and wastes": 6.6697
     },
     "sector_ktoe": {
      "Domestic": 85.7711,
      "Transport": 37.9625,
      "Industrial, Commercial and other": 71.355
     },
     "all_fuels_ktoe": 195.0886
    },
    "2022": {
     "electricity_consumption_mwh": 482501.038,
     "fuels_ktoe": {
      "Coal": 1.2262,
      "Manufactured fuels": 0.7135,
      "Petroleum": 49.7779,
      "Gas": 84.2486,
      "Electricity": 41.4876,
      "Bioenergy and wastes": 7.3064
     },
     "sector_ktoe": {
      "Domestic": 75.627,
      "Transport": 40.8959,
      "Industrial, Commercial and other": 68.2374
     },
     "all_fuels_ktoe": 184.7602
    },
    "2023": {
     "electricity_consumption_mwh": 479642.456,
     "fuels_ktoe": {
      "Coal": 0.8134,
      "Manufactured fuels": 0.6904,
      "Petroleum": 49.9052,
      "Gas": 83.7177,
      "Electricity": 41.2418,
      "Bioenergy and wastes": 7.7416
     },
     "sector_ktoe": {
      "Domestic": 76.9202,
      "Transport": 40.8251,
      "Industrial, Commercial and other": 66.3648
     },
     "all_fuels_ktoe": 184.1101
    },
    "2024": {
     "electricity_consumption_mwh": 471393.524,
     "fuels_ktoe": {
      "Coal": 0.4113,
      "Manufactured fuels": 0.6988,
      "Petroleum": 50.8617,
      "Gas": 82.8834,
      "Electricity": 40.5325,
      "Bioenergy and wastes": 8.8215
     },
     "sector_ktoe": {
      "Domestic": 76.4384,
      "Transport": 40.1491,
      "Industrial, Commercial and other": 67.6218
     },
     "all_fuels_ktoe": 184.2093
    }
   }
  },
  "portsmouth": {
   "name": "Portsmouth",
   "generation": {
    "2014": {
     "total_mwh": 19179.79,
     "by_technology_mwh": {
      "Solar": 2900.92,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 16278.87,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2015": {
     "total_mwh": 82325.32,
     "by_technology_mwh": {
      "Solar": 4825.16,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 77500.16,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 14176.48,
     "by_technology_mwh": {
      "Solar": 6539.48,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 7637.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2017": {
     "total_mwh": 15590.0,
     "by_technology_mwh": {
      "Solar": 7955.0,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 7635.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2018": {
     "total_mwh": 18886.57,
     "by_technology_mwh": {
      "Solar": 9440.7,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 9445.87,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2019": {
     "total_mwh": 10079.18,
     "by_technology_mwh": {
      "Solar": 10079.18,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Landfill Gas": 4.16,
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2020": {
     "total_mwh": 8201.51,
     "by_technology_mwh": {
      "Solar": 8201.51,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Landfill Gas": 4.16,
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2021": {
     "total_mwh": 9740.83,
     "by_technology_mwh": {
      "Solar": 9740.83,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Landfill Gas": 4.16,
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2022": {
     "total_mwh": 12497.65,
     "by_technology_mwh": {
      "Solar": 12497.65,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Landfill Gas": 4.16,
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2023": {
     "total_mwh": 11758.62,
     "by_technology_mwh": {
      "Solar": 11758.62,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Landfill Gas": 4.16,
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2024": {
     "total_mwh": 12652.23,
     "by_technology_mwh": {
      "Solar": 12652.23,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Landfill Gas": 4.16,
       "Municipal Solid Waste": 16.0
      }
     }
    },
    "2025": {
     "total_mwh": 16729.81,
     "by_technology_mwh": {
      "Solar": 16729.81,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Landfill Gas": 4.16,
       "Municipal Solid Waste": 16.0
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 1077461.35,
     "fuels_ktoe": {
      "Coal": 2.7822,
      "Manufactured fuels": 0.8569,
      "Petroleum": 121.451,
      "Gas": 151.284,
      "Electricity": 92.645,
      "Bioenergy and wastes": 2.6653
     },
     "sector_ktoe": {
      "Domestic": 136.1594,
      "Transport": 102.9962,
      "Industrial, Commercial and other": 132.5287
     },
     "all_fuels_ktoe": 371.6844
    },
    "2006": {
     "electricity_consumption_mwh": 1039780.15,
     "fuels_ktoe": {
      "Coal": 2.5354,
      "Manufactured fuels": 0.823,
      "Petroleum": 121.0685,
      "Gas": 141.329,
      "Electricity": 89.405,
      "Bioenergy and wastes": 3.6314
     },
     "sector_ktoe": {
      "Domestic": 129.5321,
      "Transport": 103.8101,
      "Industrial, Commercial and other": 125.4501
     },
     "all_fuels_ktoe": 358.7924
    },
    "2007": {
     "electricity_consumption_mwh": 988689.56,
     "fuels_ktoe": {
      "Coal": 2.4089,
      "Manufactured fuels": 0.7594,
      "Petroleum": 120.1785,
      "Gas": 135.35,
      "Electricity": 85.012,
      "Bioenergy and wastes": 2.8462
     },
     "sector_ktoe": {
      "Domestic": 125.2114,
      "Transport": 103.5918,
      "Industrial, Commercial and other": 117.7519
     },
     "all_fuels_ktoe": 346.555
    },
    "2008": {
     "electricity_consumption_mwh": 1013182.34,
     "fuels_ktoe": {
      "Coal": 2.94,
      "Manufactured fuels": 0.887,
      "Petroleum": 111.4946,
      "Gas": 130.75,
      "Electricity": 87.118,
      "Bioenergy and wastes": 3.7812
     },
     "sector_ktoe": {
      "Domestic": 121.6859,
      "Transport": 99.9835,
      "Industrial, Commercial and other": 115.3013
     },
     "all_fuels_ktoe": 336.9708
    },
    "2009": {
     "electricity_consumption_mwh": 995789.387,
     "fuels_ktoe": {
      "Coal": 3.1351,
      "Manufactured fuels": 0.5996,
      "Petroleum": 109.1982,
      "Gas": 121.9687,
      "Electricity": 85.6225,
      "Bioenergy and wastes": 3.8097
     },
     "sector_ktoe": {
      "Domestic": 113.3801,
      "Transport": 99.7013,
      "Industrial, Commercial and other": 111.2524
     },
     "all_fuels_ktoe": 324.3338
    },
    "2010": {
     "electricity_consumption_mwh": 997933.227,
     "fuels_ktoe": {
      "Coal": 4.2716,
      "Manufactured fuels": 0.8251,
      "Petroleum": 110.0315,
      "Gas": 122.5887,
      "Electricity": 85.8068,
      "Bioenergy and wastes": 4.7412
     },
     "sector_ktoe": {
      "Domestic": 113.6978,
      "Transport": 99.3158,
      "Industrial, Commercial and other": 115.2514
     },
     "all_fuels_ktoe": 328.265
    },
    "2011": {
     "electricity_consumption_mwh": 1009262.578,
     "fuels_ktoe": {
      "Coal": 3.6105,
      "Manufactured fuels": 0.6219,
      "Petroleum": 108.9577,
      "Gas": 112.0256,
      "Electricity": 86.781,
      "Bioenergy and wastes": 4.4732
     },
     "sector_ktoe": {
      "Domestic": 106.5666,
      "Transport": 97.9394,
      "Industrial, Commercial and other": 111.9637
     },
     "all_fuels_ktoe": 316.4698
    },
    "2012": {
     "electricity_consumption_mwh": 1003122.149,
     "fuels_ktoe": {
      "Coal": 3.6013,
      "Manufactured fuels": 0.7877,
      "Petroleum": 108.6672,
      "Gas": 110.916,
      "Electricity": 86.253,
      "Bioenergy and wastes": 4.5034
     },
     "sector_ktoe": {
      "Domestic": 106.4348,
      "Transport": 100.2445,
      "Industrial, Commercial and other": 108.0493
     },
     "all_fuels_ktoe": 314.7286
    },
    "2013": {
     "electricity_consumption_mwh": 996198.107,
     "fuels_ktoe": {
      "Coal": 4.8075,
      "Manufactured fuels": 1.133,
      "Petroleum": 107.508,
      "Gas": 108.6578,
      "Electricity": 85.6576,
      "Bioenergy and wastes": 4.8515
     },
     "sector_ktoe": {
      "Domestic": 103.7003,
      "Transport": 98.722,
      "Industrial, Commercial and other": 110.1931
     },
     "all_fuels_ktoe": 312.6154
    },
    "2014": {
     "electricity_consumption_mwh": 990033.622,
     "fuels_ktoe": {
      "Coal": 4.6388,
      "Manufactured fuels": 0.8069,
      "Petroleum": 108.5054,
      "Gas": 107.1293,
      "Electricity": 85.1276,
      "Bioenergy and wastes": 5.4497
     },
     "sector_ktoe": {
      "Domestic": 103.3253,
      "Transport": 98.6456,
      "Industrial, Commercial and other": 109.6867
     },
     "all_fuels_ktoe": 311.6577
    },
    "2015": {
     "electricity_consumption_mwh": 960038.452,
     "fuels_ktoe": {
      "Coal": 3.5315,
      "Manufactured fuels": 0.6339,
      "Petroleum": 110.9779,
      "Gas": 106.7377,
      "Electricity": 82.5484,
      "Bioenergy and wastes": 5.0251
     },
     "sector_ktoe": {
      "Domestic": 102.1204,
      "Transport": 99.8938,
      "Industrial, Commercial and other": 107.4403
     },
     "all_fuels_ktoe": 309.4545
    },
    "2016": {
     "electricity_consumption_mwh": 918881.104,
     "fuels_ktoe": {
      "Coal": 3.5569,
      "Manufactured fuels": 0.6234,
      "Petroleum": 110.5855,
      "Gas": 107.1275,
      "Electricity": 79.0096,
      "Bioenergy and wastes": 5.748
     },
     "sector_ktoe": {
      "Domestic": 101.2956,
      "Transport": 101.0684,
      "Industrial, Commercial and other": 104.2869
     },
     "all_fuels_ktoe": 306.6509
    },
    "2017": {
     "electricity_consumption_mwh": 889882.385,
     "fuels_ktoe": {
      "Coal": 3.488,
      "Manufactured fuels": 0.6864,
      "Petroleum": 105.9026,
      "Gas": 110.3729,
      "Electricity": 76.5161,
      "Bioenergy and wastes": 6.463
     },
     "sector_ktoe": {
      "Domestic": 103.1872,
      "Transport": 100.6412,
      "Industrial, Commercial and other": 99.6005
     },
     "all_fuels_ktoe": 303.429
    },
    "2018": {
     "electricity_consumption_mwh": 909638.367,
     "fuels_ktoe": {
      "Coal": 3.7693,
      "Manufactured fuels": 0.6974,
      "Petroleum": 103.6066,
      "Gas": 108.6885,
      "Electricity": 78.2148,
      "Bioenergy and wastes": 8.9347
     },
     "sector_ktoe": {
      "Domestic": 102.2273,
      "Transport": 96.7969,
      "Industrial, Commercial and other": 104.8872
     },
     "all_fuels_ktoe": 303.9114
    },
    "2019": {
     "electricity_consumption_mwh": 882868.774,
     "fuels_ktoe": {
      "Coal": 3.1657,
      "Manufactured fuels": 0.674,
      "Petroleum": 102.6815,
      "Gas": 110.2428,
      "Electricity": 75.9131,
      "Bioenergy and wastes": 9.9605
     },
     "sector_ktoe": {
      "Domestic": 103.1593,
      "Transport": 97.0574,
      "Industrial, Commercial and other": 102.4209
     },
     "all_fuels_ktoe": 302.6376
    },
    "2020": {
     "electricity_consumption_mwh": 775067.871,
     "fuels_ktoe": {
      "Coal": 2.7961,
      "Manufactured fuels": 0.6165,
      "Petroleum": 81.9462,
      "Gas": 126.7949,
      "Electricity": 66.6438,
      "Bioenergy and wastes": 11.0375
     },
     "sector_ktoe": {
      "Domestic": 105.9341,
      "Transport": 75.5893,
      "Industrial, Commercial and other": 108.3117
     },
     "all_fuels_ktoe": 289.8351
    },
    "2021": {
     "electricity_consumption_mwh": 772787.048,
     "fuels_ktoe": {
      "Coal": 2.0429,
      "Manufactured fuels": 0.595,
      "Petroleum": 88.4017,
      "Gas": 119.4048,
      "Electricity": 66.4477,
      "Bioenergy and wastes": 10.333
     },
     "sector_ktoe": {
      "Domestic": 100.4378,
      "Transport": 81.1843,
      "Industrial, Commercial and other": 105.6029
     },
     "all_fuels_ktoe": 287.225
    },
    "2022": {
     "electricity_consumption_mwh": 750785.4,
     "fuels_ktoe": {
      "Coal": 1.721,
      "Manufactured fuels": 0.7177,
      "Petroleum": 93.6115,
      "Gas": 106.8223,
      "Electricity": 64.5559,
      "Bioenergy and wastes": 11.4689
     },
     "sector_ktoe": {
      "Domestic": 89.9853,
      "Transport": 88.7291,
      "Industrial, Commercial and other": 100.1829
     },
     "all_fuels_ktoe": 278.8973
    },
    "2023": {
     "electricity_consumption_mwh": 747333.008,
     "fuels_ktoe": {
      "Coal": 1.4318,
      "Manufactured fuels": 0.6859,
      "Petroleum": 90.2066,
      "Gas": 103.5818,
      "Electricity": 64.2591,
      "Bioenergy and wastes": 12.541
     },
     "sector_ktoe": {
      "Domestic": 91.4868,
      "Transport": 86.0134,
      "Industrial, Commercial and other": 95.2061
     },
     "all_fuels_ktoe": 272.7062
    },
    "2024": {
     "electricity_consumption_mwh": 736084.778,
     "fuels_ktoe": {
      "Coal": 0.4543,
      "Manufactured fuels": 0.6922,
      "Petroleum": 89.5198,
      "Gas": 102.0473,
      "Electricity": 63.2919,
      "Bioenergy and wastes": 10.7687
     },
     "sector_ktoe": {
      "Domestic": 90.8101,
      "Transport": 82.8598,
      "Industrial, Commercial and other": 93.1042
     },
     "all_fuels_ktoe": 266.7742
    }
   }
  },
  "southampton": {
   "name": "Southampton",
   "generation": {
    "2014": {
     "total_mwh": 13576.3,
     "by_technology_mwh": {
      "Solar": 6245.3,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 7331.0,
      "Other": 0.0
     }
    },
    "2015": {
     "total_mwh": 15393.3,
     "by_technology_mwh": {
      "Solar": 7539.3,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 7854.0,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 15282.17,
     "by_technology_mwh": {
      "Solar": 8165.17,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 7117.0,
      "Other": 0.0
     }
    },
    "2017": {
     "total_mwh": 15149.86,
     "by_technology_mwh": {
      "Solar": 8537.86,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 6612.0,
      "Other": 0.0
     }
    },
    "2018": {
     "total_mwh": 15138.87,
     "by_technology_mwh": {
      "Solar": 9709.87,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 5429.0,
      "Other": 0.0
     }
    },
    "2019": {
     "total_mwh": 10344.19,
     "by_technology_mwh": {
      "Solar": 10344.19,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 1.1
      }
     }
    },
    "2020": {
     "total_mwh": 8237.72,
     "by_technology_mwh": {
      "Solar": 8237.72,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 1.1
      }
     }
    },
    "2021": {
     "total_mwh": 9792.86,
     "by_technology_mwh": {
      "Solar": 9792.86,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 1.1
      }
     }
    },
    "2022": {
     "total_mwh": 12542.87,
     "by_technology_mwh": {
      "Solar": 12542.87,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 1.1
      }
     }
    },
    "2023": {
     "total_mwh": 12117.81,
     "by_technology_mwh": {
      "Solar": 12117.81,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 1.1
      }
     }
    },
    "2024": {
     "total_mwh": 13646.35,
     "by_technology_mwh": {
      "Solar": 13646.35,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 1.1
      }
     }
    },
    "2025": {
     "total_mwh": 18779.28,
     "by_technology_mwh": {
      "Solar": 18779.28,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 1.1
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 1252225.36,
     "fuels_ktoe": {
      "Coal": 1.9645,
      "Manufactured fuels": 0.8695,
      "Petroleum": 130.1233,
      "Gas": 176.216,
      "Electricity": 107.672,
      "Bioenergy and wastes": 2.6871
     },
     "sector_ktoe": {
      "Domestic": 152.5004,
      "Transport": 101.9892,
      "Industrial, Commercial and other": 165.0428
     },
     "all_fuels_ktoe": 419.5324
    },
    "2006": {
     "electricity_consumption_mwh": 1201064.99,
     "fuels_ktoe": {
      "Coal": 1.7245,
      "Manufactured fuels": 0.8359,
      "Petroleum": 135.3256,
      "Gas": 161.55,
      "Electricity": 103.273,
      "Bioenergy and wastes": 3.2137
     },
     "sector_ktoe": {
      "Domestic": 147.0673,
      "Transport": 101.7267,
      "Industrial, Commercial and other": 157.1277
     },
     "all_fuels_ktoe": 405.9218
    },
    "2007": {
     "electricity_consumption_mwh": 1124481.44,
     "fuels_ktoe": {
      "Coal": 1.7548,
      "Manufactured fuels": 0.7835,
      "Petroleum": 129.8151,
      "Gas": 158.945,
      "Electricity": 96.688,
      "Bioenergy and wastes": 2.9576
     },
     "sector_ktoe": {
      "Domestic": 142.7822,
      "Transport": 102.0787,
      "Industrial, Commercial and other": 146.0831
     },
     "all_fuels_ktoe": 390.9441
    },
    "2008": {
     "electricity_consumption_mwh": 1144008.21,
     "fuels_ktoe": {
      "Coal": 1.9882,
      "Manufactured fuels": 0.8904,
      "Petroleum": 119.2426,
      "Gas": 147.82,
      "Electricity": 98.367,
      "Bioenergy and wastes": 3.729
     },
     "sector_ktoe": {
      "Domestic": 138.5773,
      "Transport": 98.439,
      "Industrial, Commercial and other": 135.0199
     },
     "all_fuels_ktoe": 372.0362
    },
    "2009": {
     "electricity_consumption_mwh": 1083759.195,
     "fuels_ktoe": {
      "Coal": 2.1306,
      "Manufactured fuels": 0.6031,
      "Petroleum": 116.3341,
      "Gas": 141.6118,
      "Electricity": 93.1865,
      "Bioenergy and wastes": 4.0123
     },
     "sector_ktoe": {
      "Domestic": 128.6753,
      "Transport": 95.8172,
      "Industrial, Commercial and other": 133.3858
     },
     "all_fuels_ktoe": 357.8783
    },
    "2010": {
     "electricity_consumption_mwh": 1045190.985,
     "fuels_ktoe": {
      "Coal": 2.313,
      "Manufactured fuels": 0.7065,
      "Petroleum": 114.4073,
      "Gas": 138.0802,
      "Electricity": 89.8702,
      "Bioenergy and wastes": 4.7433
     },
     "sector_ktoe": {
      "Domestic": 127.3209,
      "Transport": 94.2196,
      "Industrial, Commercial and other": 128.5802
     },
     "all_fuels_ktoe": 350.1206
    },
    "2011": {
     "electricity_consumption_mwh": 1014364.917,
     "fuels_ktoe": {
      "Coal": 2.2243,
      "Manufactured fuels": 0.6312,
      "Petroleum": 113.006,
      "Gas": 128.7022,
      "Electricity": 87.2197,
      "Bioenergy and wastes": 4.5396
     },
     "sector_ktoe": {
      "Domestic": 119.8253,
      "Transport": 93.7581,
      "Industrial, Commercial and other": 122.7395
     },
     "all_fuels_ktoe": 336.3229
    },
    "2012": {
     "electricity_consumption_mwh": 1022272.093,
     "fuels_ktoe": {
      "Coal": 2.1809,
      "Manufactured fuels": 0.6803,
      "Petroleum": 112.3268,
      "Gas": 130.3413,
      "Electricity": 87.8996,
      "Bioenergy and wastes": 4.5828
     },
     "sector_ktoe": {
      "Domestic": 119.0345,
      "Transport": 94.3789,
      "Industrial, Commercial and other": 124.5982
     },
     "all_fuels_ktoe": 338.0116
    },
    "2013": {
     "electricity_consumption_mwh": 979253.345,
     "fuels_ktoe": {
      "Coal": 2.3869,
      "Manufactured fuels": 0.7824,
      "Petroleum": 109.5527,
      "Gas": 118.4361,
      "Electricity": 84.2006,
      "Bioenergy and wastes": 4.9746
     },
     "sector_ktoe": {
      "Domestic": 116.0925,
      "Transport": 92.8653,
      "Industrial, Commercial and other": 111.3755
     },
     "all_fuels_ktoe": 320.3333
    },
    "2014": {
     "electricity_consumption_mwh": 978953.851,
     "fuels_ktoe": {
      "Coal": 2.2349,
      "Manufactured fuels": 0.689,
      "Petroleum": 113.3668,
      "Gas": 119.7491,
      "Electricity": 84.1749,
      "Bioenergy and wastes": 5.2529
     },
     "sector_ktoe": {
      "Domestic": 115.8798,
      "Transport": 93.3748,
      "Industrial, Commercial and other": 116.2129
     },
     "all_fuels_ktoe": 325.4675
    },
    "2015": {
     "electricity_consumption_mwh": 952194.824,
     "fuels_ktoe": {
      "Coal": 1.7762,
      "Manufactured fuels": 0.6073,
      "Petroleum": 112.9335,
      "Gas": 121.6745,
      "Electricity": 81.874,
      "Bioenergy and wastes": 4.9497
     },
     "sector_ktoe": {
      "Domestic": 114.3433,
      "Transport": 93.9118,
      "Industrial, Commercial and other": 115.56
     },
     "all_fuels_ktoe": 323.8152
    },
    "2016": {
     "electricity_consumption_mwh": 908001.709,
     "fuels_ktoe": {
      "Coal": 1.8427,
      "Manufactured fuels": 0.596,
      "Petroleum": 109.8781,
      "Gas": 119.8138,
      "Electricity": 78.0741,
      "Bioenergy and wastes": 5.314
     },
     "sector_ktoe": {
      "Domestic": 113.7258,
      "Transport": 93.9072,
      "Industrial, Commercial and other": 107.8857
     },
     "all_fuels_ktoe": 315.5188
    },
    "2017": {
     "electricity_consumption_mwh": 919505.798,
     "fuels_ktoe": {
      "Coal": 1.6802,
      "Manufactured fuels": 0.6596,
      "Petroleum": 107.7982,
      "Gas": 120.3124,
      "Electricity": 79.0633,
      "Bioenergy and wastes": 5.4007
     },
     "sector_ktoe": {
      "Domestic": 115.1483,
      "Transport": 93.3157,
      "Industrial, Commercial and other": 106.4503
     },
     "all_fuels_ktoe": 314.9143
    },
    "2018": {
     "electricity_consumption_mwh": 927242.371,
     "fuels_ktoe": {
      "Coal": 1.5114,
      "Manufactured fuels": 0.6613,
      "Petroleum": 106.0653,
      "Gas": 120.6953,
      "Electricity": 79.7285,
      "Bioenergy and wastes": 6.5659
     },
     "sector_ktoe": {
      "Domestic": 114.6201,
      "Transport": 90.9924,
      "Industrial, Commercial and other": 109.6153
     },
     "all_fuels_ktoe": 315.2278
    },
    "2019": {
     "electricity_consumption_mwh": 887284.607,
     "fuels_ktoe": {
      "Coal": 1.4057,
      "Manufactured fuels": 0.6304,
      "Petroleum": 101.1898,
      "Gas": 123.3568,
      "Electricity": 76.2927,
      "Bioenergy and wastes": 7.5432
     },
     "sector_ktoe": {
      "Domestic": 115.1447,
      "Transport": 88.9424,
      "Industrial, Commercial and other": 106.3316
     },
     "all_fuels_ktoe": 310.4187
    },
    "2020": {
     "electricity_consumption_mwh": 823779.419,
     "fuels_ktoe": {
      "Coal": 1.3235,
      "Manufactured fuels": 0.5751,
      "Petroleum": 80.1374,
      "Gas": 122.9699,
      "Electricity": 70.8323,
      "Bioenergy and wastes": 7.497
     },
     "sector_ktoe": {
      "Domestic": 118.7989,
      "Transport": 70.1836,
      "Industrial, Commercial and other": 94.3527
     },
     "all_fuels_ktoe": 283.3352
    },
    "2021": {
     "electricity_consumption_mwh": 828272.095,
     "fuels_ktoe": {
      "Coal": 1.2641,
      "Manufactured fuels": 0.5546,
      "Petroleum": 80.9907,
      "Gas": 120.0347,
      "Electricity": 71.2186,
      "Bioenergy and wastes": 7.2633
     },
     "sector_ktoe": {
      "Domestic": 113.3538,
      "Transport": 69.5895,
      "Industrial, Commercial and other": 98.3827
     },
     "all_fuels_ktoe": 281.326
    },
    "2022": {
     "electricity_consumption_mwh": 805185.303,
     "fuels_ktoe": {
      "Coal": 1.1433,
      "Manufactured fuels": 0.674,
      "Petroleum": 82.7657,
      "Gas": 111.3679,
      "Electricity": 69.2335,
      "Bioenergy and wastes": 8.4269
     },
     "sector_ktoe": {
      "Domestic": 102.9389,
      "Transport": 73.8423,
      "Industrial, Commercial and other": 96.83
     },
     "all_fuels_ktoe": 273.6112
    },
    "2023": {
     "electricity_consumption_mwh": 820469.299,
     "fuels_ktoe": {
      "Coal": 0.7565,
      "Manufactured fuels": 0.6444,
      "Petroleum": 82.0756,
      "Gas": 110.5205,
      "Electricity": 70.5477,
      "Bioenergy and wastes": 9.2464
     },
     "sector_ktoe": {
      "Domestic": 103.7723,
      "Transport": 72.9904,
      "Industrial, Commercial and other": 97.0283
     },
     "all_fuels_ktoe": 273.7909
    },
    "2024": {
     "electricity_consumption_mwh": 832058.655,
     "fuels_ktoe": {
      "Coal": 0.2576,
      "Manufactured fuels": 0.6478,
      "Petroleum": 83.6175,
      "Gas": 104.4514,
      "Electricity": 71.5442,
      "Bioenergy and wastes": 8.687
     },
     "sector_ktoe": {
      "Domestic": 103.2498,
      "Transport": 72.6349,
      "Industrial, Commercial and other": 93.3208
     },
     "all_fuels_ktoe": 269.2055
    }
   }
  },
  "hampshire": {
   "name": "Hampshire",
   "generation": {
    "2014": {
     "total_mwh": 292271.81,
     "by_technology_mwh": {
      "Solar": 164794.23,
      "Wind": 3369.13,
      "Hydro": 37.9,
      "Bioenergy & waste": 124070.56,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 25.5
      }
     }
    },
    "2015": {
     "total_mwh": 490830.26,
     "by_technology_mwh": {
      "Solar": 261943.26,
      "Wind": 2994.29,
      "Hydro": 41.83,
      "Bioenergy & waste": 225850.86,
      "Other": 0.02
     }
    },
    "2016": {
     "total_mwh": 513149.76,
     "by_technology_mwh": {
      "Solar": 398289.55,
      "Wind": 159.16,
      "Hydro": 86.36,
      "Bioenergy & waste": 114614.7,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.01
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 26.0,
       "Plant Biomass": 2.25
      }
     }
    },
    "2017": {
     "total_mwh": 544942.51,
     "by_technology_mwh": {
      "Solar": 432566.37,
      "Wind": 177.89,
      "Hydro": 118.57,
      "Bioenergy & waste": 112079.69,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.01
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 26.0,
       "Plant Biomass": 2.25
      }
     }
    },
    "2018": {
     "total_mwh": 601580.69,
     "by_technology_mwh": {
      "Solar": 481798.89,
      "Wind": 1953.4,
      "Hydro": 125.6,
      "Bioenergy & waste": 117702.8,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 26.0
      }
     }
    },
    "2019": {
     "total_mwh": 545139.32,
     "by_technology_mwh": {
      "Solar": 476033.25,
      "Wind": 47.83,
      "Hydro": 135.12,
      "Bioenergy & waste": 68923.1,
      "Other": 0.02
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 5.23,
       "Landfill Gas": 4.48,
       "Municipal Solid Waste": 26.0,
       "Plant Biomass": 2.65,
       "Anaerobic Digestion": 0.01
      }
     }
    },
    "2020": {
     "total_mwh": 555512.84,
     "by_technology_mwh": {
      "Solar": 487390.77,
      "Wind": 53.43,
      "Hydro": 147.13,
      "Bioenergy & waste": 67921.5,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 5.23,
       "Landfill Gas": 4.48,
       "Municipal Solid Waste": 26.0,
       "Plant Biomass": 2.65,
       "Anaerobic Digestion": 0.01
      }
     }
    },
    "2021": {
     "total_mwh": 517694.58,
     "by_technology_mwh": {
      "Solar": 447845.09,
      "Wind": 43.18,
      "Hydro": 118.79,
      "Bioenergy & waste": 69687.53,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 5.23,
       "Landfill Gas": 4.48,
       "Municipal Solid Waste": 26.0,
       "Plant Biomass": 2.65,
       "Anaerobic Digestion": 3.01
      }
     }
    },
    "2022": {
     "total_mwh": 565059.3,
     "by_technology_mwh": {
      "Solar": 498654.71,
      "Wind": 33.11,
      "Hydro": 85.24,
      "Bioenergy & waste": 66286.23,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 5.23,
       "Landfill Gas": 4.48,
       "Municipal Solid Waste": 24.0,
       "Plant Biomass": 2.65,
       "Anaerobic Digestion": 3.01
      }
     }
    },
    "2023": {
     "total_mwh": 631750.82,
     "by_technology_mwh": {
      "Solar": 558679.43,
      "Wind": 36.72,
      "Hydro": 97.55,
      "Bioenergy & waste": 72937.14,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 5.23,
       "Landfill Gas": 3.88,
       "Municipal Solid Waste": 24.0,
       "Plant Biomass": 2.65,
       "Anaerobic Digestion": 3.01
      }
     }
    },
    "2024": {
     "total_mwh": 644133.04,
     "by_technology_mwh": {
      "Solar": 575852.77,
      "Wind": 33.0,
      "Hydro": 83.27,
      "Bioenergy & waste": 68164.01,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 5.23,
       "Landfill Gas": 4.48,
       "Municipal Solid Waste": 24.0,
       "Plant Biomass": 2.65,
       "Anaerobic Digestion": 3.01
      }
     }
    },
    "2025": {
     "total_mwh": 770330.6,
     "by_technology_mwh": {
      "Solar": 702397.04,
      "Wind": 37.12,
      "Hydro": 143.88,
      "Bioenergy & waste": 67752.56,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.08
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 5.23,
       "Landfill Gas": 4.48,
       "Municipal Solid Waste": 24.0,
       "Plant Biomass": 2.65,
       "Anaerobic Digestion": 3.01
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 6300168.71,
     "fuels_ktoe": {
      "Coal": 22.0857,
      "Manufactured fuels": 213.9673,
      "Petroleum": 2568.0659,
      "Gas": 1027.732,
      "Electricity": 541.717,
      "Bioenergy and wastes": 25.4029
     },
     "sector_ktoe": {
      "Domestic": 1043.0068,
      "Transport": 1139.7693,
      "Industrial, Commercial and other": 2216.1947
     },
     "all_fuels_ktoe": 4398.9709
    },
    "2006": {
     "electricity_consumption_mwh": 6209443.08,
     "fuels_ktoe": {
      "Coal": 20.2378,
      "Manufactured fuels": 202.4194,
      "Petroleum": 2431.7062,
      "Gas": 963.157,
      "Electricity": 533.916,
      "Bioenergy and wastes": 32.4563
     },
     "sector_ktoe": {
      "Domestic": 1034.2328,
      "Transport": 1158.8484,
      "Industrial, Commercial and other": 1990.8094
     },
     "all_fuels_ktoe": 4183.8906
    },
    "2007": {
     "electricity_consumption_mwh": 6073814.02,
     "fuels_ktoe": {
      "Coal": 20.2713,
      "Manufactured fuels": 211.8111,
      "Petroleum": 2405.8716,
      "Gas": 940.928,
      "Electricity": 522.254,
      "Bioenergy and wastes": 31.8138
     },
     "sector_ktoe": {
      "Domestic": 1008.4489,
      "Transport": 1169.9071,
      "Industrial, Commercial and other": 1954.5927
     },
     "all_fuels_ktoe": 4132.9487
    },
    "2008": {
     "electricity_consumption_mwh": 6088851.61,
     "fuels_ktoe": {
      "Coal": 22.5607,
      "Manufactured fuels": 224.1368,
      "Petroleum": 2173.4532,
      "Gas": 894.362,
      "Electricity": 523.547,
      "Bioenergy and wastes": 43.7192
     },
     "sector_ktoe": {
      "Domestic": 979.7903,
      "Transport": 1154.5402,
      "Industrial, Commercial and other": 1747.4494
     },
     "all_fuels_ktoe": 3881.7799
    },
    "2009": {
     "electricity_consumption_mwh": 5978516.091,
     "fuels_ktoe": {
      "Coal": 24.1702,
      "Manufactured fuels": 203.5006,
      "Petroleum": 2314.7534,
      "Gas": 813.7315,
      "Electricity": 514.0599,
      "Bioenergy and wastes": 47.3033
     },
     "sector_ktoe": {
      "Domestic": 919.3626,
      "Transport": 1128.8168,
      "Industrial, Commercial and other": 1869.3404
     },
     "all_fuels_ktoe": 3917.5198
    },
    "2010": {
     "electricity_consumption_mwh": 5958208.928,
     "fuels_ktoe": {
      "Coal": 27.4245,
      "Manufactured fuels": 213.6107,
      "Petroleum": 2272.1576,
      "Gas": 810.3552,
      "Electricity": 512.3138,
      "Bioenergy and wastes": 55.4565
     },
     "sector_ktoe": {
      "Domestic": 927.4578,
      "Transport": 1119.0484,
      "Industrial, Commercial and other": 1844.8121
     },
     "all_fuels_ktoe": 3891.3183
    },
    "2011": {
     "electricity_consumption_mwh": 5825542.361,
     "fuels_ktoe": {
      "Coal": 27.151,
      "Manufactured fuels": 315.4655,
      "Petroleum": 2064.1897,
      "Gas": 765.4849,
      "Electricity": 500.9065,
      "Bioenergy and wastes": 53.2152
     },
     "sector_ktoe": {
      "Domestic": 877.6986,
      "Transport": 1105.2018,
      "Industrial, Commercial and other": 1743.5124
     },
     "all_fuels_ktoe": 3726.4128
    },
    "2012": {
     "electricity_consumption_mwh": 5759468.904,
     "fuels_ktoe": {
      "Coal": 27.2413,
      "Manufactured fuels": 261.5008,
      "Petroleum": 2061.7012,
      "Gas": 765.9403,
      "Electricity": 495.2252,
      "Bioenergy and wastes": 52.3535
     },
     "sector_ktoe": {
      "Domestic": 881.3453,
      "Transport": 1099.6346,
      "Industrial, Commercial and other": 1682.9824
     },
     "all_fuels_ktoe": 3663.9622
    },
    "2013": {
     "electricity_consumption_mwh": 5711686.542,
     "fuels_ktoe": {
      "Coal": 29.9987,
      "Manufactured fuels": 230.8914,
      "Petroleum": 2157.841,
      "Gas": 754.5748,
      "Electricity": 491.1166,
      "Bioenergy and wastes": 57.4125
     },
     "sector_ktoe": {
      "Domestic": 868.6602,
      "Transport": 1097.2785,
      "Industrial, Commercial and other": 1755.8963
     },
     "all_fuels_ktoe": 3721.835
    },
    "2014": {
     "electricity_consumption_mwh": 5767403.915,
     "fuels_ktoe": {
      "Coal": 26.7762,
      "Manufactured fuels": 222.8492,
      "Petroleum": 2117.9565,
      "Gas": 753.3377,
      "Electricity": 495.9075,
      "Bioenergy and wastes": 63.1209
     },
     "sector_ktoe": {
      "Domestic": 862.9011,
      "Transport": 1122.5449,
      "Industrial, Commercial and other": 1694.5019
     },
     "all_fuels_ktoe": 3679.9479
    },
    "2015": {
     "electricity_consumption_mwh": 5716956.329,
     "fuels_ktoe": {
      "Coal": 21.5642,
      "Manufactured fuels": 214.6343,
      "Petroleum": 2167.3912,
      "Gas": 741.6173,
      "Electricity": 491.5698,
      "Bioenergy and wastes": 59.06
     },
     "sector_ktoe": {
      "Domestic": 857.8278,
      "Transport": 1145.7109,
      "Industrial, Commercial and other": 1692.298
     },
     "all_fuels_ktoe": 3695.8368
    },
    "2016": {
     "electricity_consumption_mwh": 5559574.89,
     "fuels_ktoe": {
      "Coal": 21.1354,
      "Manufactured fuels": 209.1847,
      "Petroleum": 2151.6268,
      "Gas": 735.3911,
      "Electricity": 478.0374,
      "Bioenergy and wastes": 64.8822
     },
     "sector_ktoe": {
      "Domestic": 858.4078,
      "Transport": 1163.2051,
      "Industrial, Commercial and other": 1638.6448
     },
     "all_fuels_ktoe": 3660.2577
    },
    "2017": {
     "electricity_consumption_mwh": 5610139.404,
     "fuels_ktoe": {
      "Coal": 18.4551,
      "Manufactured fuels": 208.1056,
      "Petroleum": 2148.3603,
      "Gas": 733.8589,
      "Electricity": 482.3852,
      "Bioenergy and wastes": 66.4977
     },
     "sector_ktoe": {
      "Domestic": 865.068,
      "Transport": 1169.1059,
      "Industrial, Commercial and other": 1623.4889
     },
     "all_fuels_ktoe": 3657.6628
    },
    "2018": {
     "electricity_consumption_mwh": 5586340.485,
     "fuels_ktoe": {
      "Coal": 16.8184,
      "Manufactured fuels": 168.4689,
      "Petroleum": 2147.9222,
      "Gas": 772.391,
      "Electricity": 480.3388,
      "Bioenergy and wastes": 83.2541
     },
     "sector_ktoe": {
      "Domestic": 868.3835,
      "Transport": 1150.9235,
      "Industrial, Commercial and other": 1649.8864
     },
     "all_fuels_ktoe": 3669.1935
    },
    "2019": {
     "electricity_consumption_mwh": 5523991.028,
     "fuels_ktoe": {
      "Coal": 13.6174,
      "Manufactured fuels": 223.8316,
      "Petroleum": 2086.5671,
      "Gas": 760.3385,
      "Electricity": 474.9777,
      "Bioenergy and wastes": 96.2281
     },
     "sector_ktoe": {
      "Domestic": 875.0451,
      "Transport": 1145.869,
      "Industrial, Commercial and other": 1634.6464
     },
     "all_fuels_ktoe": 3655.5606
    },
    "2020": {
     "electricity_consumption_mwh": 5344825.195,
     "fuels_ktoe": {
      "Coal": 12.7266,
      "Manufactured fuels": 188.5866,
      "Petroleum": 1717.2358,
      "Gas": 777.3913,
      "Electricity": 459.5722,
      "Bioenergy and wastes": 94.6162
     },
     "sector_ktoe": {
      "Domestic": 899.8735,
      "Transport": 898.6246,
      "Industrial, Commercial and other": 1451.6307
     },
     "all_fuels_ktoe": 3250.1288
    },
    "2021": {
     "electricity_consumption_mwh": 5302484.726,
     "fuels_ktoe": {
      "Coal": 13.0752,
      "Manufactured fuels": 186.3085,
      "Petroleum": 1896.776,
      "Gas": 744.9596,
      "Electricity": 455.9316,
      "Bioenergy and wastes": 94.1668
     },
     "sector_ktoe": {
      "Domestic": 860.0056,
      "Transport": 986.7052,
      "Industrial, Commercial and other": 1544.5069
     },
     "all_fuels_ktoe": 3391.2177
    },
    "2022": {
     "electricity_consumption_mwh": 5068233.063,
     "fuels_ktoe": {
      "Coal": 11.8537,
      "Manufactured fuels": 198.2453,
      "Petroleum": 2005.4007,
      "Gas": 653.8601,
      "Electricity": 435.7896,
      "Bioenergy and wastes": 107.9329
     },
     "sector_ktoe": {
      "Domestic": 766.6584,
      "Transport": 1041.1097,
      "Industrial, Commercial and other": 1605.3143
     },
     "all_fuels_ktoe": 3413.0824
    },
    "2023": {
     "electricity_consumption_mwh": 5049081.635,
     "fuels_ktoe": {
      "Coal": 8.3763,
      "Manufactured fuels": 192.3086,
      "Petroleum": 1964.9779,
      "Gas": 644.4435,
      "Electricity": 434.1429,
      "Bioenergy and wastes": 117.9807
     },
     "sector_ktoe": {
      "Domestic": 779.8471,
      "Transport": 1038.445,
      "Industrial, Commercial and other": 1543.9379
     },
     "all_fuels_ktoe": 3362.23
    },
    "2024": {
     "electricity_consumption_mwh": 5048908.783,
     "fuels_ktoe": {
      "Coal": 4.1296,
      "Manufactured fuels": 175.313,
      "Petroleum": 1994.9451,
      "Gas": 641.977,
      "Electricity": 434.128,
      "Bioenergy and wastes": 117.6275
     },
     "sector_ktoe": {
      "Domestic": 785.9216,
      "Transport": 1027.1,
      "Industrial, Commercial and other": 1555.0986
     },
     "all_fuels_ktoe": 3368.1202
    }
   }
  },
  "winchester": {
   "name": "Winchester",
   "generation": {
    "2014": {
     "total_mwh": 23594.85,
     "by_technology_mwh": {
      "Solar": 23488.17,
      "Wind": 79.05,
      "Hydro": 27.64,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2015": {
     "total_mwh": 69453.37,
     "by_technology_mwh": {
      "Solar": 69331.15,
      "Wind": 90.13,
      "Hydro": 32.09,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 79966.55,
     "by_technology_mwh": {
      "Solar": 79818.29,
      "Wind": 71.62,
      "Hydro": 76.64,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2017": {
     "total_mwh": 86650.4,
     "by_technology_mwh": {
      "Solar": 85564.96,
      "Wind": 80.05,
      "Hydro": 107.05,
      "Bioenergy & waste": 898.34,
      "Other": 0.0
     }
    },
    "2018": {
     "total_mwh": 93678.45,
     "by_technology_mwh": {
      "Solar": 92064.68,
      "Wind": 75.17,
      "Hydro": 114.96,
      "Bioenergy & waste": 1423.63,
      "Other": 0.01
     }
    },
    "2019": {
     "total_mwh": 91813.22,
     "by_technology_mwh": {
      "Solar": 91678.1,
      "Wind": 0.0,
      "Hydro": 135.12,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.04
      },
      "Bioenergy & waste": {
       "Plant Biomass": 0.35
      }
     }
    },
    "2020": {
     "total_mwh": 89862.37,
     "by_technology_mwh": {
      "Solar": 89715.24,
      "Wind": 0.0,
      "Hydro": 147.13,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.04
      },
      "Bioenergy & waste": {
       "Plant Biomass": 0.35
      }
     }
    },
    "2021": {
     "total_mwh": 87324.12,
     "by_technology_mwh": {
      "Solar": 87205.33,
      "Wind": 0.0,
      "Hydro": 118.79,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.04
      },
      "Bioenergy & waste": {
       "Plant Biomass": 0.35
      }
     }
    },
    "2022": {
     "total_mwh": 95846.29,
     "by_technology_mwh": {
      "Solar": 95761.04,
      "Wind": 0.0,
      "Hydro": 85.24,
      "Bioenergy & waste": 0.0,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.04
      },
      "Bioenergy & waste": {
       "Plant Biomass": 0.35
      }
     }
    },
    "2023": {
     "total_mwh": 115053.73,
     "by_technology_mwh": {
      "Solar": 114956.18,
      "Wind": 0.0,
      "Hydro": 97.55,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.04
      },
      "Bioenergy & waste": {
       "Plant Biomass": 0.35
      }
     }
    },
    "2024": {
     "total_mwh": 117795.85,
     "by_technology_mwh": {
      "Solar": 117712.58,
      "Wind": 0.0,
      "Hydro": 83.27,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.04
      },
      "Bioenergy & waste": {
       "Plant Biomass": 0.35
      }
     }
    },
    "2025": {
     "total_mwh": 133361.02,
     "by_technology_mwh": {
      "Solar": 133217.14,
      "Wind": 0.0,
      "Hydro": 143.88,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.04
      },
      "Bioenergy & waste": {
       "Plant Biomass": 0.35
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 651547.49,
     "fuels_ktoe": {
      "Coal": 1.745,
      "Manufactured fuels": 0.7128,
      "Petroleum": 185.5045,
      "Gas": 95.329,
      "Electricity": 56.023,
      "Bioenergy and wastes": 2.4864
     },
     "sector_ktoe": {
      "Domestic": 95.1114,
      "Transport": 154.49,
      "Industrial, Commercial and other": 92.1993
     },
     "all_fuels_ktoe": 341.8007
    },
    "2006": {
     "electricity_consumption_mwh": 641894.59,
     "fuels_ktoe": {
      "Coal": 1.6359,
      "Manufactured fuels": 0.6935,
      "Petroleum": 186.7756,
      "Gas": 82.43,
      "Electricity": 55.193,
      "Bioenergy and wastes": 3.3978
     },
     "sector_ktoe": {
      "Domestic": 95.3335,
      "Transport": 156.372,
      "Industrial, Commercial and other": 78.4202
     },
     "all_fuels_ktoe": 330.1257
    },
    "2007": {
     "electricity_consumption_mwh": 640824.63,
     "fuels_ktoe": {
      "Coal": 1.5109,
      "Manufactured fuels": 0.6366,
      "Petroleum": 187.5387,
      "Gas": 79.754,
      "Electricity": 55.101,
      "Bioenergy and wastes": 3.4966
     },
     "sector_ktoe": {
      "Domestic": 91.6402,
      "Transport": 158.5648,
      "Industrial, Commercial and other": 77.833
     },
     "all_fuels_ktoe": 328.0379
    },
    "2008": {
     "electricity_consumption_mwh": 652722.12,
     "fuels_ktoe": {
      "Coal": 1.8439,
      "Manufactured fuels": 0.6985,
      "Petroleum": 183.9588,
      "Gas": 76.512,
      "Electricity": 56.124,
      "Bioenergy and wastes": 5.3781
     },
     "sector_ktoe": {
      "Domestic": 90.3105,
      "Transport": 157.7529,
      "Industrial, Commercial and other": 76.4529
     },
     "all_fuels_ktoe": 324.5163
    },
    "2009": {
     "electricity_consumption_mwh": 658831.527,
     "fuels_ktoe": {
      "Coal": 2.2043,
      "Manufactured fuels": 0.4566,
      "Petroleum": 177.6774,
      "Gas": 71.2234,
      "Electricity": 56.6493,
      "Bioenergy and wastes": 5.8797
     },
     "sector_ktoe": {
      "Domestic": 85.5223,
      "Transport": 153.3867,
      "Industrial, Commercial and other": 75.1808
     },
     "all_fuels_ktoe": 314.0898
    },
    "2010": {
     "electricity_consumption_mwh": 664138.429,
     "fuels_ktoe": {
      "Coal": 2.3681,
      "Manufactured fuels": 0.5658,
      "Petroleum": 177.5251,
      "Gas": 70.7993,
      "Electricity": 57.1056,
      "Bioenergy and wastes": 6.7998
     },
     "sector_ktoe": {
      "Domestic": 87.5417,
      "Transport": 151.1758,
      "Industrial, Commercial and other": 76.4462
     },
     "all_fuels_ktoe": 315.1638
    },
    "2011": {
     "electricity_consumption_mwh": 649373.109,
     "fuels_ktoe": {
      "Coal": 2.2377,
      "Manufactured fuels": 0.4743,
      "Petroleum": 173.08,
      "Gas": 67.0273,
      "Electricity": 55.836,
      "Bioenergy and wastes": 6.584
     },
     "sector_ktoe": {
      "Domestic": 82.2816,
      "Transport": 150.7265,
      "Industrial, Commercial and other": 72.2313
     },
     "all_fuels_ktoe": 305.2394
    },
    "2012": {
     "electricity_consumption_mwh": 647393.754,
     "fuels_ktoe": {
      "Coal": 2.4008,
      "Manufactured fuels": 0.5834,
      "Petroleum": 173.0164,
      "Gas": 68.2351,
      "Electricity": 55.6658,
      "Bioenergy and wastes": 6.2649
     },
     "sector_ktoe": {
      "Domestic": 82.689,
      "Transport": 148.7674,
      "Industrial, Commercial and other": 74.7103
     },
     "all_fuels_ktoe": 306.1666
    },
    "2013": {
     "electricity_consumption_mwh": 640020.452,
     "fuels_ktoe": {
      "Coal": 2.7353,
      "Manufactured fuels": 0.7433,
      "Petroleum": 173.2584,
      "Gas": 67.0188,
      "Electricity": 55.0319,
      "Bioenergy and wastes": 6.9488
     },
     "sector_ktoe": {
      "Domestic": 82.1924,
      "Transport": 149.5987,
      "Industrial, Commercial and other": 73.9453
     },
     "all_fuels_ktoe": 305.7365
    },
    "2014": {
     "electricity_consumption_mwh": 635927.909,
     "fuels_ktoe": {
      "Coal": 2.373,
      "Manufactured fuels": 0.5701,
      "Petroleum": 174.2954,
      "Gas": 68.617,
      "Electricity": 54.68,
      "Bioenergy and wastes": 7.8584
     },
     "sector_ktoe": {
      "Domestic": 81.3398,
      "Transport": 153.5282,
      "Industrial, Commercial and other": 73.5258
     },
     "all_fuels_ktoe": 308.3938
    },
    "2015": {
     "electricity_consumption_mwh": 617440.43,
     "fuels_ktoe": {
      "Coal": 1.9261,
      "Manufactured fuels": 0.5058,
      "Petroleum": 180.6444,
      "Gas": 66.2205,
      "Electricity": 53.0903,
      "Bioenergy and wastes": 7.1993
     },
     "sector_ktoe": {
      "Domestic": 81.0237,
      "Transport": 156.7577,
      "Industrial, Commercial and other": 71.8052
     },
     "all_fuels_ktoe": 309.5866
    },
    "2016": {
     "electricity_consumption_mwh": 593976.624,
     "fuels_ktoe": {
      "Coal": 1.8107,
      "Manufactured fuels": 0.4974,
      "Petroleum": 181.3128,
      "Gas": 66.3642,
      "Electricity": 51.0728,
      "Bioenergy and wastes": 8.0089
     },
     "sector_ktoe": {
      "Domestic": 81.3511,
      "Transport": 158.7181,
      "Industrial, Commercial and other": 68.9977
     },
     "all_fuels_ktoe": 309.0668
    },
    "2017": {
     "electricity_consumption_mwh": 597938.538,
     "fuels_ktoe": {
      "Coal": 1.4893,
      "Manufactured fuels": 0.5374,
      "Petroleum": 183.0728,
      "Gas": 67.1314,
      "Electricity": 51.4135,
      "Bioenergy and wastes": 8.1413
     },
     "sector_ktoe": {
      "Domestic": 81.8554,
      "Transport": 160.5214,
      "Industrial, Commercial and other": 69.4089
     },
     "all_fuels_ktoe": 311.7857
    },
    "2018": {
     "electricity_consumption_mwh": 595206.726,
     "fuels_ktoe": {
      "Coal": 1.3786,
      "Manufactured fuels": 0.5457,
      "Petroleum": 180.1911,
      "Gas": 70.4859,
      "Electricity": 51.1786,
      "Bioenergy and wastes": 10.2439
     },
     "sector_ktoe": {
      "Domestic": 82.2027,
      "Transport": 159.4055,
      "Industrial, Commercial and other": 72.4155
     },
     "all_fuels_ktoe": 314.0238
    },
    "2019": {
     "electricity_consumption_mwh": 584146.301,
     "fuels_ktoe": {
      "Coal": 1.1933,
      "Manufactured fuels": 0.5324,
      "Petroleum": 176.973,
      "Gas": 67.2132,
      "Electricity": 50.2275,
      "Bioenergy and wastes": 11.8216
     },
     "sector_ktoe": {
      "Domestic": 82.7739,
      "Transport": 157.912,
      "Industrial, Commercial and other": 67.2751
     },
     "all_fuels_ktoe": 307.961
    },
    "2020": {
     "electricity_consumption_mwh": 555838.562,
     "fuels_ktoe": {
      "Coal": 1.1273,
      "Manufactured fuels": 0.4858,
      "Petroleum": 143.4394,
      "Gas": 69.0996,
      "Electricity": 47.7935,
      "Bioenergy and wastes": 11.474
     },
     "sector_ktoe": {
      "Domestic": 85.8657,
      "Transport": 123.1385,
      "Industrial, Commercial and other": 64.4154
     },
     "all_fuels_ktoe": 273.4196
    },
    "2021": {
     "electricity_consumption_mwh": 559596.313,
     "fuels_ktoe": {
      "Coal": 1.1908,
      "Manufactured fuels": 0.4651,
      "Petroleum": 158.2219,
      "Gas": 66.8959,
      "Electricity": 48.1166,
      "Bioenergy and wastes": 11.1607
     },
     "sector_ktoe": {
      "Domestic": 83.079,
      "Transport": 136.7891,
      "Industrial, Commercial and other": 66.1829
     },
     "all_fuels_ktoe": 286.051
    },
    "2022": {
     "electricity_consumption_mwh": 549481.201,
     "fuels_ktoe": {
      "Coal": 1.1142,
      "Manufactured fuels": 0.5441,
      "Petroleum": 160.1341,
      "Gas": 61.5186,
      "Electricity": 47.2469,
      "Bioenergy and wastes": 13.4547
     },
     "sector_ktoe": {
      "Domestic": 74.5527,
      "Transport": 145.8063,
      "Industrial, Commercial and other": 63.6535
     },
     "all_fuels_ktoe": 284.0125
    },
    "2023": {
     "electricity_consumption_mwh": 555606.75,
     "fuels_ktoe": {
      "Coal": 0.8045,
      "Manufactured fuels": 0.5342,
      "Petroleum": 160.1911,
      "Gas": 61.9409,
      "Electricity": 47.7736,
      "Bioenergy and wastes": 14.5804
     },
     "sector_ktoe": {
      "Domestic": 75.9852,
      "Transport": 145.1695,
      "Industrial, Commercial and other": 64.67
     },
     "all_fuels_ktoe": 285.8247
    },
    "2024": {
     "electricity_consumption_mwh": 560248.718,
     "fuels_ktoe": {
      "Coal": 0.2944,
      "Manufactured fuels": 0.5585,
      "Petroleum": 164.7135,
      "Gas": 63.9255,
      "Electricity": 48.1727,
      "Bioenergy and wastes": 13.2009
     },
     "sector_ktoe": {
      "Domestic": 77.7394,
      "Transport": 145.4986,
      "Industrial, Commercial and other": 67.6274
     },
     "all_fuels_ktoe": 290.8654
    }
   }
  },
  "east-hampshire": {
   "name": "East Hampshire",
   "generation": {
    "2014": {
     "total_mwh": 10304.06,
     "by_technology_mwh": {
      "Solar": 10277.71,
      "Wind": 26.35,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2015": {
     "total_mwh": 24900.72,
     "by_technology_mwh": {
      "Solar": 24870.67,
      "Wind": 30.04,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.01
     }
    },
    "2016": {
     "total_mwh": 31500.32,
     "by_technology_mwh": {
      "Solar": 31476.45,
      "Wind": 23.87,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2017": {
     "total_mwh": 42292.75,
     "by_technology_mwh": {
      "Solar": 42266.07,
      "Wind": 26.68,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2018": {
     "total_mwh": 47207.89,
     "by_technology_mwh": {
      "Solar": 47182.83,
      "Wind": 25.06,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2019": {
     "total_mwh": 47640.08,
     "by_technology_mwh": {
      "Solar": 47640.08,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      }
     }
    },
    "2020": {
     "total_mwh": 46109.11,
     "by_technology_mwh": {
      "Solar": 46109.11,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      }
     }
    },
    "2021": {
     "total_mwh": 43616.26,
     "by_technology_mwh": {
      "Solar": 43616.26,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      }
     }
    },
    "2022": {
     "total_mwh": 50843.85,
     "by_technology_mwh": {
      "Solar": 50843.85,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      }
     }
    },
    "2023": {
     "total_mwh": 46819.79,
     "by_technology_mwh": {
      "Solar": 46819.79,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      }
     }
    },
    "2024": {
     "total_mwh": 48916.43,
     "by_technology_mwh": {
      "Solar": 48916.43,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      }
     }
    },
    "2025": {
     "total_mwh": 59056.75,
     "by_technology_mwh": {
      "Solar": 59056.75,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 508545.01,
     "fuels_ktoe": {
      "Coal": 3.1285,
      "Manufactured fuels": 0.7765,
      "Petroleum": 132.6883,
      "Gas": 85.645,
      "Electricity": 43.727,
      "Bioenergy and wastes": 2.1142
     },
     "sector_ktoe": {
      "Domestic": 99.7129,
      "Transport": 109.2008,
      "Industrial, Commercial and other": 59.1658
     },
     "all_fuels_ktoe": 268.0796
    },
    "2006": {
     "electricity_consumption_mwh": 494147.07,
     "fuels_ktoe": {
      "Coal": 3.0801,
      "Manufactured fuels": 0.7629,
      "Petroleum": 130.2825,
      "Gas": 84.372,
      "Electricity": 42.489,
      "Bioenergy and wastes": 2.8121
     },
     "sector_ktoe": {
      "Domestic": 98.7837,
      "Transport": 108.5859,
      "Industrial, Commercial and other": 56.4291
     },
     "all_fuels_ktoe": 263.7987
    },
    "2007": {
     "electricity_consumption_mwh": 479946.84,
     "fuels_ktoe": {
      "Coal": 3.0433,
      "Manufactured fuels": 0.7163,
      "Petroleum": 130.4094,
      "Gas": 84.05,
      "Electricity": 41.268,
      "Bioenergy and wastes": 2.9182
     },
     "sector_ktoe": {
      "Domestic": 97.2374,
      "Transport": 109.9601,
      "Industrial, Commercial and other": 55.2067
     },
     "all_fuels_ktoe": 262.4042
    },
    "2008": {
     "electricity_consumption_mwh": 484133.64,
     "fuels_ktoe": {
      "Coal": 3.3142,
      "Manufactured fuels": 0.817,
      "Petroleum": 127.7971,
      "Gas": 80.992,
      "Electricity": 41.628,
      "Bioenergy and wastes": 4.0794
     },
     "sector_ktoe": {
      "Domestic": 94.9034,
      "Transport": 109.0236,
      "Industrial, Commercial and other": 54.6997
     },
     "all_fuels_ktoe": 258.6267
    },
    "2009": {
     "electricity_consumption_mwh": 488125.439,
     "fuels_ktoe": {
      "Coal": 3.5336,
      "Manufactured fuels": 0.5414,
      "Petroleum": 123.2585,
      "Gas": 73.5164,
      "Electricity": 41.9712,
      "Bioenergy and wastes": 4.4578
     },
     "sector_ktoe": {
      "Domestic": 89.2477,
      "Transport": 106.1887,
      "Industrial, Commercial and other": 51.8425
     },
     "all_fuels_ktoe": 247.2789
    },
    "2010": {
     "electricity_consumption_mwh": 478399.862,
     "fuels_ktoe": {
      "Coal": 3.881,
      "Manufactured fuels": 0.6758,
      "Petroleum": 124.272,
      "Gas": 72.9995,
      "Electricity": 41.135,
      "Bioenergy and wastes": 5.3013
     },
     "sector_ktoe": {
      "Domestic": 90.6739,
      "Transport": 105.4693,
      "Industrial, Commercial and other": 52.1215
     },
     "all_fuels_ktoe": 248.2646
    },
    "2011": {
     "electricity_consumption_mwh": 469957.223,
     "fuels_ktoe": {
      "Coal": 4.04,
      "Manufactured fuels": 0.5668,
      "Petroleum": 120.6013,
      "Gas": 69.7924,
      "Electricity": 40.409,
      "Bioenergy and wastes": 5.0912
     },
     "sector_ktoe": {
      "Domestic": 85.9606,
      "Transport": 104.3646,
      "Industrial, Commercial and other": 50.1755
     },
     "all_fuels_ktoe": 240.5008
    },
    "2012": {
     "electricity_consumption_mwh": 469088.417,
     "fuels_ktoe": {
      "Coal": 3.8661,
      "Manufactured fuels": 0.6726,
      "Petroleum": 122.2971,
      "Gas": 70.1502,
      "Electricity": 40.3343,
      "Bioenergy and wastes": 5.2108
     },
     "sector_ktoe": {
      "Domestic": 86.3601,
      "Transport": 105.9083,
      "Industrial, Commercial and other": 50.2628
     },
     "all_fuels_ktoe": 242.5312
    },
    "2013": {
     "electricity_consumption_mwh": 462539.314,
     "fuels_ktoe": {
      "Coal": 3.9209,
      "Manufactured fuels": 0.8563,
      "Petroleum": 124.1702,
      "Gas": 68.6596,
      "Electricity": 39.7712,
      "Bioenergy and wastes": 5.7623
     },
     "sector_ktoe": {
      "Domestic": 85.5188,
      "Transport": 108.0572,
      "Industrial, Commercial and other": 49.5645
     },
     "all_fuels_ktoe": 243.1405
    },
    "2014": {
     "electricity_consumption_mwh": 463538.355,
     "fuels_ktoe": {
      "Coal": 3.2241,
      "Manufactured fuels": 0.6563,
      "Petroleum": 125.8121,
      "Gas": 65.7805,
      "Electricity": 39.8571,
      "Bioenergy and wastes": 6.0785
     },
     "sector_ktoe": {
      "Domestic": 84.9168,
      "Transport": 111.1913,
      "Industrial, Commercial and other": 45.3006
     },
     "all_fuels_ktoe": 241.4086
    },
    "2015": {
     "electricity_consumption_mwh": 455270.05,
     "fuels_ktoe": {
      "Coal": 2.4416,
      "Manufactured fuels": 0.5429,
      "Petroleum": 130.0982,
      "Gas": 63.9338,
      "Electricity": 39.1462,
      "Bioenergy and wastes": 5.6513
     },
     "sector_ktoe": {
      "Domestic": 84.9452,
      "Transport": 113.6642,
      "Industrial, Commercial and other": 43.2045
     },
     "all_fuels_ktoe": 241.8139
    },
    "2016": {
     "electricity_consumption_mwh": 434680.847,
     "fuels_ktoe": {
      "Coal": 2.3762,
      "Manufactured fuels": 0.5299,
      "Petroleum": 132.5118,
      "Gas": 63.4796,
      "Electricity": 37.3758,
      "Bioenergy and wastes": 5.9992
     },
     "sector_ktoe": {
      "Domestic": 84.7622,
      "Transport": 116.5819,
      "Industrial, Commercial and other": 40.9284
     },
     "all_fuels_ktoe": 242.2725
    },
    "2017": {
     "electricity_consumption_mwh": 444172.76,
     "fuels_ktoe": {
      "Coal": 1.9434,
      "Manufactured fuels": 0.5894,
      "Petroleum": 132.3045,
      "Gas": 64.805,
      "Electricity": 38.192,
      "Bioenergy and wastes": 6.343
     },
     "sector_ktoe": {
      "Domestic": 85.7147,
      "Transport": 116.2244,
      "Industrial, Commercial and other": 42.2382
     },
     "all_fuels_ktoe": 244.1773
    },
    "2018": {
     "electricity_consumption_mwh": 441386.444,
     "fuels_ktoe": {
      "Coal": 2.0321,
      "Manufactured fuels": 0.6111,
      "Petroleum": 129.0113,
      "Gas": 66.0401,
      "Electricity": 37.9524,
      "Bioenergy and wastes": 8.0126
     },
     "sector_ktoe": {
      "Domestic": 86.5499,
      "Transport": 114.0233,
      "Industrial, Commercial and other": 43.0864
     },
     "all_fuels_ktoe": 243.6596
    },
    "2019": {
     "electricity_consumption_mwh": 439546.143,
     "fuels_ktoe": {
      "Coal": 1.8471,
      "Manufactured fuels": 0.5904,
      "Petroleum": 126.6989,
      "Gas": 65.2713,
      "Electricity": 37.7942,
      "Bioenergy and wastes": 9.9568
     },
     "sector_ktoe": {
      "Domestic": 87.2107,
      "Transport": 113.2922,
      "Industrial, Commercial and other": 41.6558
     },
     "all_fuels_ktoe": 242.1587
    },
    "2020": {
     "electricity_consumption_mwh": 432527.863,
     "fuels_ktoe": {
      "Coal": 1.7122,
      "Manufactured fuels": 0.5527,
      "Petroleum": 102.7122,
      "Gas": 66.0247,
      "Electricity": 37.1907,
      "Bioenergy and wastes": 10.2636
     },
     "sector_ktoe": {
      "Domestic": 89.661,
      "Transport": 89.3273,
      "Industrial, Commercial and other": 39.4677
     },
     "all_fuels_ktoe": 218.4561
    },
    "2021": {
     "electricity_consumption_mwh": 426726.654,
     "fuels_ktoe": {
      "Coal": 1.6494,
      "Manufactured fuels": 0.5165,
      "Petroleum": 112.677,
      "Gas": 63.4783,
      "Electricity": 36.6919,
      "Bioenergy and wastes": 10.8033
     },
     "sector_ktoe": {
      "Domestic": 85.9997,
      "Transport": 99.6174,
      "Industrial, Commercial and other": 40.1994
     },
     "all_fuels_ktoe": 225.8165
    },
    "2022": {
     "electricity_consumption_mwh": 404543.152,
     "fuels_ktoe": {
      "Coal": 1.5552,
      "Manufactured fuels": 0.5928,
      "Petroleum": 112.0386,
      "Gas": 56.4738,
      "Electricity": 34.7844,
      "Bioenergy and wastes": 12.3455
     },
     "sector_ktoe": {
      "Domestic": 76.4204,
      "Transport": 103.4113,
      "Industrial, Commercial and other": 37.9587
     },
     "all_fuels_ktoe": 217.7904
    },
    "2023": {
     "electricity_consumption_mwh": 402010.284,
     "fuels_ktoe": {
      "Coal": 1.2661,
      "Manufactured fuels": 0.5747,
      "Petroleum": 113.9033,
      "Gas": 57.1858,
      "Electricity": 34.5667,
      "Bioenergy and wastes": 13.3647
     },
     "sector_ktoe": {
      "Domestic": 77.8353,
      "Transport": 105.2149,
      "Industrial, Commercial and other": 37.8111
     },
     "all_fuels_ktoe": 220.8613
    },
    "2024": {
     "electricity_consumption_mwh": 399039.368,
     "fuels_ktoe": {
      "Coal": 0.7097,
      "Manufactured fuels": 0.5748,
      "Petroleum": 114.9027,
      "Gas": 57.555,
      "Electricity": 34.3112,
      "Bioenergy and wastes": 13.6759
     },
     "sector_ktoe": {
      "Domestic": 79.2008,
      "Transport": 103.0666,
      "Industrial, Commercial and other": 39.462
     },
     "all_fuels_ktoe": 221.7294
    }
   }
  },
  "new-forest": {
   "name": "New Forest",
   "generation": {
    "2014": {
     "total_mwh": 80897.28,
     "by_technology_mwh": {
      "Solar": 30098.18,
      "Wind": 13.18,
      "Hydro": 0.0,
      "Bioenergy & waste": 50785.92,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 17.5
      }
     }
    },
    "2015": {
     "total_mwh": 153855.86,
     "by_technology_mwh": {
      "Solar": 34357.31,
      "Wind": 15.02,
      "Hydro": 0.0,
      "Bioenergy & waste": 119483.52,
      "Other": 0.01
     }
    },
    "2016": {
     "total_mwh": 76816.87,
     "by_technology_mwh": {
      "Solar": 36325.75,
      "Wind": 11.94,
      "Hydro": 0.0,
      "Bioenergy & waste": 40479.18,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 17.9,
       "Plant Biomass": 1.5
      }
     }
    },
    "2017": {
     "total_mwh": 71231.97,
     "by_technology_mwh": {
      "Solar": 36723.44,
      "Wind": 13.34,
      "Hydro": 0.0,
      "Bioenergy & waste": 34495.19,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 17.9,
       "Plant Biomass": 1.5
      }
     }
    },
    "2018": {
     "total_mwh": 81963.03,
     "by_technology_mwh": {
      "Solar": 41249.68,
      "Wind": 12.53,
      "Hydro": 0.0,
      "Bioenergy & waste": 40700.83,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 17.9
      }
     }
    },
    "2019": {
     "total_mwh": 74853.78,
     "by_technology_mwh": {
      "Solar": 40045.58,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 34808.19,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 17.9,
       "Plant Biomass": 1.5
      }
     }
    },
    "2020": {
     "total_mwh": 81814.37,
     "by_technology_mwh": {
      "Solar": 47002.05,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 34812.32,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 18.0,
       "Plant Biomass": 1.5
      }
     }
    },
    "2021": {
     "total_mwh": 70273.52,
     "by_technology_mwh": {
      "Solar": 37205.25,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 33068.27,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 18.0,
       "Plant Biomass": 1.5
      }
     }
    },
    "2022": {
     "total_mwh": 71316.88,
     "by_technology_mwh": {
      "Solar": 42473.69,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 28843.19,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 16.0,
       "Plant Biomass": 1.5
      }
     }
    },
    "2023": {
     "total_mwh": 70174.65,
     "by_technology_mwh": {
      "Solar": 41395.61,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 28779.05,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 16.0,
       "Plant Biomass": 1.5
      }
     }
    },
    "2024": {
     "total_mwh": 89835.86,
     "by_technology_mwh": {
      "Solar": 64291.51,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 25544.35,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 16.0,
       "Plant Biomass": 1.5
      }
     }
    },
    "2025": {
     "total_mwh": 101345.06,
     "by_technology_mwh": {
      "Solar": 76122.64,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 25222.43,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 16.0,
       "Plant Biomass": 1.5
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 863039.04,
     "fuels_ktoe": {
      "Coal": 2.5929,
      "Manufactured fuels": 205.976,
      "Petroleum": 1404.6086,
      "Gas": 159.905,
      "Electricity": 74.208,
      "Bioenergy and wastes": 3.8522
     },
     "sector_ktoe": {
      "Domestic": 151.9116,
      "Transport": 163.239,
      "Industrial, Commercial and other": 1535.9921
     },
     "all_fuels_ktoe": 1851.1426
    },
    "2006": {
     "electricity_consumption_mwh": 814053.48,
     "fuels_ktoe": {
      "Coal": 2.3148,
      "Manufactured fuels": 194.5919,
      "Petroleum": 1260.5835,
      "Gas": 133.592,
      "Electricity": 69.996,
      "Bioenergy and wastes": 4.6124
     },
     "sector_ktoe": {
      "Domestic": 148.3059,
      "Transport": 168.122,
      "Industrial, Commercial and other": 1349.2618
     },
     "all_fuels_ktoe": 1665.6896
    },
    "2007": {
     "electricity_consumption_mwh": 798643.73,
     "fuels_ktoe": {
      "Coal": 2.389,
      "Manufactured fuels": 204.3355,
      "Petroleum": 1231.605,
      "Gas": 131.929,
      "Electricity": 68.671,
      "Bioenergy and wastes": 4.7509
     },
     "sector_ktoe": {
      "Domestic": 144.1094,
      "Transport": 168.256,
      "Industrial, Commercial and other": 1331.315
     },
     "all_fuels_ktoe": 1643.6804
    },
    "2008": {
     "electricity_consumption_mwh": 804784.37,
     "fuels_ktoe": {
      "Coal": 2.4798,
      "Manufactured fuels": 215.6165,
      "Petroleum": 1042.691,
      "Gas": 119.82,
      "Electricity": 69.199,
      "Bioenergy and wastes": 6.3631
     },
     "sector_ktoe": {
      "Domestic": 139.8002,
      "Transport": 169.0466,
      "Industrial, Commercial and other": 1147.3216
     },
     "all_fuels_ktoe": 1456.1685
    },
    "2009": {
     "electricity_consumption_mwh": 792042.286,
     "fuels_ktoe": {
      "Coal": 2.6154,
      "Manufactured fuels": 197.7093,
      "Petroleum": 1218.6866,
      "Gas": 105.9776,
      "Electricity": 68.1034,
      "Bioenergy and wastes": 7.0065
     },
     "sector_ktoe": {
      "Domestic": 130.9414,
      "Transport": 163.041,
      "Industrial, Commercial and other": 1306.1173
     },
     "all_fuels_ktoe": 1600.0997
    },
    "2010": {
     "electricity_consumption_mwh": 789640.277,
     "fuels_ktoe": {
      "Coal": 2.7126,
      "Manufactured fuels": 206.8413,
      "Petroleum": 1171.6114,
      "Gas": 105.9287,
      "Electricity": 67.8968,
      "Bioenergy and wastes": 8.2091
     },
     "sector_ktoe": {
      "Domestic": 131.7337,
      "Transport": 162.3036,
      "Industrial, Commercial and other": 1269.1627
     },
     "all_fuels_ktoe": 1563.2
    },
    "2011": {
     "electricity_consumption_mwh": 786404.282,
     "fuels_ktoe": {
      "Coal": 2.7578,
      "Manufactured fuels": 309.5373,
      "Petroleum": 994.1183,
      "Gas": 99.7368,
      "Electricity": 67.6186,
      "Bioenergy and wastes": 7.8929
     },
     "sector_ktoe": {
      "Domestic": 123.743,
      "Transport": 160.5017,
      "Industrial, Commercial and other": 1197.4171
     },
     "all_fuels_ktoe": 1481.6618
    },
    "2012": {
     "electricity_consumption_mwh": 761811.005,
     "fuels_ktoe": {
      "Coal": 2.5888,
      "Manufactured fuels": 254.9726,
      "Petroleum": 989.919,
      "Gas": 100.0618,
      "Electricity": 65.504,
      "Bioenergy and wastes": 7.6928
     },
     "sector_ktoe": {
      "Domestic": 124.3437,
      "Transport": 154.8476,
      "Industrial, Commercial and other": 1141.5477
     },
     "all_fuels_ktoe": 1420.739
    },
    "2013": {
     "electricity_consumption_mwh": 761727.091,
     "fuels_ktoe": {
      "Coal": 2.5577,
      "Manufactured fuels": 222.9784,
      "Petroleum": 1091.2849,
      "Gas": 102.1103,
      "Electricity": 65.4967,
      "Bioenergy and wastes": 8.4448
     },
     "sector_ktoe": {
      "Domestic": 122.2107,
      "Transport": 153.8708,
      "Industrial, Commercial and other": 1216.7913
     },
     "all_fuels_ktoe": 1492.8728
    },
    "2014": {
     "electricity_consumption_mwh": 781135.11,
     "fuels_ktoe": {
      "Coal": 2.1991,
      "Manufactured fuels": 216.2243,
      "Petroleum": 1041.6655,
      "Gas": 101.292,
      "Electricity": 67.1655,
      "Bioenergy and wastes": 9.1814
     },
     "sector_ktoe": {
      "Domestic": 121.2646,
      "Transport": 161.5962,
      "Industrial, Commercial and other": 1154.8671
     },
     "all_fuels_ktoe": 1437.7278
    },
    "2015": {
     "electricity_consumption_mwh": 767775.146,
     "fuels_ktoe": {
      "Coal": 1.8328,
      "Manufactured fuels": 208.8305,
      "Petroleum": 1056.6938,
      "Gas": 101.0607,
      "Electricity": 66.0168,
      "Bioenergy and wastes": 8.6579
     },
     "sector_ktoe": {
      "Domestic": 119.9638,
      "Transport": 164.9765,
      "Industrial, Commercial and other": 1158.1523
     },
     "all_fuels_ktoe": 1443.0926
    },
    "2016": {
     "electricity_consumption_mwh": 739033.142,
     "fuels_ktoe": {
      "Coal": 1.8347,
      "Manufactured fuels": 203.497,
      "Petroleum": 1031.6515,
      "Gas": 98.1126,
      "Electricity": 63.5454,
      "Bioenergy and wastes": 9.2897
     },
     "sector_ktoe": {
      "Domestic": 119.8082,
      "Transport": 167.941,
      "Industrial, Commercial and other": 1120.1817
     },
     "all_fuels_ktoe": 1407.9309
    },
    "2017": {
     "electricity_consumption_mwh": 750489.38,
     "fuels_ktoe": {
      "Coal": 1.6743,
      "Manufactured fuels": 201.7191,
      "Petroleum": 1024.9899,
      "Gas": 99.2657,
      "Electricity": 64.5305,
      "Bioenergy and wastes": 9.3009
     },
     "sector_ktoe": {
      "Domestic": 120.598,
      "Transport": 168.002,
      "Industrial, Commercial and other": 1112.8803
     },
     "all_fuels_ktoe": 1401.4803
    },
    "2018": {
     "electricity_consumption_mwh": 756280.396,
     "fuels_ktoe": {
      "Coal": 1.6541,
      "Manufactured fuels": 162.4794,
      "Petroleum": 1047.9239,
      "Gas": 100.1292,
      "Electricity": 65.0284,
      "Bioenergy and wastes": 11.3328
     },
     "sector_ktoe": {
      "Domestic": 120.6521,
      "Transport": 166.3536,
      "Industrial, Commercial and other": 1101.5422
     },
     "all_fuels_ktoe": 1388.5478
    },
    "2019": {
     "electricity_consumption_mwh": 745461.243,
     "fuels_ktoe": {
      "Coal": 1.5391,
      "Manufactured fuels": 218.053,
      "Petroleum": 999.783,
      "Gas": 99.0812,
      "Electricity": 64.0981,
      "Bioenergy and wastes": 13.1364
     },
     "sector_ktoe": {
      "Domestic": 120.8255,
      "Transport": 162.6209,
      "Industrial, Commercial and other": 1112.2444
     },
     "all_fuels_ktoe": 1395.6908
    },
    "2020": {
     "electricity_consumption_mwh": 726853.638,
     "fuels_ktoe": {
      "Coal": 1.4714,
      "Manufactured fuels": 183.2519,
      "Petroleum": 843.3608,
      "Gas": 101.3092,
      "Electricity": 62.4982,
      "Bioenergy and wastes": 12.9295
     },
     "sector_ktoe": {
      "Domestic": 123.8851,
      "Transport": 131.3848,
      "Industrial, Commercial and other": 949.5511
     },
     "all_fuels_ktoe": 1204.821
    },
    "2021": {
     "electricity_consumption_mwh": 721202.759,
     "fuels_ktoe": {
      "Coal": 1.5575,
      "Manufactured fuels": 181.2069,
      "Petroleum": 942.186,
      "Gas": 96.6317,
      "Electricity": 62.0123,
      "Bioenergy and wastes": 12.9837
     },
     "sector_ktoe": {
      "Domestic": 117.3936,
      "Transport": 144.0823,
      "Industrial, Commercial and other": 1035.1022
     },
     "all_fuels_ktoe": 1296.5781
    },
    "2022": {
     "electricity_consumption_mwh": 683678.65,
     "fuels_ktoe": {
      "Coal": 1.4261,
      "Manufactured fuels": 192.3213,
      "Petroleum": 1044.5989,
      "Gas": 85.0889,
      "Electricity": 58.7858,
      "Bioenergy and wastes": 14.7138
     },
     "sector_ktoe": {
      "Domestic": 104.0558,
      "Transport": 148.7744,
      "Industrial, Commercial and other": 1144.1045
     },
     "all_fuels_ktoe": 1396.9348
    },
    "2023": {
     "electricity_consumption_mwh": 673847.534,
     "fuels_ktoe": {
      "Coal": 0.8922,
      "Manufactured fuels": 186.5438,
      "Petroleum": 1002.4985,
      "Gas": 85.9157,
      "Electricity": 57.9405,
      "Bioenergy and wastes": 15.8522
     },
     "sector_ktoe": {
      "Domestic": 105.5579,
      "Transport": 147.8145,
      "Industrial, Commercial and other": 1096.2705
     },
     "all_fuels_ktoe": 1349.6429
    },
    "2024": {
     "electricity_consumption_mwh": 654250.854,
     "fuels_ktoe": {
      "Coal": 0.4219,
      "Manufactured fuels": 169.5638,
      "Petroleum": 1026.5158,
      "Gas": 83.4019,
      "Electricity": 56.2554,
      "Bioenergy and wastes": 14.8555
     },
     "sector_ktoe": {
      "Domestic": 105.3267,
      "Transport": 147.2123,
      "Industrial, Commercial and other": 1098.4754
     },
     "all_fuels_ktoe": 1351.0143
    }
   }
  },
  "test-valley": {
   "name": "Test Valley",
   "generation": {
    "2014": {
     "total_mwh": 53944.55,
     "by_technology_mwh": {
      "Solar": 44767.01,
      "Wind": 1144.02,
      "Hydro": 10.26,
      "Bioenergy & waste": 8023.26,
      "Other": 0.0
     }
    },
    "2015": {
     "total_mwh": 66630.05,
     "by_technology_mwh": {
      "Solar": 57444.47,
      "Wind": 52.58,
      "Hydro": 9.74,
      "Bioenergy & waste": 9123.26,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 166589.94,
     "by_technology_mwh": {
      "Solar": 157483.97,
      "Wind": 41.78,
      "Hydro": 9.72,
      "Bioenergy & waste": 9054.47,
      "Other": 0.0
     }
    },
    "2017": {
     "total_mwh": 181033.78,
     "by_technology_mwh": {
      "Solar": 172803.78,
      "Wind": 46.7,
      "Hydro": 11.52,
      "Bioenergy & waste": 8171.78,
      "Other": 0.0
     }
    },
    "2018": {
     "total_mwh": 198969.15,
     "by_technology_mwh": {
      "Solar": 190488.4,
      "Wind": 43.85,
      "Hydro": 10.64,
      "Bioenergy & waste": 8426.26,
      "Other": 0.0
     }
    },
    "2019": {
     "total_mwh": 184593.05,
     "by_technology_mwh": {
      "Solar": 184545.22,
      "Wind": 47.83,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 0.01,
       "Sewage Gas": 0.33,
       "Landfill Gas": 0.98
      }
     }
    },
    "2020": {
     "total_mwh": 191768.92,
     "by_technology_mwh": {
      "Solar": 191715.49,
      "Wind": 53.43,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 0.01,
       "Sewage Gas": 0.33,
       "Landfill Gas": 0.98
      }
     }
    },
    "2021": {
     "total_mwh": 171923.25,
     "by_technology_mwh": {
      "Solar": 171880.07,
      "Wind": 43.18,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 0.01,
       "Sewage Gas": 0.33,
       "Landfill Gas": 0.98
      }
     }
    },
    "2022": {
     "total_mwh": 180296.88,
     "by_technology_mwh": {
      "Solar": 180263.77,
      "Wind": 33.11,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 0.01,
       "Sewage Gas": 0.33,
       "Landfill Gas": 0.98
      }
     }
    },
    "2023": {
     "total_mwh": 177733.15,
     "by_technology_mwh": {
      "Solar": 177696.43,
      "Wind": 36.72,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 0.01,
       "Sewage Gas": 0.33,
       "Landfill Gas": 0.98
      }
     }
    },
    "2024": {
     "total_mwh": 163919.65,
     "by_technology_mwh": {
      "Solar": 163886.66,
      "Wind": 33.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 0.01,
       "Sewage Gas": 0.33,
       "Landfill Gas": 0.98
      }
     }
    },
    "2025": {
     "total_mwh": 203616.26,
     "by_technology_mwh": {
      "Solar": 203579.13,
      "Wind": 37.12,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 0.01,
       "Sewage Gas": 0.33,
       "Landfill Gas": 0.98
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 580918.5,
     "fuels_ktoe": {
      "Coal": 1.9482,
      "Manufactured fuels": 1.5949,
      "Petroleum": 180.3642,
      "Gas": 70.837,
      "Electricity": 49.95,
      "Bioenergy and wastes": 2.2897
     },
     "sector_ktoe": {
      "Domestic": 91.5339,
      "Transport": 145.1698,
      "Industrial, Commercial and other": 70.2803
     },
     "all_fuels_ktoe": 306.984
    },
    "2006": {
     "electricity_consumption_mwh": 577929.59,
     "fuels_ktoe": {
      "Coal": 1.7675,
      "Manufactured fuels": 1.4191,
      "Petroleum": 182.9993,
      "Gas": 73.484,
      "Electricity": 49.693,
      "Bioenergy and wastes": 2.9986
     },
     "sector_ktoe": {
      "Domestic": 91.882,
      "Transport": 148.2655,
      "Industrial, Commercial and other": 72.2141
     },
     "all_fuels_ktoe": 312.3616
    },
    "2007": {
     "electricity_consumption_mwh": 576289.76,
     "fuels_ktoe": {
      "Coal": 1.7415,
      "Manufactured fuels": 1.5013,
      "Petroleum": 184.3214,
      "Gas": 66.701,
      "Electricity": 49.552,
      "Bioenergy and wastes": 3.3268
     },
     "sector_ktoe": {
      "Domestic": 88.4358,
      "Transport": 151.7318,
      "Industrial, Commercial and other": 66.9765
     },
     "all_fuels_ktoe": 307.144
    },
    "2008": {
     "electricity_consumption_mwh": 558530.75,
     "fuels_ktoe": {
      "Coal": 1.9081,
      "Manufactured fuels": 1.7005,
      "Petroleum": 176.3527,
      "Gas": 64.276,
      "Electricity": 48.025,
      "Bioenergy and wastes": 4.8895
     },
     "sector_ktoe": {
      "Domestic": 86.4514,
      "Transport": 146.4647,
      "Industrial, Commercial and other": 64.2348
     },
     "all_fuels_ktoe": 297.1508
    },
    "2009": {
     "electricity_consumption_mwh": 547578.329,
     "fuels_ktoe": {
      "Coal": 2.0195,
      "Manufactured fuels": 1.2198,
      "Petroleum": 172.7509,
      "Gas": 63.0373,
      "Electricity": 47.0833,
      "Bioenergy and wastes": 5.5284
     },
     "sector_ktoe": {
      "Domestic": 82.3806,
      "Transport": 144.837,
      "Industrial, Commercial and other": 64.4207
     },
     "all_fuels_ktoe": 291.6383
    },
    "2010": {
     "electricity_consumption_mwh": 554347.772,
     "fuels_ktoe": {
      "Coal": 2.2052,
      "Manufactured fuels": 1.2082,
      "Petroleum": 174.7673,
      "Gas": 63.0231,
      "Electricity": 47.6653,
      "Bioenergy and wastes": 6.4625
     },
     "sector_ktoe": {
      "Domestic": 85.0456,
      "Transport": 143.6814,
      "Industrial, Commercial and other": 66.6047
     },
     "all_fuels_ktoe": 295.3316
    },
    "2011": {
     "electricity_consumption_mwh": 554134.171,
     "fuels_ktoe": {
      "Coal": 2.1419,
      "Manufactured fuels": 1.1717,
      "Petroleum": 167.405,
      "Gas": 60.5495,
      "Electricity": 47.647,
      "Bioenergy and wastes": 6.1466
     },
     "sector_ktoe": {
      "Domestic": 79.5673,
      "Transport": 141.1959,
      "Industrial, Commercial and other": 64.2984
     },
     "all_fuels_ktoe": 285.0616
    },
    "2012": {
     "electricity_consumption_mwh": 578018.232,
     "fuels_ktoe": {
      "Coal": 2.0411,
      "Manufactured fuels": 1.2298,
      "Petroleum": 170.7826,
      "Gas": 61.4464,
      "Electricity": 49.7006,
      "Bioenergy and wastes": 6.0145
     },
     "sector_ktoe": {
      "Domestic": 80.0293,
      "Transport": 142.8298,
      "Industrial, Commercial and other": 68.3559
     },
     "all_fuels_ktoe": 291.215
    },
    "2013": {
     "electricity_consumption_mwh": 580590.208,
     "fuels_ktoe": {
      "Coal": 2.1799,
      "Manufactured fuels": 1.3115,
      "Petroleum": 170.5289,
      "Gas": 60.7279,
      "Electricity": 49.9218,
      "Bioenergy and wastes": 6.7113
     },
     "sector_ktoe": {
      "Domestic": 80.2247,
      "Transport": 142.7315,
      "Industrial, Commercial and other": 68.4252
     },
     "all_fuels_ktoe": 291.3813
    },
    "2014": {
     "electricity_consumption_mwh": 582851.641,
     "fuels_ktoe": {
      "Coal": 1.9329,
      "Manufactured fuels": 1.3032,
      "Petroleum": 168.6752,
      "Gas": 60.975,
      "Electricity": 50.1162,
      "Bioenergy and wastes": 7.2216
     },
     "sector_ktoe": {
      "Domestic": 79.0209,
      "Transport": 144.0832,
      "Industrial, Commercial and other": 67.12
     },
     "all_fuels_ktoe": 290.2241
    },
    "2015": {
     "electricity_consumption_mwh": 568877.502,
     "fuels_ktoe": {
      "Coal": 1.5867,
      "Manufactured fuels": 1.1973,
      "Petroleum": 175.8777,
      "Gas": 60.6328,
      "Electricity": 48.9147,
      "Bioenergy and wastes": 6.6502
     },
     "sector_ktoe": {
      "Domestic": 79.0098,
      "Transport": 147.9881,
      "Industrial, Commercial and other": 67.8615
     },
     "all_fuels_ktoe": 294.8594
    },
    "2016": {
     "electricity_consumption_mwh": 559648.254,
     "fuels_ktoe": {
      "Coal": 1.5557,
      "Manufactured fuels": 1.1905,
      "Petroleum": 177.9289,
      "Gas": 63.5696,
      "Electricity": 48.1211,
      "Bioenergy and wastes": 7.1253
     },
     "sector_ktoe": {
      "Domestic": 80.3363,
      "Transport": 150.8731,
      "Industrial, Commercial and other": 68.2818
     },
     "all_fuels_ktoe": 299.4911
    },
    "2017": {
     "electricity_consumption_mwh": 572037.292,
     "fuels_ktoe": {
      "Coal": 1.4389,
      "Manufactured fuels": 1.4181,
      "Petroleum": 179.4805,
      "Gas": 59.8906,
      "Electricity": 49.1864,
      "Bioenergy and wastes": 7.3727
     },
     "sector_ktoe": {
      "Domestic": 80.575,
      "Transport": 153.6523,
      "Industrial, Commercial and other": 64.5597
     },
     "all_fuels_ktoe": 298.787
    },
    "2018": {
     "electricity_consumption_mwh": 562614.197,
     "fuels_ktoe": {
      "Coal": 1.4499,
      "Manufactured fuels": 1.0078,
      "Petroleum": 176.5426,
      "Gas": 70.9083,
      "Electricity": 48.3761,
      "Bioenergy and wastes": 9.4237
     },
     "sector_ktoe": {
      "Domestic": 81.569,
      "Transport": 153.0528,
      "Industrial, Commercial and other": 73.0866
     },
     "all_fuels_ktoe": 307.7084
    },
    "2019": {
     "electricity_consumption_mwh": 551963.013,
     "fuels_ktoe": {
      "Coal": 1.4487,
      "Manufactured fuels": 0.9907,
      "Petroleum": 176.6223,
      "Gas": 68.3036,
      "Electricity": 47.4603,
      "Bioenergy and wastes": 11.2704
     },
     "sector_ktoe": {
      "Domestic": 81.7832,
      "Transport": 154.8197,
      "Industrial, Commercial and other": 69.4932
     },
     "all_fuels_ktoe": 306.096
    },
    "2020": {
     "electricity_consumption_mwh": 536533.02,
     "fuels_ktoe": {
      "Coal": 1.3668,
      "Manufactured fuels": 0.8671,
      "Petroleum": 143.2024,
      "Gas": 68.9343,
      "Electricity": 46.1335,
      "Bioenergy and wastes": 11.0595
     },
     "sector_ktoe": {
      "Domestic": 84.5955,
      "Transport": 120.3282,
      "Industrial, Commercial and other": 66.64
     },
     "all_fuels_ktoe": 271.5637
    },
    "2021": {
     "electricity_consumption_mwh": 536553.589,
     "fuels_ktoe": {
      "Coal": 1.6331,
      "Manufactured fuels": 0.8735,
      "Petroleum": 156.345,
      "Gas": 67.2467,
      "Electricity": 46.1353,
      "Bioenergy and wastes": 11.4803
     },
     "sector_ktoe": {
      "Domestic": 81.05,
      "Transport": 133.2121,
      "Industrial, Commercial and other": 69.4519
     },
     "all_fuels_ktoe": 283.714
    },
    "2022": {
     "electricity_consumption_mwh": 515385.437,
     "fuels_ktoe": {
      "Coal": 1.4712,
      "Manufactured fuels": 0.9957,
      "Petroleum": 157.3972,
      "Gas": 59.0562,
      "Electricity": 44.3152,
      "Bioenergy and wastes": 13.5079
     },
     "sector_ktoe": {
      "Domestic": 71.6029,
      "Transport": 142.3101,
      "Industrial, Commercial and other": 62.8304
     },
     "all_fuels_ktoe": 276.7434
    },
    "2023": {
     "electricity_consumption_mwh": 515303.345,
     "fuels_ktoe": {
      "Coal": 1.1742,
      "Manufactured fuels": 1.0271,
      "Petroleum": 157.2939,
      "Gas": 54.5974,
      "Electricity": 44.3081,
      "Bioenergy and wastes": 14.8799
     },
     "sector_ktoe": {
      "Domestic": 72.8646,
      "Transport": 140.6634,
      "Industrial, Commercial and other": 59.7527
     },
     "all_fuels_ktoe": 273.2806
    },
    "2024": {
     "electricity_consumption_mwh": 513387.634,
     "fuels_ktoe": {
      "Coal": 0.5469,
      "Manufactured fuels": 1.0057,
      "Petroleum": 159.46,
      "Gas": 54.2417,
      "Electricity": 44.1434,
      "Bioenergy and wastes": 13.7439
     },
     "sector_ktoe": {
      "Domestic": 74.4535,
      "Transport": 140.5171,
      "Industrial, Commercial and other": 58.171
     },
     "all_fuels_ktoe": 273.1416
    }
   }
  },
  "basingstoke-and-deane": {
   "name": "Basingstoke and Deane",
   "generation": {
    "2014": {
     "total_mwh": 35890.57,
     "by_technology_mwh": {
      "Solar": 11959.4,
      "Wind": 2081.61,
      "Hydro": 0.0,
      "Bioenergy & waste": 21849.57,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 8.0
      }
     }
    },
    "2015": {
     "total_mwh": 81595.5,
     "by_technology_mwh": {
      "Solar": 22776.09,
      "Wind": 2777.34,
      "Hydro": 0.0,
      "Bioenergy & waste": 56042.07,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 57069.41,
     "by_technology_mwh": {
      "Solar": 31955.3,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 25114.11,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.0
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 8.1,
       "Plant Biomass": 0.75
      }
     }
    },
    "2017": {
     "total_mwh": 63083.55,
     "by_technology_mwh": {
      "Solar": 31809.52,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 31274.04,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.0
      },
      "Bioenergy & waste": {
       "Municipal Solid Waste": 8.1,
       "Plant Biomass": 0.75
      }
     }
    },
    "2018": {
     "total_mwh": 69958.38,
     "by_technology_mwh": {
      "Solar": 34716.98,
      "Wind": 1775.7,
      "Hydro": 0.0,
      "Bioenergy & waste": 33465.7,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Municipal Solid Waste": 8.1
      }
     }
    },
    "2019": {
     "total_mwh": 54089.01,
     "by_technology_mwh": {
      "Solar": 33222.93,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 20866.07,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.0
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 0.8,
       "Municipal Solid Waste": 8.1,
       "Plant Biomass": 0.75
      }
     }
    },
    "2020": {
     "total_mwh": 59478.81,
     "by_technology_mwh": {
      "Solar": 38527.39,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 20951.42,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.0
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 0.8,
       "Municipal Solid Waste": 8.0,
       "Plant Biomass": 0.75
      }
     }
    },
    "2021": {
     "total_mwh": 55955.01,
     "by_technology_mwh": {
      "Solar": 31451.59,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 24503.43,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.0
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 0.8,
       "Municipal Solid Waste": 8.0,
       "Plant Biomass": 0.75
      }
     }
    },
    "2022": {
     "total_mwh": 64946.58,
     "by_technology_mwh": {
      "Solar": 37605.01,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 27341.57,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.0
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 0.8,
       "Municipal Solid Waste": 8.0,
       "Plant Biomass": 0.75
      }
     }
    },
    "2023": {
     "total_mwh": 69097.36,
     "by_technology_mwh": {
      "Solar": 36253.05,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 32844.32,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.0
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 0.8,
       "Municipal Solid Waste": 8.0,
       "Plant Biomass": 0.75
      }
     }
    },
    "2024": {
     "total_mwh": 70528.49,
     "by_technology_mwh": {
      "Solar": 37058.08,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 33470.41,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.0
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 0.8,
       "Municipal Solid Waste": 8.0,
       "Plant Biomass": 0.75
      }
     }
    },
    "2025": {
     "total_mwh": 90266.02,
     "by_technology_mwh": {
      "Solar": 56244.03,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 34021.99,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 1.0
      },
      "Hydro": {
       "Hydro": 0.0
      },
      "Bioenergy & waste": {
       "Sewage Gas": 2.9,
       "Landfill Gas": 0.8,
       "Municipal Solid Waste": 8.0,
       "Plant Biomass": 0.75
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 890311.39,
     "fuels_ktoe": {
      "Coal": 3.443,
      "Manufactured fuels": 1.0075,
      "Petroleum": 208.2929,
      "Gas": 145.355,
      "Electricity": 76.553,
      "Bioenergy and wastes": 3.6004
     },
     "sector_ktoe": {
      "Domestic": 125.5813,
      "Transport": 175.7317,
      "Industrial, Commercial and other": 136.9387
     },
     "all_fuels_ktoe": 438.2518
    },
    "2006": {
     "electricity_consumption_mwh": 898487.28,
     "fuels_ktoe": {
      "Coal": 3.0322,
      "Manufactured fuels": 0.9632,
      "Petroleum": 213.1121,
      "Gas": 131.571,
      "Electricity": 77.256,
      "Bioenergy and wastes": 4.5532
     },
     "sector_ktoe": {
      "Domestic": 127.3732,
      "Transport": 181.5959,
      "Industrial, Commercial and other": 121.5197
     },
     "all_fuels_ktoe": 430.4887
    },
    "2007": {
     "electricity_consumption_mwh": 883112.42,
     "fuels_ktoe": {
      "Coal": 3.1554,
      "Manufactured fuels": 0.893,
      "Petroleum": 210.88,
      "Gas": 131.171,
      "Electricity": 75.934,
      "Bioenergy and wastes": 4.3956
     },
     "sector_ktoe": {
      "Domestic": 125.7791,
      "Transport": 181.4711,
      "Industrial, Commercial and other": 119.1788
     },
     "all_fuels_ktoe": 426.429
    },
    "2008": {
     "electricity_consumption_mwh": 909012.43,
     "fuels_ktoe": {
      "Coal": 3.2798,
      "Manufactured fuels": 1.028,
      "Petroleum": 208.5794,
      "Gas": 123.704,
      "Electricity": 78.161,
      "Bioenergy and wastes": 6.3534
     },
     "sector_ktoe": {
      "Domestic": 122.9698,
      "Transport": 181.9177,
      "Industrial, Commercial and other": 116.2181
     },
     "all_fuels_ktoe": 421.1056
    },
    "2009": {
     "electricity_consumption_mwh": 898399.226,
     "fuels_ktoe": {
      "Coal": 3.4419,
      "Manufactured fuels": 0.6828,
      "Petroleum": 200.2395,
      "Gas": 114.6306,
      "Electricity": 77.2484,
      "Bioenergy and wastes": 6.8657
     },
     "sector_ktoe": {
      "Domestic": 116.1925,
      "Transport": 175.8046,
      "Industrial, Commercial and other": 111.1119
     },
     "all_fuels_ktoe": 403.1089
    },
    "2010": {
     "electricity_consumption_mwh": 890662.204,
     "fuels_ktoe": {
      "Coal": 3.6439,
      "Manufactured fuels": 0.797,
      "Petroleum": 202.6223,
      "Gas": 113.8168,
      "Electricity": 76.5832,
      "Bioenergy and wastes": 7.9811
     },
     "sector_ktoe": {
      "Domestic": 118.1935,
      "Transport": 175.8893,
      "Industrial, Commercial and other": 111.3613
     },
     "all_fuels_ktoe": 405.4442
    },
    "2011": {
     "electricity_consumption_mwh": 918889.51,
     "fuels_ktoe": {
      "Coal": 3.9408,
      "Manufactured fuels": 0.7116,
      "Petroleum": 194.7301,
      "Gas": 103.6954,
      "Electricity": 79.0103,
      "Bioenergy and wastes": 7.634
     },
     "sector_ktoe": {
      "Domestic": 112.3997,
      "Transport": 172.1716,
      "Industrial, Commercial and other": 105.1509
     },
     "all_fuels_ktoe": 389.7222
    },
    "2012": {
     "electricity_consumption_mwh": 867751.121,
     "fuels_ktoe": {
      "Coal": 3.5077,
      "Manufactured fuels": 0.7898,
      "Petroleum": 194.1791,
      "Gas": 107.2119,
      "Electricity": 74.6132,
      "Bioenergy and wastes": 7.3146
     },
     "sector_ktoe": {
      "Domestic": 112.6577,
      "Transport": 170.3173,
      "Industrial, Commercial and other": 104.6413
     },
     "all_fuels_ktoe": 387.6163
    },
    "2013": {
     "electricity_consumption_mwh": 847236.01,
     "fuels_ktoe": {
      "Coal": 3.3332,
      "Manufactured fuels": 0.9228,
      "Petroleum": 193.3756,
      "Gas": 106.014,
      "Electricity": 72.8492,
      "Bioenergy and wastes": 8.0688
     },
     "sector_ktoe": {
      "Domestic": 111.7674,
      "Transport": 169.756,
      "Industrial, Commercial and other": 103.04
     },
     "all_fuels_ktoe": 384.5635
    },
    "2014": {
     "electricity_consumption_mwh": 855141.558,
     "fuels_ktoe": {
      "Coal": 2.6896,
      "Manufactured fuels": 0.7928,
      "Petroleum": 195.9477,
      "Gas": 106.3963,
      "Electricity": 73.5289,
      "Bioenergy and wastes": 9.1608
     },
     "sector_ktoe": {
      "Domestic": 110.3206,
      "Transport": 174.0183,
      "Industrial, Commercial and other": 104.1773
     },
     "all_fuels_ktoe": 388.5161
    },
    "2015": {
     "electricity_consumption_mwh": 849148.56,
     "fuels_ktoe": {
      "Coal": 2.0118,
      "Manufactured fuels": 0.7234,
      "Petroleum": 201.8618,
      "Gas": 104.3954,
      "Electricity": 73.0136,
      "Bioenergy and wastes": 8.5232
     },
     "sector_ktoe": {
      "Domestic": 110.0849,
      "Transport": 177.8867,
      "Industrial, Commercial and other": 102.5577
     },
     "all_fuels_ktoe": 390.5292
    },
    "2016": {
     "electricity_consumption_mwh": 832073.547,
     "fuels_ktoe": {
      "Coal": 1.9697,
      "Manufactured fuels": 0.7104,
      "Petroleum": 204.3251,
      "Gas": 102.5119,
      "Electricity": 71.5454,
      "Bioenergy and wastes": 9.6925
     },
     "sector_ktoe": {
      "Domestic": 109.9313,
      "Transport": 180.8904,
      "Industrial, Commercial and other": 99.9334
     },
     "all_fuels_ktoe": 390.7551
    },
    "2017": {
     "electricity_consumption_mwh": 827411.621,
     "fuels_ktoe": {
      "Coal": 1.7198,
      "Manufactured fuels": 0.7834,
      "Petroleum": 204.0823,
      "Gas": 94.4439,
      "Electricity": 71.1446,
      "Bioenergy and wastes": 9.6585
     },
     "sector_ktoe": {
      "Domestic": 110.5004,
      "Transport": 180.5063,
      "Industrial, Commercial and other": 90.8258
     },
     "all_fuels_ktoe": 381.8325
    },
    "2018": {
     "electricity_consumption_mwh": 809962.769,
     "fuels_ktoe": {
      "Coal": 1.7347,
      "Manufactured fuels": 0.795,
      "Petroleum": 201.2207,
      "Gas": 105.4177,
      "Electricity": 69.6443,
      "Bioenergy and wastes": 11.5041
     },
     "sector_ktoe": {
      "Domestic": 111.6766,
      "Transport": 179.0348,
      "Industrial, Commercial and other": 99.6049
     },
     "all_fuels_ktoe": 390.3163
    },
    "2019": {
     "electricity_consumption_mwh": 809747.62,
     "fuels_ktoe": {
      "Coal": 1.6125,
      "Manufactured fuels": 0.7721,
      "Petroleum": 199.4712,
      "Gas": 105.3846,
      "Electricity": 69.6258,
      "Bioenergy and wastes": 14.1574
     },
     "sector_ktoe": {
      "Domestic": 113.2358,
      "Transport": 177.3352,
      "Industrial, Commercial and other": 100.4525
     },
     "all_fuels_ktoe": 391.0236
    },
    "2020": {
     "electricity_consumption_mwh": 781649.719,
     "fuels_ktoe": {
      "Coal": 1.5432,
      "Manufactured fuels": 0.7107,
      "Petroleum": 159.4871,
      "Gas": 105.423,
      "Electricity": 67.2098,
      "Bioenergy and wastes": 13.5881
     },
     "sector_ktoe": {
      "Domestic": 116.3401,
      "Transport": 136.5565,
      "Industrial, Commercial and other": 95.0654
     },
     "all_fuels_ktoe": 347.9621
    },
    "2021": {
     "electricity_consumption_mwh": 765508.789,
     "fuels_ktoe": {
      "Coal": 1.5685,
      "Manufactured fuels": 0.6874,
      "Petroleum": 176.9961,
      "Gas": 100.7432,
      "Electricity": 65.8219,
      "Bioenergy and wastes": 13.117
     },
     "sector_ktoe": {
      "Domestic": 111.6974,
      "Transport": 153.9825,
      "Industrial, Commercial and other": 93.2542
     },
     "all_fuels_ktoe": 358.9342
    },
    "2022": {
     "electricity_consumption_mwh": 726989.502,
     "fuels_ktoe": {
      "Coal": 1.4393,
      "Manufactured fuels": 0.8174,
      "Petroleum": 176.8453,
      "Gas": 82.5848,
      "Electricity": 62.5098,
      "Bioenergy and wastes": 15.174
     },
     "sector_ktoe": {
      "Domestic": 99.6662,
      "Transport": 163.0482,
      "Industrial, Commercial and other": 76.6562
     },
     "all_fuels_ktoe": 339.3706
    },
    "2023": {
     "electricity_consumption_mwh": 700947.021,
     "fuels_ktoe": {
      "Coal": 0.9267,
      "Manufactured fuels": 0.7894,
      "Petroleum": 176.64,
      "Gas": 78.9751,
      "Electricity": 60.2706,
      "Bioenergy and wastes": 16.555
     },
     "sector_ktoe": {
      "Domestic": 101.35,
      "Transport": 162.5621,
      "Industrial, Commercial and other": 70.2447
     },
     "all_fuels_ktoe": 334.1569
    },
    "2024": {
     "electricity_consumption_mwh": 698791.565,
     "fuels_ktoe": {
      "Coal": 0.3828,
      "Manufactured fuels": 0.797,
      "Petroleum": 181.2635,
      "Gas": 79.1155,
      "Electricity": 60.0853,
      "Bioenergy and wastes": 16.5378
     },
     "sector_ktoe": {
      "Domestic": 103.366,
      "Transport": 162.3614,
      "Industrial, Commercial and other": 72.4546
     },
     "all_fuels_ktoe": 338.1819
    }
   }
  },
  "hart": {
   "name": "Hart",
   "generation": {
    "2014": {
     "total_mwh": 6251.01,
     "by_technology_mwh": {
      "Solar": 3471.03,
      "Wind": 10.98,
      "Hydro": 0.0,
      "Bioenergy & waste": 2769.0,
      "Other": 0.0
     }
    },
    "2015": {
     "total_mwh": 7392.8,
     "by_technology_mwh": {
      "Solar": 4007.32,
      "Wind": 12.52,
      "Hydro": 0.0,
      "Bioenergy & waste": 3372.96,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 13908.36,
     "by_technology_mwh": {
      "Solar": 10294.41,
      "Wind": 9.95,
      "Hydro": 0.0,
      "Bioenergy & waste": 3604.0,
      "Other": 0.0
     }
    },
    "2017": {
     "total_mwh": 17483.62,
     "by_technology_mwh": {
      "Solar": 13872.5,
      "Wind": 11.12,
      "Hydro": 0.0,
      "Bioenergy & waste": 3600.0,
      "Other": 0.0
     }
    },
    "2018": {
     "total_mwh": 18196.9,
     "by_technology_mwh": {
      "Solar": 15052.52,
      "Wind": 10.44,
      "Hydro": 0.0,
      "Bioenergy & waste": 3133.94,
      "Other": 0.0
     }
    },
    "2019": {
     "total_mwh": 15378.77,
     "by_technology_mwh": {
      "Solar": 15378.77,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Landfill Gas": 0.6,
       "Plant Biomass": 0.05
      }
     }
    },
    "2020": {
     "total_mwh": 14746.03,
     "by_technology_mwh": {
      "Solar": 14746.03,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Landfill Gas": 0.6,
       "Plant Biomass": 0.05
      }
     }
    },
    "2021": {
     "total_mwh": 14336.58,
     "by_technology_mwh": {
      "Solar": 14336.58,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Landfill Gas": 0.6,
       "Plant Biomass": 0.05
      }
     }
    },
    "2022": {
     "total_mwh": 17492.64,
     "by_technology_mwh": {
      "Solar": 17492.64,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Landfill Gas": 0.6,
       "Plant Biomass": 0.05
      }
     }
    },
    "2023": {
     "total_mwh": 67658.99,
     "by_technology_mwh": {
      "Solar": 65684.99,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 1974.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Plant Biomass": 0.05
      }
     }
    },
    "2024": {
     "total_mwh": 69081.72,
     "by_technology_mwh": {
      "Solar": 69081.72,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Landfill Gas": 0.6,
       "Plant Biomass": 0.05
      }
     }
    },
    "2025": {
     "total_mwh": 70451.15,
     "by_technology_mwh": {
      "Solar": 70451.15,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Landfill Gas": 0.6,
       "Plant Biomass": 0.05
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 376090.94,
     "fuels_ktoe": {
      "Coal": 1.0796,
      "Manufactured fuels": 0.5415,
      "Petroleum": 96.82,
      "Gas": 74.727,
      "Electricity": 32.338,
      "Bioenergy and wastes": 1.8198
     },
     "sector_ktoe": {
      "Domestic": 80.9106,
      "Transport": 83.6376,
      "Industrial, Commercial and other": 42.7776
     },
     "all_fuels_ktoe": 207.3258
    },
    "2006": {
     "electricity_consumption_mwh": 372090.22,
     "fuels_ktoe": {
      "Coal": 0.9461,
      "Manufactured fuels": 0.5336,
      "Petroleum": 97.3088,
      "Gas": 74.998,
      "Electricity": 31.994,
      "Bioenergy and wastes": 2.1633
     },
     "sector_ktoe": {
      "Domestic": 80.4957,
      "Transport": 84.5287,
      "Industrial, Commercial and other": 42.9195
     },
     "all_fuels_ktoe": 207.9439
    },
    "2007": {
     "electricity_consumption_mwh": 363286.31,
     "fuels_ktoe": {
      "Coal": 1.0107,
      "Manufactured fuels": 0.4944,
      "Petroleum": 98.8412,
      "Gas": 73.844,
      "Electricity": 31.237,
      "Bioenergy and wastes": 2.3112
     },
     "sector_ktoe": {
      "Domestic": 79.2078,
      "Transport": 86.2228,
      "Industrial, Commercial and other": 42.308
     },
     "all_fuels_ktoe": 207.7386
    },
    "2008": {
     "electricity_consumption_mwh": 367903.42,
     "fuels_ktoe": {
      "Coal": 1.0181,
      "Manufactured fuels": 0.5789,
      "Petroleum": 94.932,
      "Gas": 71.848,
      "Electricity": 31.634,
      "Bioenergy and wastes": 3.1496
     },
     "sector_ktoe": {
      "Domestic": 77.0388,
      "Transport": 85.2562,
      "Industrial, Commercial and other": 40.8656
     },
     "all_fuels_ktoe": 203.1606
    },
    "2009": {
     "electricity_consumption_mwh": 365753.9,
     "fuels_ktoe": {
      "Coal": 1.0811,
      "Manufactured fuels": 0.3856,
      "Petroleum": 91.1455,
      "Gas": 65.6184,
      "Electricity": 31.4492,
      "Bioenergy and wastes": 3.5109
     },
     "sector_ktoe": {
      "Domestic": 71.9163,
      "Transport": 82.8406,
      "Industrial, Commercial and other": 38.4348
     },
     "all_fuels_ktoe": 193.1917
    },
    "2010": {
     "electricity_consumption_mwh": 364400.809,
     "fuels_ktoe": {
      "Coal": 1.0875,
      "Manufactured fuels": 0.4309,
      "Petroleum": 89.7386,
      "Gas": 64.1433,
      "Electricity": 31.3328,
      "Bioenergy and wastes": 3.9983
     },
     "sector_ktoe": {
      "Domestic": 71.7575,
      "Transport": 80.6828,
      "Industrial, Commercial and other": 38.2911
     },
     "all_fuels_ktoe": 190.7314
    },
    "2011": {
     "electricity_consumption_mwh": 351212.645,
     "fuels_ktoe": {
      "Coal": 1.0815,
      "Manufactured fuels": 0.4002,
      "Petroleum": 87.716,
      "Gas": 61.4119,
      "Electricity": 30.1989,
      "Bioenergy and wastes": 3.8115
     },
     "sector_ktoe": {
      "Domestic": 68.746,
      "Transport": 79.9885,
      "Industrial, Commercial and other": 35.8854
     },
     "all_fuels_ktoe": 184.6199
    },
    "2012": {
     "electricity_consumption_mwh": 342003.73,
     "fuels_ktoe": {
      "Coal": 1.0277,
      "Manufactured fuels": 0.4042,
      "Petroleum": 85.7897,
      "Gas": 61.345,
      "Electricity": 29.407,
      "Bioenergy and wastes": 3.6723
     },
     "sector_ktoe": {
      "Domestic": 68.8746,
      "Transport": 77.7703,
      "Industrial, Commercial and other": 35.001
     },
     "all_fuels_ktoe": 181.6459
    },
    "2013": {
     "electricity_consumption_mwh": 341640.388,
     "fuels_ktoe": {
      "Coal": 1.0241,
      "Manufactured fuels": 0.4448,
      "Petroleum": 85.1945,
      "Gas": 60.6643,
      "Electricity": 29.3758,
      "Bioenergy and wastes": 4.061
     },
     "sector_ktoe": {
      "Domestic": 68.0985,
      "Transport": 77.7276,
      "Industrial, Commercial and other": 34.9383
     },
     "all_fuels_ktoe": 180.7645
    },
    "2014": {
     "electricity_consumption_mwh": 346714.46,
     "fuels_ktoe": {
      "Coal": 0.9286,
      "Manufactured fuels": 0.4175,
      "Petroleum": 85.7728,
      "Gas": 62.0215,
      "Electricity": 29.8121,
      "Bioenergy and wastes": 4.2753
     },
     "sector_ktoe": {
      "Domestic": 68.0563,
      "Transport": 78.9467,
      "Industrial, Commercial and other": 36.2247
     },
     "all_fuels_ktoe": 183.2277
    },
    "2015": {
     "electricity_consumption_mwh": 375220.093,
     "fuels_ktoe": {
      "Coal": 0.7897,
      "Manufactured fuels": 0.4004,
      "Petroleum": 88.319,
      "Gas": 60.0011,
      "Electricity": 32.2631,
      "Bioenergy and wastes": 3.973
     },
     "sector_ktoe": {
      "Domestic": 67.8252,
      "Transport": 80.2613,
      "Industrial, Commercial and other": 37.6599
     },
     "all_fuels_ktoe": 185.7464
    },
    "2016": {
     "electricity_consumption_mwh": 374025.116,
     "fuels_ktoe": {
      "Coal": 0.794,
      "Manufactured fuels": 0.3915,
      "Petroleum": 89.7526,
      "Gas": 60.3255,
      "Electricity": 32.1604,
      "Bioenergy and wastes": 4.2194
     },
     "sector_ktoe": {
      "Domestic": 68.423,
      "Transport": 82.0404,
      "Industrial, Commercial and other": 37.18
     },
     "all_fuels_ktoe": 187.6435
    },
    "2017": {
     "electricity_consumption_mwh": 395679.993,
     "fuels_ktoe": {
      "Coal": 0.7628,
      "Manufactured fuels": 0.4337,
      "Petroleum": 90.3262,
      "Gas": 60.9539,
      "Electricity": 34.0224,
      "Bioenergy and wastes": 4.2434
     },
     "sector_ktoe": {
      "Domestic": 68.3894,
      "Transport": 82.1503,
      "Industrial, Commercial and other": 40.2027
     },
     "all_fuels_ktoe": 190.7424
    },
    "2018": {
     "electricity_consumption_mwh": 409743.958,
     "fuels_ktoe": {
      "Coal": 0.7143,
      "Manufactured fuels": 0.4315,
      "Petroleum": 88.177,
      "Gas": 61.4153,
      "Electricity": 35.2316,
      "Bioenergy and wastes": 5.0832
     },
     "sector_ktoe": {
      "Domestic": 68.9247,
      "Transport": 80.4263,
      "Industrial, Commercial and other": 41.7019
     },
     "all_fuels_ktoe": 191.0529
    },
    "2019": {
     "electricity_consumption_mwh": 426232.025,
     "fuels_ktoe": {
      "Coal": 0.6436,
      "Manufactured fuels": 0.4107,
      "Petroleum": 88.9762,
      "Gas": 61.5192,
      "Electricity": 36.6494,
      "Bioenergy and wastes": 6.1084
     },
     "sector_ktoe": {
      "Domestic": 69.9803,
      "Transport": 82.6466,
      "Industrial, Commercial and other": 41.6805
     },
     "all_fuels_ktoe": 194.3074
    },
    "2020": {
     "electricity_consumption_mwh": 435484.039,
     "fuels_ktoe": {
      "Coal": 0.6249,
      "Manufactured fuels": 0.375,
      "Petroleum": 71.2138,
      "Gas": 62.5002,
      "Electricity": 37.4449,
      "Bioenergy and wastes": 5.7894
     },
     "sector_ktoe": {
      "Domestic": 71.6376,
      "Transport": 64.2819,
      "Industrial, Commercial and other": 42.0287
     },
     "all_fuels_ktoe": 177.9482
    },
    "2021": {
     "electricity_consumption_mwh": 449921.967,
     "fuels_ktoe": {
      "Coal": 0.6991,
      "Manufactured fuels": 0.36,
      "Petroleum": 77.8219,
      "Gas": 59.6143,
      "Electricity": 38.6863,
      "Bioenergy and wastes": 5.8882
     },
     "sector_ktoe": {
      "Domestic": 69.4915,
      "Transport": 70.5872,
      "Industrial, Commercial and other": 42.9912
     },
     "all_fuels_ktoe": 183.0699
    },
    "2022": {
     "electricity_consumption_mwh": 431655.518,
     "fuels_ktoe": {
      "Coal": 0.6464,
      "Manufactured fuels": 0.4211,
      "Petroleum": 78.0388,
      "Gas": 53.367,
      "Electricity": 37.1157,
      "Bioenergy and wastes": 7.0987
     },
     "sector_ktoe": {
      "Domestic": 61.8298,
      "Transport": 74.4081,
      "Industrial, Commercial and other": 40.4498
     },
     "all_fuels_ktoe": 176.6877
    },
    "2023": {
     "electricity_consumption_mwh": 433413.208,
     "fuels_ktoe": {
      "Coal": 0.3844,
      "Manufactured fuels": 0.4118,
      "Petroleum": 77.9818,
      "Gas": 53.0846,
      "Electricity": 37.2668,
      "Bioenergy and wastes": 7.8054
     },
     "sector_ktoe": {
      "Domestic": 62.3753,
      "Transport": 74.0767,
      "Industrial, Commercial and other": 40.4828
     },
     "all_fuels_ktoe": 176.9348
    },
    "2024": {
     "electricity_consumption_mwh": 446492.615,
     "fuels_ktoe": {
      "Coal": 0.1797,
      "Manufactured fuels": 0.4223,
      "Petroleum": 75.5632,
      "Gas": 53.8329,
      "Electricity": 38.3915,
      "Bioenergy and wastes": 7.7836
     },
     "sector_ktoe": {
      "Domestic": 63.484,
      "Transport": 71.8191,
      "Industrial, Commercial and other": 40.87
     },
     "all_fuels_ktoe": 176.1731
    }
   }
  },
  "rushmoor": {
   "name": "Rushmoor",
   "generation": {
    "2014": {
     "total_mwh": 1629.11,
     "by_technology_mwh": {
      "Solar": 1629.11,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2015": {
     "total_mwh": 2091.16,
     "by_technology_mwh": {
      "Solar": 2091.16,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 2431.7,
     "by_technology_mwh": {
      "Solar": 2431.7,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2017": {
     "total_mwh": 2527.6,
     "by_technology_mwh": {
      "Solar": 2527.6,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2018": {
     "total_mwh": 2889.61,
     "by_technology_mwh": {
      "Solar": 2889.61,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2019": {
     "total_mwh": 3471.99,
     "by_technology_mwh": {
      "Solar": 3471.99,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2020": {
     "total_mwh": 2471.82,
     "by_technology_mwh": {
      "Solar": 2471.82,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2021": {
     "total_mwh": 3309.45,
     "by_technology_mwh": {
      "Solar": 3309.45,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2022": {
     "total_mwh": 4518.4,
     "by_technology_mwh": {
      "Solar": 4518.4,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2023": {
     "total_mwh": 4681.48,
     "by_technology_mwh": {
      "Solar": 4681.48,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2024": {
     "total_mwh": 5412.07,
     "by_technology_mwh": {
      "Solar": 5412.07,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2025": {
     "total_mwh": 9179.73,
     "by_technology_mwh": {
      "Solar": 9179.73,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 491867.59,
     "fuels_ktoe": {
      "Coal": 1.3243,
      "Manufactured fuels": 0.4184,
      "Petroleum": 59.6959,
      "Gas": 77.778,
      "Electricity": 42.293,
      "Bioenergy and wastes": 1.8383
     },
     "sector_ktoe": {
      "Domestic": 67.5801,
      "Transport": 51.1457,
      "Industrial, Commercial and other": 64.6222
     },
     "all_fuels_ktoe": 183.348
    },
    "2006": {
     "electricity_consumption_mwh": 502288.07,
     "fuels_ktoe": {
      "Coal": 1.2295,
      "Manufactured fuels": 0.3981,
      "Petroleum": 60.8025,
      "Gas": 75.471,
      "Electricity": 43.189,
      "Bioenergy and wastes": 2.3443
     },
     "sector_ktoe": {
      "Domestic": 67.2977,
      "Transport": 52.7238,
      "Industrial, Commercial and other": 63.4129
     },
     "all_fuels_ktoe": 183.4344
    },
    "2007": {
     "electricity_consumption_mwh": 483773.11,
     "fuels_ktoe": {
      "Coal": 1.3118,
      "Manufactured fuels": 0.3654,
      "Petroleum": 60.8836,
      "Gas": 74.392,
      "Electricity": 41.597,
      "Bioenergy and wastes": 1.908
     },
     "sector_ktoe": {
      "Domestic": 66.266,
      "Transport": 52.8975,
      "Industrial, Commercial and other": 61.2943
     },
     "all_fuels_ktoe": 180.4578
    },
    "2008": {
     "electricity_consumption_mwh": 462897.26,
     "fuels_ktoe": {
      "Coal": 1.5042,
      "Manufactured fuels": 0.4293,
      "Petroleum": 57.853,
      "Gas": 71.667,
      "Electricity": 39.802,
      "Bioenergy and wastes": 2.3715
     },
     "sector_ktoe": {
      "Domestic": 63.8285,
      "Transport": 52.4481,
      "Industrial, Commercial and other": 57.3503
     },
     "all_fuels_ktoe": 173.627
    },
    "2009": {
     "electricity_consumption_mwh": 458410.624,
     "fuels_ktoe": {
      "Coal": 1.4073,
      "Manufactured fuels": 0.2895,
      "Petroleum": 55.3269,
      "Gas": 62.5573,
      "Electricity": 39.4162,
      "Bioenergy and wastes": 2.3139
     },
     "sector_ktoe": {
      "Domestic": 59.1328,
      "Transport": 50.899,
      "Industrial, Commercial and other": 51.2794
     },
     "all_fuels_ktoe": 161.3112
    },
    "2010": {
     "electricity_consumption_mwh": 440101.61,
     "fuels_ktoe": {
      "Coal": 2.3065,
      "Manufactured fuels": 0.4072,
      "Petroleum": 55.6612,
      "Gas": 65.3086,
      "Electricity": 37.8419,
      "Bioenergy and wastes": 2.8169
     },
     "sector_ktoe": {
      "Domestic": 58.406,
      "Transport": 50.3234,
      "Industrial, Commercial and other": 55.6128
     },
     "all_fuels_ktoe": 164.3422
    },
    "2011": {
     "electricity_consumption_mwh": 411103.694,
     "fuels_ktoe": {
      "Coal": 1.9198,
      "Manufactured fuels": 0.2997,
      "Petroleum": 53.7264,
      "Gas": 62.5468,
      "Electricity": 35.3486,
      "Bioenergy and wastes": 2.6843
     },
     "sector_ktoe": {
      "Domestic": 56.3192,
      "Transport": 49.1535,
      "Industrial, Commercial and other": 51.0529
     },
     "all_fuels_ktoe": 156.5255
    },
    "2012": {
     "electricity_consumption_mwh": 413764.294,
     "fuels_ktoe": {
      "Coal": 1.9671,
      "Manufactured fuels": 0.3714,
      "Petroleum": 53.7546,
      "Gas": 59.6287,
      "Electricity": 35.5773,
      "Bioenergy and wastes": 2.6583
     },
     "sector_ktoe": {
      "Domestic": 56.434,
      "Transport": 49.4337,
      "Industrial, Commercial and other": 48.0898
     },
     "all_fuels_ktoe": 153.9575
    },
    "2013": {
     "electricity_consumption_mwh": 397611.86,
     "fuels_ktoe": {
      "Coal": 2.7842,
      "Manufactured fuels": 0.5551,
      "Petroleum": 53.0186,
      "Gas": 56.4009,
      "Electricity": 34.1885,
      "Bioenergy and wastes": 2.8651
     },
     "sector_ktoe": {
      "Domestic": 55.3879,
      "Transport": 49.0944,
      "Industrial, Commercial and other": 45.33
     },
     "all_fuels_ktoe": 149.8123
    },
    "2014": {
     "electricity_consumption_mwh": 411374.827,
     "fuels_ktoe": {
      "Coal": 3.0455,
      "Manufactured fuels": 0.4006,
      "Petroleum": 54.4711,
      "Gas": 57.2451,
      "Electricity": 35.3719,
      "Bioenergy and wastes": 3.3901
     },
     "sector_ktoe": {
      "Domestic": 55.2005,
      "Transport": 50.2224,
      "Industrial, Commercial and other": 48.5013
     },
     "all_fuels_ktoe": 153.9243
    },
    "2015": {
     "electricity_consumption_mwh": 405387.177,
     "fuels_ktoe": {
      "Coal": 2.4653,
      "Manufactured fuels": 0.313,
      "Petroleum": 55.5701,
      "Gas": 58.8139,
      "Electricity": 34.857,
      "Bioenergy and wastes": 3.2147
     },
     "sector_ktoe": {
      "Domestic": 54.3907,
      "Transport": 50.862,
      "Industrial, Commercial and other": 49.9814
     },
     "all_fuels_ktoe": 155.234
    },
    "2016": {
     "electricity_consumption_mwh": 390118.835,
     "fuels_ktoe": {
      "Coal": 2.5273,
      "Manufactured fuels": 0.3083,
      "Petroleum": 55.066,
      "Gas": 56.4817,
      "Electricity": 33.5442,
      "Bioenergy and wastes": 3.8198
     },
     "sector_ktoe": {
      "Domestic": 54.0623,
      "Transport": 50.7971,
      "Industrial, Commercial and other": 46.8879
     },
     "all_fuels_ktoe": 151.7473
    },
    "2017": {
     "electricity_consumption_mwh": 375497.589,
     "fuels_ktoe": {
      "Coal": 2.5287,
      "Manufactured fuels": 0.3387,
      "Petroleum": 55.5286,
      "Gas": 56.0531,
      "Electricity": 32.287,
      "Bioenergy and wastes": 4.2843
     },
     "sector_ktoe": {
      "Domestic": 53.9195,
      "Transport": 51.3379,
      "Industrial, Commercial and other": 45.763
     },
     "all_fuels_ktoe": 151.0204
    },
    "2018": {
     "electricity_consumption_mwh": 386290.924,
     "fuels_ktoe": {
      "Coal": 2.2871,
      "Manufactured fuels": 0.3462,
      "Petroleum": 56.0128,
      "Gas": 57.4738,
      "Electricity": 33.215,
      "Bioenergy and wastes": 5.939
     },
     "sector_ktoe": {
      "Domestic": 54.1603,
      "Transport": 51.2879,
      "Industrial, Commercial and other": 49.8256
     },
     "all_fuels_ktoe": 155.2738
    },
    "2019": {
     "electricity_consumption_mwh": 366174.927,
     "fuels_ktoe": {
      "Coal": 0.787,
      "Manufactured fuels": 0.3354,
      "Petroleum": 55.2384,
      "Gas": 58.8144,
      "Electricity": 31.4854,
      "Bioenergy and wastes": 5.4132
     },
     "sector_ktoe": {
      "Domestic": 54.7542,
      "Transport": 51.3603,
      "Industrial, Commercial and other": 45.9592
     },
     "all_fuels_ktoe": 152.0737
    },
    "2020": {
     "electricity_consumption_mwh": 354237.366,
     "fuels_ktoe": {
      "Coal": 0.7319,
      "Manufactured fuels": 0.3064,
      "Petroleum": 43.8138,
      "Gas": 61.0512,
      "Electricity": 30.4589,
      "Bioenergy and wastes": 5.2764
     },
     "sector_ktoe": {
      "Domestic": 56.0936,
      "Transport": 39.714,
      "Industrial, Commercial and other": 45.8311
     },
     "all_fuels_ktoe": 141.6387
    },
    "2021": {
     "electricity_consumption_mwh": 349393.005,
     "fuels_ktoe": {
      "Coal": 0.6518,
      "Manufactured fuels": 0.2965,
      "Petroleum": 46.6414,
      "Gas": 59.9639,
      "Electricity": 30.0424,
      "Bioenergy and wastes": 4.5313
     },
     "sector_ktoe": {
      "Domestic": 54.0831,
      "Transport": 41.6667,
      "Industrial, Commercial and other": 46.3776
     },
     "all_fuels_ktoe": 142.1273
    },
    "2022": {
     "electricity_consumption_mwh": 333959.717,
     "fuels_ktoe": {
      "Coal": 0.614,
      "Manufactured fuels": 0.353,
      "Petroleum": 46.2916,
      "Gas": 52.4349,
      "Electricity": 28.7154,
      "Bioenergy and wastes": 4.9977
     },
     "sector_ktoe": {
      "Domestic": 48.515,
      "Transport": 43.6031,
      "Industrial, Commercial and other": 41.2884
     },
     "all_fuels_ktoe": 133.4065
    },
    "2023": {
     "electricity_consumption_mwh": 343241.455,
     "fuels_ktoe": {
      "Coal": 0.4144,
      "Manufactured fuels": 0.3401,
      "Petroleum": 47.3414,
      "Gas": 49.8318,
      "Electricity": 29.5135,
      "Bioenergy and wastes": 5.5031
     },
     "sector_ktoe": {
      "Domestic": 49.1982,
      "Transport": 43.1744,
      "Industrial, Commercial and other": 40.5715
     },
     "all_fuels_ktoe": 132.9442
    },
    "2024": {
     "electricity_consumption_mwh": 358769.409,
     "fuels_ktoe": {
      "Coal": 0.1121,
      "Manufactured fuels": 0.3485,
      "Petroleum": 47.7044,
      "Gas": 49.4809,
      "Electricity": 30.8486,
      "Bioenergy and wastes": 4.8476
     },
     "sector_ktoe": {
      "Domestic": 49.6189,
      "Transport": 43.1312,
      "Industrial, Commercial and other": 40.592
     },
     "all_fuels_ktoe": 133.3421
    }
   }
  },
  "fareham": {
   "name": "Fareham",
   "generation": {
    "2014": {
     "total_mwh": 22805.01,
     "by_technology_mwh": {
      "Solar": 22805.01,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2015": {
     "total_mwh": 26131.35,
     "by_technology_mwh": {
      "Solar": 26131.35,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 25734.68,
     "by_technology_mwh": {
      "Solar": 25734.68,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2017": {
     "total_mwh": 23076.29,
     "by_technology_mwh": {
      "Solar": 23076.29,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2018": {
     "total_mwh": 26108.14,
     "by_technology_mwh": {
      "Solar": 26108.14,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2019": {
     "total_mwh": 27399.25,
     "by_technology_mwh": {
      "Solar": 27399.25,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2020": {
     "total_mwh": 27705.01,
     "by_technology_mwh": {
      "Solar": 27705.01,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2021": {
     "total_mwh": 27013.32,
     "by_technology_mwh": {
      "Solar": 27013.32,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2022": {
     "total_mwh": 30795.13,
     "by_technology_mwh": {
      "Solar": 30795.13,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2023": {
     "total_mwh": 31435.58,
     "by_technology_mwh": {
      "Solar": 31435.58,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2024": {
     "total_mwh": 26538.18,
     "by_technology_mwh": {
      "Solar": 26538.18,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2025": {
     "total_mwh": 37310.17,
     "by_technology_mwh": {
      "Solar": 37310.17,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 544388.67,
     "fuels_ktoe": {
      "Coal": 1.5505,
      "Manufactured fuels": 0.6718,
      "Petroleum": 89.3111,
      "Gas": 82.82,
      "Electricity": 46.809,
      "Bioenergy and wastes": 1.7226
     },
     "sector_ktoe": {
      "Domestic": 87.0754,
      "Transport": 78.1105,
      "Industrial, Commercial and other": 57.699
     },
     "all_fuels_ktoe": 222.885
    },
    "2006": {
     "electricity_consumption_mwh": 532735.41,
     "fuels_ktoe": {
      "Coal": 1.3994,
      "Manufactured fuels": 0.6434,
      "Petroleum": 89.8048,
      "Gas": 80.634,
      "Electricity": 45.807,
      "Bioenergy and wastes": 2.1611
     },
     "sector_ktoe": {
      "Domestic": 85.5569,
      "Transport": 79.3661,
      "Industrial, Commercial and other": 55.5267
     },
     "all_fuels_ktoe": 220.4496
    },
    "2007": {
     "electricity_consumption_mwh": 518244.43,
     "fuels_ktoe": {
      "Coal": 1.3766,
      "Manufactured fuels": 0.5988,
      "Petroleum": 89.1332,
      "Gas": 78.283,
      "Electricity": 44.561,
      "Bioenergy and wastes": 2.3324
     },
     "sector_ktoe": {
      "Domestic": 83.3136,
      "Transport": 78.9471,
      "Industrial, Commercial and other": 54.0253
     },
     "all_fuels_ktoe": 216.286
    },
    "2008": {
     "electricity_consumption_mwh": 529153.37,
     "fuels_ktoe": {
      "Coal": 1.5301,
      "Manufactured fuels": 0.6881,
      "Petroleum": 84.6044,
      "Gas": 75.098,
      "Electricity": 45.499,
      "Bioenergy and wastes": 3.0714
     },
     "sector_ktoe": {
      "Domestic": 80.6959,
      "Transport": 77.4509,
      "Industrial, Commercial and other": 52.3451
     },
     "all_fuels_ktoe": 210.4919
    },
    "2009": {
     "electricity_consumption_mwh": 500871.99,
     "fuels_ktoe": {
      "Coal": 1.6362,
      "Manufactured fuels": 0.463,
      "Petroleum": 83.1646,
      "Gas": 67.8604,
      "Electricity": 43.0672,
      "Bioenergy and wastes": 3.4153
     },
     "sector_ktoe": {
      "Domestic": 75.1656,
      "Transport": 77.2582,
      "Industrial, Commercial and other": 47.1829
     },
     "all_fuels_ktoe": 199.6067
    },
    "2010": {
     "electricity_consumption_mwh": 510011.381,
     "fuels_ktoe": {
      "Coal": 1.8552,
      "Manufactured fuels": 0.5501,
      "Petroleum": 82.1218,
      "Gas": 66.9635,
      "Electricity": 43.8531,
      "Bioenergy and wastes": 3.9951
     },
     "sector_ktoe": {
      "Domestic": 75.3168,
      "Transport": 75.5089,
      "Industrial, Commercial and other": 48.5131
     },
     "all_fuels_ktoe": 199.3388
    },
    "2011": {
     "electricity_consumption_mwh": 450562.136,
     "fuels_ktoe": {
      "Coal": 1.6665,
      "Manufactured fuels": 0.483,
      "Petroleum": 81.2394,
      "Gas": 65.5177,
      "Electricity": 38.7414,
      "Bioenergy and wastes": 3.7768
     },
     "sector_ktoe": {
      "Domestic": 71.0896,
      "Transport": 74.2628,
      "Industrial, Commercial and other": 46.0723
     },
     "all_fuels_ktoe": 191.4247
    },
    "2012": {
     "electricity_consumption_mwh": 440917.15,
     "fuels_ktoe": {
      "Coal": 1.5919,
      "Manufactured fuels": 0.5253,
      "Petroleum": 81.4676,
      "Gas": 65.5939,
      "Electricity": 37.9121,
      "Bioenergy and wastes": 3.8209
     },
     "sector_ktoe": {
      "Domestic": 71.8994,
      "Transport": 76.1428,
      "Industrial, Commercial and other": 42.8694
     },
     "all_fuels_ktoe": 190.9117
    },
    "2013": {
     "electricity_consumption_mwh": 439514.812,
     "fuels_ktoe": {
      "Coal": 1.8608,
      "Manufactured fuels": 0.6262,
      "Petroleum": 79.5465,
      "Gas": 63.3867,
      "Electricity": 37.7915,
      "Bioenergy and wastes": 4.18
     },
     "sector_ktoe": {
      "Domestic": 70.1591,
      "Transport": 74.4332,
      "Industrial, Commercial and other": 42.7992
     },
     "all_fuels_ktoe": 187.3916
    },
    "2014": {
     "electricity_consumption_mwh": 436913.238,
     "fuels_ktoe": {
      "Coal": 1.7387,
      "Manufactured fuels": 0.5409,
      "Petroleum": 81.1957,
      "Gas": 62.6189,
      "Electricity": 37.5678,
      "Bioenergy and wastes": 4.3513
     },
     "sector_ktoe": {
      "Domestic": 69.886,
      "Transport": 75.2846,
      "Industrial, Commercial and other": 42.8427
     },
     "all_fuels_ktoe": 188.0133
    },
    "2015": {
     "electricity_consumption_mwh": 439096.344,
     "fuels_ktoe": {
      "Coal": 1.431,
      "Manufactured fuels": 0.4796,
      "Petroleum": 83.6905,
      "Gas": 61.7365,
      "Electricity": 37.7555,
      "Bioenergy and wastes": 4.0924
     },
     "sector_ktoe": {
      "Domestic": 69.2859,
      "Transport": 76.8772,
      "Industrial, Commercial and other": 43.0223
     },
     "all_fuels_ktoe": 189.1854
    },
    "2016": {
     "electricity_consumption_mwh": 426800.934,
     "fuels_ktoe": {
      "Coal": 1.4291,
      "Manufactured fuels": 0.4711,
      "Petroleum": 83.2618,
      "Gas": 61.3696,
      "Electricity": 36.6983,
      "Bioenergy and wastes": 4.1637
     },
     "sector_ktoe": {
      "Domestic": 68.7775,
      "Transport": 76.8054,
      "Industrial, Commercial and other": 41.8106
     },
     "all_fuels_ktoe": 187.3935
    },
    "2017": {
     "electricity_consumption_mwh": 430728.18,
     "fuels_ktoe": {
      "Coal": 1.4213,
      "Manufactured fuels": 0.5202,
      "Petroleum": 82.0695,
      "Gas": 62.1482,
      "Electricity": 37.036,
      "Bioenergy and wastes": 4.3532
     },
     "sector_ktoe": {
      "Domestic": 69.6095,
      "Transport": 77.7009,
      "Industrial, Commercial and other": 40.238
     },
     "all_fuels_ktoe": 187.5483
    },
    "2018": {
     "electricity_consumption_mwh": 427536.896,
     "fuels_ktoe": {
      "Coal": 1.5093,
      "Manufactured fuels": 0.5278,
      "Petroleum": 78.57,
      "Gas": 71.8931,
      "Electricity": 36.7616,
      "Bioenergy and wastes": 5.5015
     },
     "sector_ktoe": {
      "Domestic": 69.0848,
      "Transport": 74.0684,
      "Industrial, Commercial and other": 51.6101
     },
     "all_fuels_ktoe": 194.7632
    },
    "2019": {
     "electricity_consumption_mwh": 418737.915,
     "fuels_ktoe": {
      "Coal": 1.308,
      "Manufactured fuels": 0.5924,
      "Petroleum": 76.4341,
      "Gas": 67.2761,
      "Electricity": 36.005,
      "Bioenergy and wastes": 6.3725
     },
     "sector_ktoe": {
      "Domestic": 69.5798,
      "Transport": 73.5425,
      "Industrial, Commercial and other": 44.8658
     },
     "all_fuels_ktoe": 187.9881
    },
    "2020": {
     "electricity_consumption_mwh": 402047.668,
     "fuels_ktoe": {
      "Coal": 1.2039,
      "Manufactured fuels": 0.5845,
      "Petroleum": 59.7001,
      "Gas": 65.6632,
      "Electricity": 34.5699,
      "Bioenergy and wastes": 6.3799
     },
     "sector_ktoe": {
      "Domestic": 71.1971,
      "Transport": 56.3854,
      "Industrial, Commercial and other": 40.5189
     },
     "all_fuels_ktoe": 168.1014
    },
    "2021": {
     "electricity_consumption_mwh": 395192.993,
     "fuels_ktoe": {
      "Coal": 1.0094,
      "Manufactured fuels": 0.541,
      "Petroleum": 66.0684,
      "Gas": 63.7308,
      "Electricity": 33.9805,
      "Bioenergy and wastes": 6.0037
     },
     "sector_ktoe": {
      "Domestic": 66.9903,
      "Transport": 61.871,
      "Industrial, Commercial and other": 42.4725
     },
     "all_fuels_ktoe": 171.3337
    },
    "2022": {
     "electricity_consumption_mwh": 380255.31,
     "fuels_ktoe": {
      "Coal": 0.9406,
      "Manufactured fuels": 0.6184,
      "Petroleum": 68.0911,
      "Gas": 53.8027,
      "Electricity": 32.6961,
      "Bioenergy and wastes": 7.2922
     },
     "sector_ktoe": {
      "Domestic": 59.7511,
      "Transport": 66.2213,
      "Industrial, Commercial and other": 37.4686
     },
     "all_fuels_ktoe": 163.441
    },
    "2023": {
     "electricity_consumption_mwh": 387060.425,
     "fuels_ktoe": {
      "Coal": 0.6345,
      "Manufactured fuels": 0.5782,
      "Petroleum": 67.922,
      "Gas": 54.583,
      "Electricity": 33.2812,
      "Bioenergy and wastes": 8.0397
     },
     "sector_ktoe": {
      "Domestic": 61.2091,
      "Transport": 66.4983,
      "Industrial, Commercial and other": 37.3312
     },
     "all_fuels_ktoe": 165.0385
    },
    "2024": {
     "electricity_consumption_mwh": 390998.047,
     "fuels_ktoe": {
      "Coal": 0.1974,
      "Manufactured fuels": 0.5398,
      "Petroleum": 68.4761,
      "Gas": 53.6689,
      "Electricity": 33.6198,
      "Bioenergy and wastes": 7.3425
     },
     "sector_ktoe": {
      "Domestic": 60.5537,
      "Transport": 65.0307,
      "Industrial, Commercial and other": 38.2601
     },
     "all_fuels_ktoe": 163.8445
    }
   }
  },
  "gosport": {
   "name": "Gosport",
   "generation": {
    "2014": {
     "total_mwh": 1801.72,
     "by_technology_mwh": {
      "Solar": 1801.72,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2015": {
     "total_mwh": 2460.92,
     "by_technology_mwh": {
      "Solar": 2460.92,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 3064.44,
     "by_technology_mwh": {
      "Solar": 3064.44,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2017": {
     "total_mwh": 3277.25,
     "by_technology_mwh": {
      "Solar": 3277.25,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2018": {
     "total_mwh": 3747.1,
     "by_technology_mwh": {
      "Solar": 3747.1,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2019": {
     "total_mwh": 3669.58,
     "by_technology_mwh": {
      "Solar": 3669.58,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2020": {
     "total_mwh": 3156.54,
     "by_technology_mwh": {
      "Solar": 3156.54,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2021": {
     "total_mwh": 3569.77,
     "by_technology_mwh": {
      "Solar": 3569.77,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2022": {
     "total_mwh": 4908.99,
     "by_technology_mwh": {
      "Solar": 4908.99,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2023": {
     "total_mwh": 4985.07,
     "by_technology_mwh": {
      "Solar": 4985.07,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2024": {
     "total_mwh": 5824.43,
     "by_technology_mwh": {
      "Solar": 5824.43,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    },
    "2025": {
     "total_mwh": 8191.61,
     "by_technology_mwh": {
      "Solar": 8191.61,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 333536.77,
     "fuels_ktoe": {
      "Coal": 1.1778,
      "Manufactured fuels": 0.6982,
      "Petroleum": 29.5421,
      "Gas": 54.806,
      "Electricity": 28.679,
      "Bioenergy and wastes": 1.5884
     },
     "sector_ktoe": {
      "Domestic": 54.4643,
      "Transport": 25.1466,
      "Industrial, Commercial and other": 36.8806
     },
     "all_fuels_ktoe": 116.4915
    },
    "2006": {
     "electricity_consumption_mwh": 325442.29,
     "fuels_ktoe": {
      "Coal": 1.0726,
      "Manufactured fuels": 0.8162,
      "Petroleum": 29.2149,
      "Gas": 54.599,
      "Electricity": 27.983,
      "Bioenergy and wastes": 1.9207
     },
     "sector_ktoe": {
      "Domestic": 54.7643,
      "Transport": 24.8365,
      "Industrial, Commercial and other": 36.0056
     },
     "all_fuels_ktoe": 115.6064
    },
    "2007": {
     "electricity_consumption_mwh": 313021.45,
     "fuels_ktoe": {
      "Coal": 1.3675,
      "Manufactured fuels": 0.7766,
      "Petroleum": 29.4269,
      "Gas": 52.35,
      "Electricity": 26.915,
      "Bioenergy and wastes": 1.318
     },
     "sector_ktoe": {
      "Domestic": 52.5742,
      "Transport": 25.4677,
      "Industrial, Commercial and other": 34.1111
     },
     "all_fuels_ktoe": 112.153
    },
    "2008": {
     "electricity_consumption_mwh": 311463.03,
     "fuels_ktoe": {
      "Coal": 1.5348,
      "Manufactured fuels": 0.8487,
      "Petroleum": 26.8538,
      "Gas": 50.135,
      "Electricity": 26.781,
      "Bioenergy and wastes": 1.4198
     },
     "sector_ktoe": {
      "Domestic": 50.9529,
      "Transport": 24.3854,
      "Industrial, Commercial and other": 32.2357
     },
     "all_fuels_ktoe": 107.574
    },
    "2009": {
     "electricity_consumption_mwh": 296241.004,
     "fuels_ktoe": {
      "Coal": 1.334,
      "Manufactured fuels": 0.5817,
      "Petroleum": 26.0389,
      "Gas": 43.6582,
      "Electricity": 25.4721,
      "Bioenergy and wastes": 1.3056
     },
     "sector_ktoe": {
      "Domestic": 47.6974,
      "Transport": 23.8392,
      "Industrial, Commercial and other": 26.855
     },
     "all_fuels_ktoe": 98.3915
    },
    "2010": {
     "electricity_consumption_mwh": 292073.092,
     "fuels_ktoe": {
      "Coal": 1.8667,
      "Manufactured fuels": 0.6592,
      "Petroleum": 25.5353,
      "Gas": 42.888,
      "Electricity": 25.1138,
      "Bioenergy and wastes": 1.5808
     },
     "sector_ktoe": {
      "Domestic": 47.6036,
      "Transport": 23.4023,
      "Industrial, Commercial and other": 26.6379
     },
     "all_fuels_ktoe": 97.6437
    },
    "2011": {
     "electricity_consumption_mwh": 282087.823,
     "fuels_ktoe": {
      "Coal": 2.0774,
      "Manufactured fuels": 0.6044,
      "Petroleum": 25.1823,
      "Gas": 40.257,
      "Electricity": 24.2552,
      "Bioenergy and wastes": 1.622
     },
     "sector_ktoe": {
      "Domestic": 44.9783,
      "Transport": 23.1187,
      "Industrial, Commercial and other": 25.9013
     },
     "all_fuels_ktoe": 93.9982
    },
    "2012": {
     "electricity_consumption_mwh": 285506.931,
     "fuels_ktoe": {
      "Coal": 2.4514,
      "Manufactured fuels": 0.524,
      "Petroleum": 25.0297,
      "Gas": 39.3738,
      "Electricity": 24.5492,
      "Bioenergy and wastes": 1.6116
     },
     "sector_ktoe": {
      "Domestic": 44.7693,
      "Transport": 23.2115,
      "Industrial, Commercial and other": 25.559
     },
     "all_fuels_ktoe": 93.5397
    },
    "2013": {
     "electricity_consumption_mwh": 285198.787,
     "fuels_ktoe": {
      "Coal": 2.8516,
      "Manufactured fuels": 0.5836,
      "Petroleum": 24.4624,
      "Gas": 39.74,
      "Electricity": 24.5227,
      "Bioenergy and wastes": 1.7225
     },
     "sector_ktoe": {
      "Domestic": 43.4101,
      "Transport": 22.8217,
      "Industrial, Commercial and other": 27.651
     },
     "all_fuels_ktoe": 93.8828
    },
    "2014": {
     "electricity_consumption_mwh": 287374.769,
     "fuels_ktoe": {
      "Coal": 2.9276,
      "Manufactured fuels": 0.5558,
      "Petroleum": 25.0341,
      "Gas": 38.5394,
      "Electricity": 24.7098,
      "Bioenergy and wastes": 2.4321
     },
     "sector_ktoe": {
      "Domestic": 43.2479,
      "Transport": 23.1102,
      "Industrial, Commercial and other": 27.8406
     },
     "all_fuels_ktoe": 94.1987
    },
    "2015": {
     "electricity_consumption_mwh": 288146.912,
     "fuels_ktoe": {
      "Coal": 2.4941,
      "Manufactured fuels": 0.4924,
      "Petroleum": 25.1611,
      "Gas": 37.6105,
      "Electricity": 24.7762,
      "Bioenergy and wastes": 2.5145
     },
     "sector_ktoe": {
      "Domestic": 43.276,
      "Transport": 23.1967,
      "Industrial, Commercial and other": 26.5761
     },
     "all_fuels_ktoe": 93.0488
    },
    "2016": {
     "electricity_consumption_mwh": 280072.235,
     "fuels_ktoe": {
      "Coal": 2.5208,
      "Manufactured fuels": 0.4698,
      "Petroleum": 25.3701,
      "Gas": 37.1477,
      "Electricity": 24.0819,
      "Bioenergy and wastes": 3.3855
     },
     "sector_ktoe": {
      "Domestic": 42.6359,
      "Transport": 23.7451,
      "Industrial, Commercial and other": 26.5947
     },
     "all_fuels_ktoe": 92.9757
    },
    "2017": {
     "electricity_consumption_mwh": 281801.605,
     "fuels_ktoe": {
      "Coal": 2.0786,
      "Manufactured fuels": 0.5218,
      "Petroleum": 25.1883,
      "Gas": 38.2106,
      "Electricity": 24.2306,
      "Bioenergy and wastes": 3.1354
     },
     "sector_ktoe": {
      "Domestic": 43.0971,
      "Transport": 23.7758,
      "Industrial, Commercial and other": 26.4923
     },
     "all_fuels_ktoe": 93.3653
    },
    "2018": {
     "electricity_consumption_mwh": 274470.062,
     "fuels_ktoe": {
      "Coal": 0.7237,
      "Manufactured fuels": 0.5193,
      "Petroleum": 24.8236,
      "Gas": 37.1171,
      "Electricity": 23.6002,
      "Bioenergy and wastes": 3.9754
     },
     "sector_ktoe": {
      "Domestic": 42.4769,
      "Transport": 23.2042,
      "Industrial, Commercial and other": 25.0781
     },
     "all_fuels_ktoe": 90.7592
    },
    "2019": {
     "electricity_consumption_mwh": 268340.027,
     "fuels_ktoe": {
      "Coal": 0.6107,
      "Manufactured fuels": 0.4659,
      "Petroleum": 24.7138,
      "Gas": 36.8845,
      "Electricity": 23.0731,
      "Bioenergy and wastes": 4.1881
     },
     "sector_ktoe": {
      "Domestic": 42.734,
      "Transport": 23.1793,
      "Industrial, Commercial and other": 24.0229
     },
     "all_fuels_ktoe": 89.9361
    },
    "2020": {
     "electricity_consumption_mwh": 255600.067,
     "fuels_ktoe": {
      "Coal": 0.5878,
      "Manufactured fuels": 0.4596,
      "Petroleum": 20.3024,
      "Gas": 37.816,
      "Electricity": 21.9776,
      "Bioenergy and wastes": 4.0164
     },
     "sector_ktoe": {
      "Domestic": 43.6928,
      "Transport": 18.9114,
      "Industrial, Commercial and other": 22.5556
     },
     "all_fuels_ktoe": 85.1598
    },
    "2021": {
     "electricity_consumption_mwh": 249512.65,
     "fuels_ktoe": {
      "Coal": 0.5526,
      "Manufactured fuels": 0.3964,
      "Petroleum": 20.5886,
      "Gas": 35.8289,
      "Electricity": 21.4542,
      "Bioenergy and wastes": 3.2703
     },
     "sector_ktoe": {
      "Domestic": 40.9652,
      "Transport": 18.8761,
      "Industrial, Commercial and other": 22.2496
     },
     "all_fuels_ktoe": 82.0909
    },
    "2022": {
     "electricity_consumption_mwh": 234303.284,
     "fuels_ktoe": {
      "Coal": 0.5355,
      "Manufactured fuels": 0.4289,
      "Petroleum": 20.1304,
      "Gas": 31.9924,
      "Electricity": 20.1465,
      "Bioenergy and wastes": 3.1814
     },
     "sector_ktoe": {
      "Domestic": 36.4528,
      "Transport": 19.1423,
      "Industrial, Commercial and other": 20.82
     },
     "all_fuels_ktoe": 76.4151
    },
    "2023": {
     "electricity_consumption_mwh": 233430.481,
     "fuels_ktoe": {
      "Coal": 0.3243,
      "Manufactured fuels": 0.3956,
      "Petroleum": 19.6193,
      "Gas": 32.1146,
      "Electricity": 20.0714,
      "Bioenergy and wastes": 3.3487
     },
     "sector_ktoe": {
      "Domestic": 37.0786,
      "Transport": 18.7229,
      "Industrial, Commercial and other": 20.0722
     },
     "all_fuels_ktoe": 75.8738
    },
    "2024": {
     "electricity_consumption_mwh": 229367.859,
     "fuels_ktoe": {
      "Coal": 0.1993,
      "Manufactured fuels": 0.366,
      "Petroleum": 19.4628,
      "Gas": 31.41,
      "Electricity": 19.7221,
      "Bioenergy and wastes": 3.0965
     },
     "sector_ktoe": {
      "Domestic": 36.4688,
      "Transport": 18.2907,
      "Industrial, Commercial and other": 19.4971
     },
     "all_fuels_ktoe": 74.2566
    }
   }
  },
  "havant": {
   "name": "Havant",
   "generation": {
    "2014": {
     "total_mwh": 24437.2,
     "by_technology_mwh": {
      "Solar": 4969.2,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 19468.0,
      "Other": 0.0
     }
    },
    "2015": {
     "total_mwh": 26345.77,
     "by_technology_mwh": {
      "Solar": 6808.77,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 19537.0,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 25377.8,
     "by_technology_mwh": {
      "Solar": 7717.8,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 17660.0,
      "Other": 0.0
     }
    },
    "2017": {
     "total_mwh": 25180.65,
     "by_technology_mwh": {
      "Solar": 8156.65,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 17024.0,
      "Other": 0.0
     }
    },
    "2018": {
     "total_mwh": 24671.13,
     "by_technology_mwh": {
      "Solar": 9059.13,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 15612.0,
      "Other": 0.0
     }
    },
    "2019": {
     "total_mwh": 8704.13,
     "by_technology_mwh": {
      "Solar": 8704.13,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 2.1
      }
     }
    },
    "2020": {
     "total_mwh": 7637.27,
     "by_technology_mwh": {
      "Solar": 7637.27,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 2.1
      }
     }
    },
    "2021": {
     "total_mwh": 8227.58,
     "by_technology_mwh": {
      "Solar": 8227.58,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 2.1
      }
     }
    },
    "2022": {
     "total_mwh": 10720.12,
     "by_technology_mwh": {
      "Solar": 10720.12,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 2.1
      }
     }
    },
    "2023": {
     "total_mwh": 10765.5,
     "by_technology_mwh": {
      "Solar": 10765.5,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 2.1
      }
     }
    },
    "2024": {
     "total_mwh": 12665.99,
     "by_technology_mwh": {
      "Solar": 12665.99,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 2.1
      }
     }
    },
    "2025": {
     "total_mwh": 17124.9,
     "by_technology_mwh": {
      "Solar": 17124.9,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 0.0,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Bioenergy & waste": {
       "Sewage Gas": 2.0,
       "Landfill Gas": 2.1
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 491448.91,
     "fuels_ktoe": {
      "Coal": 2.526,
      "Manufactured fuels": 0.6808,
      "Petroleum": 71.0586,
      "Gas": 85.407,
      "Electricity": 42.257,
      "Bioenergy and wastes": 1.8797
     },
     "sector_ktoe": {
      "Domestic": 94.5149,
      "Transport": 59.7946,
      "Industrial, Commercial and other": 49.4996
     },
     "all_fuels_ktoe": 203.8091
    },
    "2006": {
     "electricity_consumption_mwh": 484610.47,
     "fuels_ktoe": {
      "Coal": 2.3602,
      "Manufactured fuels": 0.6494,
      "Petroleum": 71.2819,
      "Gas": 82.765,
      "Electricity": 41.669,
      "Bioenergy and wastes": 2.7634
     },
     "sector_ktoe": {
      "Domestic": 91.6651,
      "Transport": 60.4383,
      "Industrial, Commercial and other": 49.3844
     },
     "all_fuels_ktoe": 201.4878
    },
    "2007": {
     "electricity_consumption_mwh": 469363.54,
     "fuels_ktoe": {
      "Coal": 1.9962,
      "Manufactured fuels": 0.5988,
      "Petroleum": 72.0285,
      "Gas": 81.252,
      "Electricity": 40.358,
      "Bioenergy and wastes": 2.3426
     },
     "sector_ktoe": {
      "Domestic": 88.849,
      "Transport": 60.9486,
      "Industrial, Commercial and other": 48.7785
     },
     "all_fuels_ktoe": 198.5761
    },
    "2008": {
     "electricity_consumption_mwh": 454988.86,
     "fuels_ktoe": {
      "Coal": 2.6147,
      "Manufactured fuels": 0.6968,
      "Petroleum": 67.253,
      "Gas": 78.042,
      "Electricity": 39.122,
      "Bioenergy and wastes": 3.047
     },
     "sector_ktoe": {
      "Domestic": 85.4632,
      "Transport": 59.3501,
      "Industrial, Commercial and other": 45.9632
     },
     "all_fuels_ktoe": 190.7765
    },
    "2009": {
     "electricity_consumption_mwh": 431045.082,
     "fuels_ktoe": {
      "Coal": 3.2253,
      "Manufactured fuels": 0.4682,
      "Petroleum": 64.8558,
      "Gas": 70.9694,
      "Electricity": 37.0632,
      "Bioenergy and wastes": 3.0251
     },
     "sector_ktoe": {
      "Domestic": 79.5102,
      "Transport": 58.4992,
      "Industrial, Commercial and other": 41.5975
     },
     "all_fuels_ktoe": 179.6069
    },
    "2010": {
     "electricity_consumption_mwh": 435694.006,
     "fuels_ktoe": {
      "Coal": 3.7556,
      "Manufactured fuels": 0.6742,
      "Petroleum": 64.7079,
      "Gas": 70.1249,
      "Electricity": 37.4629,
      "Bioenergy and wastes": 3.6338
     },
     "sector_ktoe": {
      "Domestic": 79.6255,
      "Transport": 57.603,
      "Industrial, Commercial and other": 43.131
     },
     "all_fuels_ktoe": 180.3595
    },
    "2011": {
     "electricity_consumption_mwh": 420504.987,
     "fuels_ktoe": {
      "Coal": 3.6146,
      "Manufactured fuels": 0.4859,
      "Petroleum": 63.9766,
      "Gas": 65.5646,
      "Electricity": 36.1569,
      "Bioenergy and wastes": 3.512
     },
     "sector_ktoe": {
      "Domestic": 75.2967,
      "Transport": 57.5016,
      "Industrial, Commercial and other": 40.5123
     },
     "all_fuels_ktoe": 173.3106
    },
    "2012": {
     "electricity_consumption_mwh": 425392.633,
     "fuels_ktoe": {
      "Coal": 4.1283,
      "Manufactured fuels": 0.7275,
      "Petroleum": 65.2019,
      "Gas": 63.3391,
      "Electricity": 36.5772,
      "Bioenergy and wastes": 3.7678
     },
     "sector_ktoe": {
      "Domestic": 75.5602,
      "Transport": 58.9921,
      "Industrial, Commercial and other": 39.1895
     },
     "all_fuels_ktoe": 173.7418
    },
    "2013": {
     "electricity_consumption_mwh": 423966.479,
     "fuels_ktoe": {
      "Coal": 4.9576,
      "Manufactured fuels": 1.0768,
      "Petroleum": 63.6949,
      "Gas": 61.2685,
      "Electricity": 36.4546,
      "Bioenergy and wastes": 3.8855
     },
     "sector_ktoe": {
      "Domestic": 73.7287,
      "Transport": 58.1524,
      "Industrial, Commercial and other": 39.4567
     },
     "all_fuels_ktoe": 171.3377
    },
    "2014": {
     "electricity_consumption_mwh": 432635.495,
     "fuels_ktoe": {
      "Coal": 4.1558,
      "Manufactured fuels": 0.6669,
      "Petroleum": 63.9411,
      "Gas": 61.2399,
      "Electricity": 37.2,
      "Bioenergy and wastes": 4.0212
     },
     "sector_ktoe": {
      "Domestic": 73.983,
      "Transport": 58.5621,
      "Industrial, Commercial and other": 38.6798
     },
     "all_fuels_ktoe": 171.2248
    },
    "2015": {
     "electricity_consumption_mwh": 427011.719,
     "fuels_ktoe": {
      "Coal": 3.2355,
      "Manufactured fuels": 0.5002,
      "Petroleum": 65.289,
      "Gas": 60.493,
      "Electricity": 36.7164,
      "Bioenergy and wastes": 3.7501
     },
     "sector_ktoe": {
      "Domestic": 73.4739,
      "Transport": 58.9216,
      "Industrial, Commercial and other": 37.5888
     },
     "all_fuels_ktoe": 169.9842
    },
    "2016": {
     "electricity_consumption_mwh": 415356.964,
     "fuels_ktoe": {
      "Coal": 3.0025,
      "Manufactured fuels": 0.4922,
      "Petroleum": 65.0878,
      "Gas": 60.2023,
      "Electricity": 35.7143,
      "Bioenergy and wastes": 3.908
     },
     "sector_ktoe": {
      "Domestic": 73.2476,
      "Transport": 58.8599,
      "Industrial, Commercial and other": 36.2996
     },
     "all_fuels_ktoe": 168.4071
    },
    "2017": {
     "electricity_consumption_mwh": 412312.744,
     "fuels_ktoe": {
      "Coal": 2.2148,
      "Manufactured fuels": 0.5414,
      "Petroleum": 66.4851,
      "Gas": 62.3565,
      "Electricity": 35.4525,
      "Bioenergy and wastes": 4.3715
     },
     "sector_ktoe": {
      "Domestic": 74.6144,
      "Transport": 59.2286,
      "Industrial, Commercial and other": 37.5789
     },
     "all_fuels_ktoe": 171.4218
    },
    "2018": {
     "electricity_consumption_mwh": 403886.993,
     "fuels_ktoe": {
      "Coal": 2.2043,
      "Manufactured fuels": 0.5514,
      "Petroleum": 64.9474,
      "Gas": 61.8386,
      "Electricity": 34.728,
      "Bioenergy and wastes": 5.7952
     },
     "sector_ktoe": {
      "Domestic": 73.9583,
      "Transport": 57.835,
      "Industrial, Commercial and other": 38.2715
     },
     "all_fuels_ktoe": 170.0648
    },
    "2019": {
     "electricity_consumption_mwh": 392631.073,
     "fuels_ktoe": {
      "Coal": 1.6146,
      "Manufactured fuels": 0.5265,
      "Petroleum": 64.2578,
      "Gas": 61.3021,
      "Electricity": 33.7602,
      "Bioenergy and wastes": 6.3673
     },
     "sector_ktoe": {
      "Domestic": 74.4056,
      "Transport": 57.8361,
      "Industrial, Commercial and other": 35.5867
     },
     "all_fuels_ktoe": 167.8284
    },
    "2020": {
     "electricity_consumption_mwh": 375297.089,
     "fuels_ktoe": {
      "Coal": 1.3897,
      "Manufactured fuels": 0.4801,
      "Petroleum": 52.9325,
      "Gas": 63.0108,
      "Electricity": 32.2697,
      "Bioenergy and wastes": 6.571
     },
     "sector_ktoe": {
      "Domestic": 76.4742,
      "Transport": 46.601,
      "Industrial, Commercial and other": 33.5787
     },
     "all_fuels_ktoe": 156.6539
    },
    "2021": {
     "electricity_consumption_mwh": 368886.749,
     "fuels_ktoe": {
      "Coal": 1.1145,
      "Manufactured fuels": 0.4675,
      "Petroleum": 55.8679,
      "Gas": 59.3713,
      "Electricity": 31.7186,
      "Bioenergy and wastes": 5.9698
     },
     "sector_ktoe": {
      "Domestic": 72.5107,
      "Transport": 48.7175,
      "Industrial, Commercial and other": 33.2811
     },
     "all_fuels_ktoe": 154.5094
    },
    "2022": {
     "electricity_consumption_mwh": 347480.255,
     "fuels_ktoe": {
      "Coal": 0.9476,
      "Manufactured fuels": 0.5629,
      "Petroleum": 56.1187,
      "Gas": 52.8291,
      "Electricity": 29.8779,
      "Bioenergy and wastes": 6.4562
     },
     "sector_ktoe": {
      "Domestic": 64.5988,
      "Transport": 51.7374,
      "Industrial, Commercial and other": 30.4563
     },
     "all_fuels_ktoe": 146.7924
    },
    "2023": {
     "electricity_consumption_mwh": 347689.117,
     "fuels_ktoe": {
      "Coal": 0.6197,
      "Manufactured fuels": 0.5422,
      "Petroleum": 55.9623,
      "Gas": 53.2499,
      "Electricity": 29.8959,
      "Bioenergy and wastes": 7.0964
     },
     "sector_ktoe": {
      "Domestic": 65.9381,
      "Transport": 51.6114,
      "Industrial, Commercial and other": 29.8169
     },
     "all_fuels_ktoe": 147.3664
    },
    "2024": {
     "electricity_consumption_mwh": 342374.237,
     "fuels_ktoe": {
      "Coal": 0.5272,
      "Manufactured fuels": 0.5523,
      "Petroleum": 52.4185,
      "Gas": 52.5771,
      "Electricity": 29.4389,
      "Bioenergy and wastes": 9.9808
     },
     "sector_ktoe": {
      "Domestic": 65.3864,
      "Transport": 49.215,
      "Industrial, Commercial and other": 30.8935
     },
     "all_fuels_ktoe": 145.4948
    }
   }
  },
  "eastleigh": {
   "name": "Eastleigh",
   "generation": {
    "2014": {
     "total_mwh": 30716.45,
     "by_technology_mwh": {
      "Solar": 9527.69,
      "Wind": 13.94,
      "Hydro": 0.0,
      "Bioenergy & waste": 21174.81,
      "Other": 0.01
     }
    },
    "2015": {
     "total_mwh": 29972.76,
     "by_technology_mwh": {
      "Solar": 11664.05,
      "Wind": 16.66,
      "Hydro": 0.0,
      "Bioenergy & waste": 18292.05,
      "Other": 0.0
     }
    },
    "2016": {
     "total_mwh": 30689.69,
     "by_technology_mwh": {
      "Solar": 11986.76,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 18702.94,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      }
     }
    },
    "2017": {
     "total_mwh": 29104.65,
     "by_technology_mwh": {
      "Solar": 12488.31,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 16616.34,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      }
     }
    },
    "2018": {
     "total_mwh": 34190.91,
     "by_technology_mwh": {
      "Solar": 19239.82,
      "Wind": 10.65,
      "Hydro": 0.0,
      "Bioenergy & waste": 14940.44,
      "Other": 0.0
     }
    },
    "2019": {
     "total_mwh": 33526.46,
     "by_technology_mwh": {
      "Solar": 20277.62,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 13248.84,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      }
     }
    },
    "2020": {
     "total_mwh": 30762.59,
     "by_technology_mwh": {
      "Solar": 18604.82,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 12157.76,
      "Other": 0.01
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      }
     }
    },
    "2021": {
     "total_mwh": 32145.72,
     "by_technology_mwh": {
      "Solar": 20029.89,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 12115.83,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 3.0
      }
     }
    },
    "2022": {
     "total_mwh": 33373.54,
     "by_technology_mwh": {
      "Solar": 23272.07,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 10101.47,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 3.0
      }
     }
    },
    "2023": {
     "total_mwh": 33345.52,
     "by_technology_mwh": {
      "Solar": 24005.75,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 9339.77,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 3.0
      }
     }
    },
    "2024": {
     "total_mwh": 33614.37,
     "by_technology_mwh": {
      "Solar": 24465.12,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 9149.25,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 3.0
      }
     }
    },
    "2025": {
     "total_mwh": 40427.93,
     "by_technology_mwh": {
      "Solar": 31919.79,
      "Wind": 0.0,
      "Hydro": 0.0,
      "Bioenergy & waste": 8508.14,
      "Other": 0.0
     },
     "hidden_capacity_mw": {
      "Wind": {
       "Onshore Wind": 0.01
      },
      "Bioenergy & waste": {
       "Anaerobic Digestion": 3.0
      }
     }
    }
   },
   "consumption": {
    "2005": {
     "electricity_consumption_mwh": 568474.4,
     "fuels_ktoe": {
      "Coal": 1.57,
      "Manufactured fuels": 0.8888,
      "Petroleum": 110.1799,
      "Gas": 95.123,
      "Electricity": 48.88,
      "Bioenergy and wastes": 2.2112
     },
     "sector_ktoe": {
      "Domestic": 94.6103,
      "Transport": 94.1032,
      "Industrial, Commercial and other": 70.1395
     },
     "all_fuels_ktoe": 258.853
    },
    "2006": {
     "electricity_consumption_mwh": 565764.61,
     "fuels_ktoe": {
      "Coal": 1.3996,
      "Manufactured fuels": 0.9478,
      "Petroleum": 109.5405,
      "Gas": 89.241,
      "Electricity": 48.647,
      "Bioenergy and wastes": 2.7292
     },
     "sector_ktoe": {
      "Domestic": 92.7748,
      "Transport": 94.0138,
      "Industrial, Commercial and other": 65.7156
     },
     "all_fuels_ktoe": 252.5042
    },
    "2007": {
     "electricity_consumption_mwh": 547307.8,
     "fuels_ktoe": {
      "Coal": 1.3684,
      "Manufactured fuels": 0.8943,
      "Petroleum": 110.8036,
      "Gas": 87.202,
      "Electricity": 47.06,
      "Bioenergy and wastes": 2.7134
     },
     "sector_ktoe": {
      "Domestic": 91.0365,
      "Transport": 95.4398,
      "Industrial, Commercial and other": 63.5655
     },
     "all_fuels_ktoe": 250.0417
    },
    "2008": {
     "electricity_consumption_mwh": 553262.36,
     "fuels_ktoe": {
      "Coal": 1.5329,
      "Manufactured fuels": 1.0347,
      "Petroleum": 102.5779,
      "Gas": 82.268,
      "Electricity": 47.572,
      "Bioenergy and wastes": 3.5965
     },
     "sector_ktoe": {
      "Domestic": 87.3756,
      "Transport": 91.444,
      "Industrial, Commercial and other": 59.7624
     },
     "all_fuels_ktoe": 238.5821
    },
    "2009": {
     "electricity_consumption_mwh": 541216.684,
     "fuels_ktoe": {
      "Coal": 1.6715,
      "Manufactured fuels": 0.7028,
      "Petroleum": 101.6089,
      "Gas": 74.6824,
      "Electricity": 46.5363,
      "Bioenergy and wastes": 3.9943
     },
     "sector_ktoe": {
      "Domestic": 81.6559,
      "Transport": 92.2226,
      "Industrial, Commercial and other": 55.3177
     },
     "all_fuels_ktoe": 229.1963
    },
    "2010": {
     "electricity_consumption_mwh": 538739.485,
     "fuels_ktoe": {
      "Coal": 1.7422,
      "Manufactured fuels": 0.8011,
      "Petroleum": 103.5946,
      "Gas": 74.3596,
      "Electricity": 46.3233,
      "Bioenergy and wastes": 4.6778
     },
     "sector_ktoe": {
      "Domestic": 81.5601,
      "Transport": 93.0086,
      "Industrial, Commercial and other": 56.9299
     },
     "all_fuels_ktoe": 231.4986
    },
    "2011": {
     "electricity_consumption_mwh": 531312.781,
     "fuels_ktoe": {
      "Coal": 1.673,
      "Manufactured fuels": 0.7307,
      "Petroleum": 102.4145,
      "Gas": 69.3854,
      "Electricity": 45.6847,
      "Bioenergy and wastes": 4.4599
     },
     "sector_ktoe": {
      "Domestic": 77.3165,
      "Transport": 92.2165,
      "Industrial, Commercial and other": 54.8151
     },
     "all_fuels_ktoe": 224.3481
    },
    "2012": {
     "electricity_consumption_mwh": 527821.635,
     "fuels_ktoe": {
      "Coal": 1.6703,
      "Manufactured fuels": 0.7,
      "Petroleum": 100.2635,
      "Gas": 69.5543,
      "Electricity": 45.3845,
      "Bioenergy and wastes": 4.3249
     },
     "sector_ktoe": {
      "Domestic": 77.728,
      "Transport": 91.4138,
      "Industrial, Commercial and other": 52.7557
     },
     "all_fuels_ktoe": 221.8975
    },
    "2013": {
     "electricity_consumption_mwh": 531641.14,
     "fuels_ktoe": {
      "Coal": 1.7935,
      "Manufactured fuels": 0.7925,
      "Petroleum": 99.3063,
      "Gas": 68.5838,
      "Electricity": 45.7129,
      "Bioenergy and wastes": 4.7625
     },
     "sector_ktoe": {
      "Domestic": 75.9618,
      "Transport": 91.035,
      "Industrial, Commercial and other": 53.9548
     },
     "all_fuels_ktoe": 220.9515
    },
    "2014": {
     "electricity_consumption_mwh": 533796.552,
     "fuels_ktoe": {
      "Coal": 1.5613,
      "Manufactured fuels": 0.7209,
      "Petroleum": 101.1459,
      "Gas": 68.612,
      "Electricity": 45.8982,
      "Bioenergy and wastes": 5.1504
     },
     "sector_ktoe": {
      "Domestic": 75.6648,
      "Transport": 92.0018,
      "Industrial, Commercial and other": 55.4221
     },
     "all_fuels_ktoe": 223.0887
    },
    "2015": {
     "electricity_consumption_mwh": 523582.397,
     "fuels_ktoe": {
      "Coal": 1.3495,
      "Manufactured fuels": 0.6487,
      "Petroleum": 104.1855,
      "Gas": 66.7191,
      "Electricity": 45.02,
      "Bioenergy and wastes": 4.8334
     },
     "sector_ktoe": {
      "Domestic": 74.5488,
      "Transport": 94.319,
      "Industrial, Commercial and other": 53.8884
     },
     "all_fuels_ktoe": 222.7561
    },
    "2016": {
     "electricity_consumption_mwh": 513788.391,
     "fuels_ktoe": {
      "Coal": 1.3146,
      "Manufactured fuels": 0.6266,
      "Petroleum": 105.3584,
      "Gas": 65.8264,
      "Electricity": 44.1778,
      "Bioenergy and wastes": 5.2702
     },
     "sector_ktoe": {
      "Domestic": 75.0724,
      "Transport": 95.9527,
      "Industrial, Commercial and other": 51.5489
     },
     "all_fuels_ktoe": 222.574
    },
    "2017": {
     "electricity_consumption_mwh": 522069.702,
     "fuels_ktoe": {
      "Coal": 1.1833,
      "Manufactured fuels": 0.7024,
      "Petroleum": 104.8326,
      "Gas": 68.6001,
      "Electricity": 44.8899,
      "Bioenergy and wastes": 5.2934
     },
     "sector_ktoe": {
      "Domestic": 76.1946,
      "Transport": 96.0061,
      "Industrial, Commercial and other": 53.301
     },
     "all_fuels_ktoe": 225.5017
    },
    "2018": {
     "electricity_consumption_mwh": 518961.121,
     "fuels_ktoe": {
      "Coal": 1.1304,
      "Manufactured fuels": 0.6539,
      "Petroleum": 100.502,
      "Gas": 69.672,
      "Electricity": 44.6226,
      "Bioenergy and wastes": 6.4428
     },
     "sector_ktoe": {
      "Domestic": 77.1282,
      "Transport": 92.2318,
      "Industrial, Commercial and other": 53.6636
     },
     "all_fuels_ktoe": 223.0237
    },
    "2019": {
     "electricity_consumption_mwh": 521010.742,
     "fuels_ktoe": {
      "Coal": 1.0127,
      "Manufactured fuels": 0.5621,
      "Petroleum": 97.3985,
      "Gas": 69.2884,
      "Electricity": 44.7989,
      "Bioenergy and wastes": 7.4361
     },
     "sector_ktoe": {
      "Domestic": 77.762,
      "Transport": 91.3242,
      "Industrial, Commercial and other": 51.4103
     },
     "all_fuels_ktoe": 220.4965
    },
    "2020": {
     "electricity_consumption_mwh": 488756.165,
     "fuels_ktoe": {
      "Coal": 0.9674,
      "Manufactured fuels": 0.5128,
      "Petroleum": 77.0714,
      "Gas": 76.559,
      "Electricity": 42.0255,
      "Bioenergy and wastes": 7.2682
     },
     "sector_ktoe": {
      "Domestic": 80.4305,
      "Transport": 71.9955,
      "Industrial, Commercial and other": 51.9782
     },
     "all_fuels_ktoe": 204.4043
    },
    "2021": {
     "electricity_consumption_mwh": 479989.258,
     "fuels_ktoe": {
      "Coal": 1.4485,
      "Manufactured fuels": 0.4977,
      "Petroleum": 83.3619,
      "Gas": 71.4546,
      "Electricity": 41.2716,
      "Bioenergy and wastes": 8.9584
     },
     "sector_ktoe": {
      "Domestic": 76.7451,
      "Transport": 77.3034,
      "Industrial, Commercial and other": 52.9442
     },
     "all_fuels_ktoe": 206.9927
    },
    "2022": {
     "electricity_consumption_mwh": 460501.038,
     "fuels_ktoe": {
      "Coal": 1.1638,
      "Manufactured fuels": 0.5897,
      "Petroleum": 85.7162,
      "Gas": 64.7116,
      "Electricity": 39.596,
      "Bioenergy and wastes": 9.7108
     },
     "sector_ktoe": {
      "Domestic": 69.2129,
      "Transport": 82.6473,
      "Industrial, Commercial and other": 49.6279
     },
     "all_fuels_ktoe": 201.4881
    },
    "2023": {
     "electricity_consumption_mwh": 456532.013,
     "fuels_ktoe": {
      "Coal": 0.9354,
      "Manufactured fuels": 0.5715,
      "Petroleum": 85.6244,
      "Gas": 62.9647,
      "Electricity": 39.2547,
      "Bioenergy and wastes": 10.9551
     },
     "sector_ktoe": {
      "Domestic": 70.4548,
      "Transport": 82.9367,
      "Industrial, Commercial and other": 46.9142
     },
     "all_fuels_ktoe": 200.3057
    },
    "2024": {
     "electricity_consumption_mwh": 455188.477,
     "fuels_ktoe": {
      "Coal": 0.5582,
      "Manufactured fuels": 0.5841,
      "Petroleum": 84.4647,
      "Gas": 62.7675,
      "Electricity": 39.1392,
      "Bioenergy and wastes": 12.5627
     },
     "sector_ktoe": {
      "Domestic": 70.3234,
      "Transport": 80.9574,
      "Industrial, Commercial and other": 48.7956
     },
     "all_fuels_ktoe": 200.0764
    }
   }
  }
 }
};
