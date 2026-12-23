window.MHE_DATA = {
 "meta": {
  "source": "DESNZ UK local authority and regional greenhouse gas emissions statistics",
  "source_url": "https://www.gov.uk/government/collections/uk-local-authority-and-regional-greenhouse-gas-emissions-statistics",
  "units": "kt CO2e (thousand tonnes carbon dioxide equivalent), territorial basis",
  "years": [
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
  "sectors": [
   "Agriculture",
   "Commercial",
   "Domestic",
   "Industry",
   "LULUCF",
   "Public Sector",
   "Transport",
   "Waste"
  ],
  "gases": [
   "CO2",
   "CH4",
   "N2O"
  ],
  "constituent_las": [
   "Winchester",
   "East Hampshire",
   "New Forest",
   "Test Valley"
  ],
  "note_boundary": "Mid-Hampshire (proposed unitary, per the Government's provisional 'minded-to' LGR decision of 10 December 2026) = East Hampshire + Winchester + New Forest + Test Valley, adjusted to exclude the 7 parishes moving to South-West/South-East Hampshire under the same decision (Clanfield, Horndean, Rowlands Castle from East Hampshire; Newlands from Winchester; Chilworth, Nursling and Rownhams, Valley Park from Test Valley). New Forest is included whole. No official sub-district emissions data exists, so each split district's contribution is scaled down by its 2021 Census parish population share instead of using the whole district \u2014 see mid_hampshire_retained_fraction.",
  "mid_hampshire_retained_fraction": {
   "Winchester": 0.9773,
   "East Hampshire": 0.8195,
   "New Forest": 1.0,
   "Test Valley": 0.888
  },
  "note_hampshire_solent": "Hampshire and the Solent Combined County Authority (established 4 June 2026 under SI 2026/595) = Hampshire County Council + Portsmouth City Council + Southampton City Council + Isle of Wight Council. Modelled here as the sum of all 11 current Hampshire districts plus Portsmouth, Southampton and Isle of Wight (Hampshire CC itself isn't a DESNZ-reporting unit). This total isn't affected by the 7-parish boundary change above, since those parishes stay within the CCA regardless of which new unitary they land in.",
  "note_other_unitaries": "The minded-to decision of 10 December 2026 would create three further new unitaries alongside Mid-Hampshire: North Hampshire (Basingstoke and Deane + Hart + Rushmoor, no parish split) and South-East/South-West Hampshire (each combining whole neighbouring districts with the moving-parish fraction of a Mid-Hampshire district that joins them instead \u2014 see note_boundary above for which parishes). Isle of Wight is unaffected and remains standalone. Portsmouth and Southampton do NOT remain standalone unitaries \u2014 they're absorbed into South-East and South-West Hampshire respectively. The decision is provisional: representations close on 12 January 2027, and a final decision and Parliamentary approval would follow. It replaces the March 2026 decision, withdrawn on 7 September 2026, which also moved four New Forest parishes to South-West Hampshire. These four unitaries will be recalculated if the final boundaries differ. Sources: https://questions-statements.parliament.uk/written-statements/detail/2026-12-10/hcws568 and https://www.hants.gov.uk/News/20261210LGR_minded_to_decision",
  "region_index": [
   {
    "key": "hampshire-solent",
    "name": "Hampshire and the Solent",
    "group": "aggregate",
    "parent": null
   },
   {
    "key": "north-hampshire",
    "name": "North Hampshire",
    "group": "proposed-unitary",
    "parent": "hampshire-solent"
   },
   {
    "key": "mid-hampshire",
    "name": "Mid-Hampshire",
    "group": "proposed-unitary",
    "parent": "hampshire-solent"
   },
   {
    "key": "south-east-hampshire",
    "name": "South East Hampshire",
    "group": "proposed-unitary",
    "parent": "hampshire-solent"
   },
   {
    "key": "south-west-hampshire",
    "name": "South West Hampshire",
    "group": "proposed-unitary",
    "parent": "hampshire-solent"
   },
   {
    "key": "isle-of-wight",
    "name": "Isle of Wight",
    "group": "current-unitary",
    "parent": "hampshire-solent"
   },
   {
    "key": "portsmouth",
    "name": "Portsmouth",
    "group": "current-unitary",
    "parent": "south-east-hampshire"
   },
   {
    "key": "southampton",
    "name": "Southampton",
    "group": "current-unitary",
    "parent": "south-west-hampshire"
   },
   {
    "key": "hampshire",
    "name": "Hampshire",
    "group": "county",
    "parent": "hampshire-solent"
   },
   {
    "key": "winchester",
    "name": "Winchester",
    "group": "historic-district",
    "parent": "mid-hampshire"
   },
   {
    "key": "east-hampshire",
    "name": "East Hampshire",
    "group": "historic-district",
    "parent": "mid-hampshire"
   },
   {
    "key": "new-forest",
    "name": "New Forest",
    "group": "historic-district",
    "parent": "mid-hampshire"
   },
   {
    "key": "test-valley",
    "name": "Test Valley",
    "group": "historic-district",
    "parent": "mid-hampshire"
   },
   {
    "key": "basingstoke-and-deane",
    "name": "Basingstoke and Deane",
    "group": "historic-district",
    "parent": "north-hampshire"
   },
   {
    "key": "hart",
    "name": "Hart",
    "group": "historic-district",
    "parent": "north-hampshire"
   },
   {
    "key": "rushmoor",
    "name": "Rushmoor",
    "group": "historic-district",
    "parent": "north-hampshire"
   },
   {
    "key": "fareham",
    "name": "Fareham",
    "group": "historic-district",
    "parent": "south-east-hampshire"
   },
   {
    "key": "gosport",
    "name": "Gosport",
    "group": "historic-district",
    "parent": "south-east-hampshire"
   },
   {
    "key": "havant",
    "name": "Havant",
    "group": "historic-district",
    "parent": "south-east-hampshire"
   },
   {
    "key": "eastleigh",
    "name": "Eastleigh",
    "group": "historic-district",
    "parent": "south-west-hampshire"
   }
  ],
  "note_gwp20": "DESNZ's published figures (everything outside the 'gwp20' keys below) use 100-year Global Warming Potentials (GWP100), the international reporting standard, converting CH4 and N2O to CO2e using IPCC AR5 values. This site additionally computes an unofficial 20-year-horizon view (GWP20, same AR5 table) by rescaling each gas's already-published CO2e contribution by GWP20/GWP100 for that gas \u2014 methane is ~3x more potent on a 20-year view than on the standard 100-year one, so this shifts sectors, gases and regions with more Agriculture (livestock) and Waste (landfill) noticeably higher relative to their official figure. Nested 'gwp20' objects mirror the shape of their parent (same keys: total_kt_co2e, per_capita_t_co2e, sectors_kt_co2e, gases_kt_co2e, fuels_kt_co2e).",
  "note_fuels": "fuels_kt_co2e regroups DESNZ's sub-sectors by what was burned (fuel_of_subsector says which goes where). It adds up to total_kt_co2e, like sectors_kt_co2e. Electricity is emissions from power stations, which DESNZ allocates to where the electricity is used.",
  "fuels": [
   "Electricity",
   "Gas",
   "Transport fuel",
   "Livestock, waste & land",
   "Other fuels",
   "Large industrial sites"
  ],
  "fuel_of_subsector": {
   "Agriculture 'Other'": "Other fuels",
   "Agriculture Electricity": "Electricity",
   "Agriculture Gas": "Gas",
   "Agriculture Livestock": "Livestock, waste & land",
   "Agriculture Soils": "Livestock, waste & land",
   "Commercial 'Other'": "Other fuels",
   "Commercial Electricity": "Electricity",
   "Commercial Gas": "Gas",
   "Domestic 'Other'": "Other fuels",
   "Domestic Electricity": "Electricity",
   "Domestic Gas": "Gas",
   "Industry 'Other'": "Other fuels",
   "Industry Electricity": "Electricity",
   "Industry Gas": "Gas",
   "Large Industrial Installations": "Large industrial sites",
   "Net Emissions: Bioenergy crops": "Livestock, waste & land",
   "Net Emissions: Cropland mineral soils change": "Livestock, waste & land",
   "Net Emissions: Forestry": "Livestock, waste & land",
   "Net Emissions: Grassland mineral soils change": "Livestock, waste & land",
   "Net Emissions: Other LULUCF": "Livestock, waste & land",
   "Net Emissions: Peatland": "Livestock, waste & land",
   "Net Emissions: Settlements": "Livestock, waste & land",
   "Public Sector 'Other'": "Other fuels",
   "Public Sector Electricity": "Electricity",
   "Public Sector Gas": "Gas",
   "Diesel Railways": "Transport fuel",
   "Road Transport (A roads)": "Transport fuel",
   "Road Transport (Minor roads)": "Transport fuel",
   "Road Transport (Motorways)": "Transport fuel",
   "Transport 'Other'": "Transport fuel",
   "Landfill": "Livestock, waste & land",
   "Waste 'Other'": "Livestock, waste & land"
  },
  "gwp100_factors": {
   "CO2": 1.0,
   "CH4": 28.0,
   "N2O": 265.0
  },
  "gwp20_factors": {
   "CO2": 1.0,
   "CH4": 84.0,
   "N2O": 264.0
  },
  "note_uk": "'uk' is the reference line on the trend chart: every row in the DESNZ local dataset, including the small amount it can't assign to a local authority, divided by the summed population of every UK local authority.",
  "uk_footprint": {
   "source": "University of Leeds for DEFRA, \u201cCarbon footprint for the UK and England\u201d",
   "source_url": "https://www.gov.uk/government/statistics/uks-carbon-footprint",
   "edition": "UK and England's carbon footprint, 1990 to 2023",
   "note": "consumption_mt_co2e is UK consumption-based emissions and territorial_mt_co2e the UK national territorial total, both from DEFRA's Figure 8 (Mt CO2e, AR5 GWP100). la_territorial_mt_co2e is the sum of every UK local authority's territorial emissions in the DESNZ local dataset, which leaves out emissions not assigned to any local authority. ratio = consumption_mt_co2e / la_territorial_mt_co2e. The app multiplies each region's DESNZ territorial figure by that year's ratio to estimate its consumption-based footprint: including emissions embedded in imports, excluding those from making exports. No consumption-based data is published below UK level, so every region gets the same national ratio.",
   "years": {
    "2005": {
     "consumption_mt_co2e": 956.538,
     "territorial_mt_co2e": 692.303,
     "la_territorial_mt_co2e": 655.802,
     "ratio": 1.4586
    },
    "2006": {
     "consumption_mt_co2e": 960.499,
     "territorial_mt_co2e": 688.345,
     "la_territorial_mt_co2e": 650.666,
     "ratio": 1.4762
    },
    "2007": {
     "consumption_mt_co2e": 983.799,
     "territorial_mt_co2e": 674.847,
     "la_territorial_mt_co2e": 636.308,
     "ratio": 1.5461
    },
    "2008": {
     "consumption_mt_co2e": 914.14,
     "territorial_mt_co2e": 652.676,
     "la_territorial_mt_co2e": 616.532,
     "ratio": 1.4827
    },
    "2009": {
     "consumption_mt_co2e": 819.942,
     "territorial_mt_co2e": 596.917,
     "la_territorial_mt_co2e": 561.324,
     "ratio": 1.4607
    },
    "2010": {
     "consumption_mt_co2e": 839.269,
     "territorial_mt_co2e": 612.014,
     "la_territorial_mt_co2e": 575.132,
     "ratio": 1.4593
    },
    "2011": {
     "consumption_mt_co2e": 822.141,
     "territorial_mt_co2e": 567.772,
     "la_territorial_mt_co2e": 531.443,
     "ratio": 1.547
    },
    "2012": {
     "consumption_mt_co2e": 836.265,
     "territorial_mt_co2e": 585.092,
     "la_territorial_mt_co2e": 550.346,
     "ratio": 1.5195
    },
    "2013": {
     "consumption_mt_co2e": 824.552,
     "territorial_mt_co2e": 573.027,
     "la_territorial_mt_co2e": 539.217,
     "ratio": 1.5292
    },
    "2014": {
     "consumption_mt_co2e": 815.133,
     "territorial_mt_co2e": 530.671,
     "la_territorial_mt_co2e": 498.472,
     "ratio": 1.6353
    },
    "2015": {
     "consumption_mt_co2e": 785.092,
     "territorial_mt_co2e": 510.692,
     "la_territorial_mt_co2e": 479.918,
     "ratio": 1.6359
    },
    "2016": {
     "consumption_mt_co2e": 762.302,
     "territorial_mt_co2e": 483.212,
     "la_territorial_mt_co2e": 451.88,
     "ratio": 1.687
    },
    "2017": {
     "consumption_mt_co2e": 713.271,
     "territorial_mt_co2e": 471.822,
     "la_territorial_mt_co2e": 441.122,
     "ratio": 1.6169
    },
    "2018": {
     "consumption_mt_co2e": 746.624,
     "territorial_mt_co2e": 464.054,
     "la_territorial_mt_co2e": 434.671,
     "ratio": 1.7177
    },
    "2019": {
     "consumption_mt_co2e": 730.472,
     "territorial_mt_co2e": 447.514,
     "la_territorial_mt_co2e": 419.146,
     "ratio": 1.7428
    },
    "2020": {
     "consumption_mt_co2e": 630.807,
     "territorial_mt_co2e": 407.536,
     "la_territorial_mt_co2e": 383.631,
     "ratio": 1.6443
    },
    "2021": {
     "consumption_mt_co2e": 682.044,
     "territorial_mt_co2e": 422.193,
     "la_territorial_mt_co2e": 399.853,
     "ratio": 1.7057
    },
    "2022": {
     "consumption_mt_co2e": 726.574,
     "territorial_mt_co2e": 403.968,
     "la_territorial_mt_co2e": 375.812,
     "ratio": 1.9333
    },
    "2023": {
     "consumption_mt_co2e": 699.202,
     "territorial_mt_co2e": 383.935,
     "la_territorial_mt_co2e": 359.973,
     "ratio": 1.9424
    }
   }
  },
  "generated": "2026-12-23"
 },
 "areas_km2": {
  "Portsmouth": 60.1359,
  "Southampton": 56.3853,
  "Isle of Wight": 392.8289,
  "Basingstoke and Deane": 633.8173,
  "East Hampshire": 514.4322,
  "Eastleigh": 85.2798,
  "Fareham": 77.8967,
  "Gosport": 27.6077,
  "Hart": 215.265,
  "Havant": 78.9463,
  "New Forest": 776.2857,
  "Rushmoor": 39.045,
  "Test Valley": 627.6219,
  "Winchester": 661.0608
 },
 "regions": {
  "hampshire-solent": {
   "name": "Hampshire and the Solent",
   "las": [
    "Basingstoke and Deane",
    "East Hampshire",
    "Eastleigh",
    "Fareham",
    "Gosport",
    "Hart",
    "Havant",
    "New Forest",
    "Rushmoor",
    "Test Valley",
    "Winchester",
    "Portsmouth",
    "Southampton",
    "Isle of Wight"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 16428.9245,
     "population_thousands": 1823.227,
     "per_capita_t_co2e": 9.0109,
     "sectors_kt_co2e": {
      "Agriculture": 734.0818,
      "Commercial": 2351.4359,
      "Domestic": 4603.239,
      "Industry": 2837.9084,
      "LULUCF": -311.5028,
      "Public Sector": 810.2157,
      "Transport": 4521.0025,
      "Waste": 882.544
     },
     "gases_kt_co2e": {
      "CO2": 14364.0939,
      "CH4": 1637.726,
      "N2O": 427.1045
     },
     "fuels_kt_co2e": {
      "Electricity": 5006.7001,
      "Gas": 3280.7713,
      "Transport fuel": 4521.0025,
      "Livestock, waste & land": 1118.0158,
      "Other fuels": 1078.5864,
      "Large industrial sites": 1423.8484
     },
     "gwp20": {
      "total_kt_co2e": 19702.7648,
      "per_capita_t_co2e": 10.8065,
      "sectors_kt_co2e": {
       "Agriculture": 1330.728,
       "Commercial": 2491.4721,
       "Domestic": 4903.461,
       "Industry": 3392.1676,
       "LULUCF": -296.1304,
       "Public Sector": 857.7456,
       "Transport": 4584.1106,
       "Waste": 2439.2103
      },
      "gases_kt_co2e": {
       "CO2": 14364.0939,
       "CH4": 4913.1781,
       "N2O": 425.4928
      },
      "fuels_kt_co2e": {
       "Electricity": 5312.6024,
       "Gas": 3483.2354,
       "Transport fuel": 4584.1106,
       "Livestock, waste & land": 3281.0307,
       "Other fuels": 1130.1606,
       "Large industrial sites": 1911.6252
      }
     }
    },
    "2006": {
     "total_kt_co2e": 16043.6594,
     "population_thousands": 1832.887,
     "per_capita_t_co2e": 8.7532,
     "sectors_kt_co2e": {
      "Agriculture": 706.3607,
      "Commercial": 2348.4788,
      "Domestic": 4594.625,
      "Industry": 2591.8612,
      "LULUCF": -322.5848,
      "Public Sector": 758.0332,
      "Transport": 4496.2072,
      "Waste": 870.6781
     },
     "gases_kt_co2e": {
      "CO2": 14056.8404,
      "CH4": 1573.0695,
      "N2O": 413.7495
     },
     "fuels_kt_co2e": {
      "Electricity": 5156.9056,
      "Gas": 3044.0136,
      "Transport fuel": 4496.2072,
      "Livestock, waste & land": 1071.3341,
      "Other fuels": 1025.8043,
      "Large industrial sites": 1249.3946
     },
     "gwp20": {
      "total_kt_co2e": 19188.2371,
      "per_capita_t_co2e": 10.4689,
      "sectors_kt_co2e": {
       "Agriculture": 1278.9811,
       "Commercial": 2475.1163,
       "Domestic": 4878.8298,
       "Industry": 3105.4753,
       "LULUCF": -307.4038,
       "Public Sector": 799.6269,
       "Transport": 4554.7355,
       "Waste": 2402.876
      },
      "gases_kt_co2e": {
       "CO2": 14056.8404,
       "CH4": 4719.2086,
       "N2O": 412.1881
      },
      "fuels_kt_co2e": {
       "Electricity": 5436.0404,
       "Gas": 3231.882,
       "Transport fuel": 4554.7355,
       "Livestock, waste & land": 3186.2529,
       "Other fuels": 1075.4662,
       "Large industrial sites": 1703.86
      }
     }
    },
    "2007": {
     "total_kt_co2e": 15820.748,
     "population_thousands": 1843.86,
     "per_capita_t_co2e": 8.5802,
     "sectors_kt_co2e": {
      "Agriculture": 710.9881,
      "Commercial": 2255.8817,
      "Domestic": 4396.3503,
      "Industry": 2831.7535,
      "LULUCF": -333.649,
      "Public Sector": 715.4157,
      "Transport": 4483.9355,
      "Waste": 760.0722
     },
     "gases_kt_co2e": {
      "CO2": 13915.3077,
      "CH4": 1503.0269,
      "N2O": 402.4135
     },
     "fuels_kt_co2e": {
      "Electricity": 4990.8483,
      "Gas": 2876.9257,
      "Transport fuel": 4483.9355,
      "Livestock, waste & land": 952.0899,
      "Other fuels": 1014.6306,
      "Large industrial sites": 1502.3181
     },
     "gwp20": {
      "total_kt_co2e": 18825.2835,
      "per_capita_t_co2e": 10.2097,
      "sectors_kt_co2e": {
       "Agriculture": 1296.909,
       "Commercial": 2372.6099,
       "Domestic": 4661.508,
       "Industry": 3437.0595,
       "LULUCF": -318.2965,
       "Public Sector": 753.4798,
       "Transport": 4541.0686,
       "Waste": 2080.9452
      },
      "gases_kt_co2e": {
       "CO2": 13915.3077,
       "CH4": 4509.0808,
       "N2O": 400.8949
      },
      "fuels_kt_co2e": {
       "Electricity": 5248.9436,
       "Gas": 3050.9808,
       "Transport fuel": 4541.0686,
       "Livestock, waste & land": 2869.3113,
       "Other fuels": 1062.4054,
       "Large industrial sites": 2052.5737
      }
     }
    },
    "2008": {
     "total_kt_co2e": 15489.922,
     "population_thousands": 1856.723,
     "per_capita_t_co2e": 8.3426,
     "sectors_kt_co2e": {
      "Agriculture": 727.3183,
      "Commercial": 2281.2187,
      "Domestic": 4451.2772,
      "Industry": 2613.4598,
      "LULUCF": -352.0813,
      "Public Sector": 715.9072,
      "Transport": 4300.4123,
      "Waste": 752.4098
     },
     "gases_kt_co2e": {
      "CO2": 13664.4785,
      "CH4": 1438.0123,
      "N2O": 387.4312
     },
     "fuels_kt_co2e": {
      "Electricity": 5038.857,
      "Gas": 2902.6671,
      "Transport fuel": 4300.4123,
      "Livestock, waste & land": 920.663,
      "Other fuels": 952.4352,
      "Large industrial sites": 1374.8874
     },
     "gwp20": {
      "total_kt_co2e": 18364.4846,
      "per_capita_t_co2e": 9.8908,
      "sectors_kt_co2e": {
       "Agriculture": 1291.2486,
       "Commercial": 2398.9974,
       "Domestic": 4710.8379,
       "Industry": 3123.2722,
       "LULUCF": -337.0301,
       "Public Sector": 753.4364,
       "Transport": 4350.121,
       "Waste": 2073.6012
      },
      "gases_kt_co2e": {
       "CO2": 13664.4785,
       "CH4": 4314.0369,
       "N2O": 385.9692
      },
      "fuels_kt_co2e": {
       "Electricity": 5302.0978,
       "Gas": 3066.4443,
       "Transport fuel": 4350.121,
       "Livestock, waste & land": 2815.8368,
       "Other fuels": 999.1926,
       "Large industrial sites": 1830.7921
      }
     }
    },
    "2009": {
     "total_kt_co2e": 14303.0704,
     "population_thousands": 1869.067,
     "per_capita_t_co2e": 7.6525,
     "sectors_kt_co2e": {
      "Agriculture": 699.3625,
      "Commercial": 2002.8533,
      "Domestic": 4049.1086,
      "Industry": 2455.6713,
      "LULUCF": -354.0025,
      "Public Sector": 638.2236,
      "Transport": 4171.039,
      "Waste": 640.8146
     },
     "gases_kt_co2e": {
      "CO2": 12586.2963,
      "CH4": 1336.3045,
      "N2O": 380.4696
     },
     "fuels_kt_co2e": {
      "Electricity": 4462.9915,
      "Gas": 2631.6468,
      "Transport fuel": 4171.039,
      "Livestock, waste & land": 789.6435,
      "Other fuels": 888.5528,
      "Large industrial sites": 1359.197
     },
     "gwp20": {
      "total_kt_co2e": 16974.2439,
      "per_capita_t_co2e": 9.0817,
      "sectors_kt_co2e": {
       "Agriculture": 1242.3692,
       "Commercial": 2116.3874,
       "Domestic": 4301.4728,
       "Industry": 3024.1178,
       "LULUCF": -339.3004,
       "Public Sector": 674.6442,
       "Transport": 4221.9426,
       "Waste": 1732.6103
      },
      "gases_kt_co2e": {
       "CO2": 12586.2963,
       "CH4": 4008.9136,
       "N2O": 379.0339
      },
      "fuels_kt_co2e": {
       "Electricity": 4722.7108,
       "Gas": 2783.7711,
       "Transport fuel": 4221.9426,
       "Livestock, waste & land": 2434.1259,
       "Other fuels": 936.966,
       "Large industrial sites": 1874.7274
      }
     }
    },
    "2010": {
     "total_kt_co2e": 13882.4889,
     "population_thousands": 1886.496,
     "per_capita_t_co2e": 7.3589,
     "sectors_kt_co2e": {
      "Agriculture": 698.6988,
      "Commercial": 2079.8092,
      "Domestic": 4327.1165,
      "Industry": 1717.8362,
      "LULUCF": -356.9942,
      "Public Sector": 679.6594,
      "Transport": 4129.7707,
      "Waste": 606.5923
     },
     "gases_kt_co2e": {
      "CO2": 12313.0109,
      "CH4": 1187.1133,
      "N2O": 382.3646
     },
     "fuels_kt_co2e": {
      "Electricity": 4545.8757,
      "Gas": 2949.4885,
      "Transport fuel": 4129.7707,
      "Livestock, waste & land": 748.1754,
      "Other fuels": 997.3165,
      "Large industrial sites": 511.862
     },
     "gwp20": {
      "total_kt_co2e": 16255.2727,
      "per_capita_t_co2e": 8.6166,
      "sectors_kt_co2e": {
       "Agriculture": 1237.9361,
       "Commercial": 2190.1823,
       "Domestic": 4587.0235,
       "Industry": 2069.9947,
       "LULUCF": -341.8728,
       "Public Sector": 716.765,
       "Transport": 4174.9402,
       "Waste": 1620.3037
      },
      "gases_kt_co2e": {
       "CO2": 12313.0109,
       "CH4": 3561.34,
       "N2O": 380.9218
      },
      "fuels_kt_co2e": {
       "Electricity": 4789.7131,
       "Gas": 3118.6495,
       "Transport fuel": 4174.9402,
       "Livestock, waste & land": 2311.1341,
       "Other fuels": 1049.8827,
       "Large industrial sites": 810.9529
      }
     }
    },
    "2011": {
     "total_kt_co2e": 12777.0036,
     "population_thousands": 1901.813,
     "per_capita_t_co2e": 6.7183,
     "sectors_kt_co2e": {
      "Agriculture": 668.3508,
      "Commercial": 1899.5348,
      "Domestic": 3812.1603,
      "Industry": 1472.8168,
      "LULUCF": -368.0957,
      "Public Sector": 609.3656,
      "Transport": 4058.6853,
      "Waste": 624.1857
     },
     "gases_kt_co2e": {
      "CO2": 11225.3216,
      "CH4": 1162.9105,
      "N2O": 388.7714
     },
     "fuels_kt_co2e": {
      "Electricity": 4287.7284,
      "Gas": 2425.4407,
      "Transport fuel": 4058.6853,
      "Livestock, waste & land": 748.4423,
      "Other fuels": 897.1504,
      "Large industrial sites": 359.5565
     },
     "gwp20": {
      "total_kt_co2e": 15101.3575,
      "per_capita_t_co2e": 7.9405,
      "sectors_kt_co2e": {
       "Agriculture": 1190.1456,
       "Commercial": 2003.7886,
       "Domestic": 4055.0233,
       "Industry": 1787.7998,
       "LULUCF": -352.899,
       "Public Sector": 644.165,
       "Transport": 4108.2051,
       "Waste": 1665.1291
      },
      "gases_kt_co2e": {
       "CO2": 11225.3216,
       "CH4": 3488.7315,
       "N2O": 387.3044
      },
      "fuels_kt_co2e": {
       "Electricity": 4520.9668,
       "Gas": 2579.0124,
       "Transport fuel": 4108.2051,
       "Livestock, waste & land": 2321.5606,
       "Other fuels": 947.9176,
       "Large industrial sites": 623.695
      }
     }
    },
    "2012": {
     "total_kt_co2e": 13255.878,
     "population_thousands": 1914.03,
     "per_capita_t_co2e": 6.9256,
     "sectors_kt_co2e": {
      "Agriculture": 687.2684,
      "Commercial": 2020.2727,
      "Domestic": 4101.313,
      "Industry": 1499.2321,
      "LULUCF": -354.9295,
      "Public Sector": 650.3932,
      "Transport": 4018.5707,
      "Waste": 633.7574
     },
     "gases_kt_co2e": {
      "CO2": 11688.2908,
      "CH4": 1167.9005,
      "N2O": 399.6868
     },
     "fuels_kt_co2e": {
      "Electricity": 4554.3289,
      "Gas": 2666.941,
      "Transport fuel": 4018.5707,
      "Livestock, waste & land": 762.8678,
      "Other fuels": 879.5376,
      "Large industrial sites": 373.6322
     },
     "gwp20": {
      "total_kt_co2e": 15590.1709,
      "per_capita_t_co2e": 8.1452,
      "sectors_kt_co2e": {
       "Agriculture": 1200.8943,
       "Commercial": 2119.4417,
       "Domestic": 4357.9678,
       "Industry": 1819.0073,
       "LULUCF": -339.8614,
       "Public Sector": 686.2514,
       "Transport": 4061.1103,
       "Waste": 1685.3595
      },
      "gases_kt_co2e": {
       "CO2": 11688.2908,
       "CH4": 3503.7015,
       "N2O": 398.1786
      },
      "fuels_kt_co2e": {
       "Electricity": 4764.5383,
       "Gas": 2853.0313,
       "Transport fuel": 4061.1103,
       "Livestock, waste & land": 2338.3408,
       "Other fuels": 928.2458,
       "Large industrial sites": 644.9044
      }
     }
    },
    "2013": {
     "total_kt_co2e": 12791.1995,
     "population_thousands": 1923.481,
     "per_capita_t_co2e": 6.65,
     "sectors_kt_co2e": {
      "Agriculture": 673.8034,
      "Commercial": 1864.9382,
      "Domestic": 3978.3002,
      "Industry": 1479.1717,
      "LULUCF": -375.1284,
      "Public Sector": 614.37,
      "Transport": 3961.334,
      "Waste": 594.4104
     },
     "gases_kt_co2e": {
      "CO2": 11300.5711,
      "CH4": 1098.9264,
      "N2O": 391.7019
     },
     "fuels_kt_co2e": {
      "Electricity": 4135.6496,
      "Gas": 2709.9974,
      "Transport fuel": 3961.334,
      "Livestock, waste & land": 695.1371,
      "Other fuels": 907.7645,
      "Large industrial sites": 381.3168
     },
     "gwp20": {
      "total_kt_co2e": 14987.5744,
      "per_capita_t_co2e": 7.7919,
      "sectors_kt_co2e": {
       "Agriculture": 1174.4994,
       "Commercial": 1943.1295,
       "Domestic": 4205.4169,
       "Industry": 1794.1654,
       "LULUCF": -360.6279,
       "Public Sector": 644.6714,
       "Transport": 4002.3994,
       "Waste": 1583.9203
      },
      "gases_kt_co2e": {
       "CO2": 11300.5711,
       "CH4": 3296.7793,
       "N2O": 390.2238
      },
      "fuels_kt_co2e": {
       "Electricity": 4293.5516,
       "Gas": 2882.2454,
       "Transport fuel": 4002.3994,
       "Livestock, waste & land": 2195.4773,
       "Other fuels": 958.3621,
       "Large industrial sites": 655.5385
      }
     }
    },
    "2014": {
     "total_kt_co2e": 11542.0083,
     "population_thousands": 1936.277,
     "per_capita_t_co2e": 5.9609,
     "sectors_kt_co2e": {
      "Agriculture": 635.1,
      "Commercial": 1618.218,
      "Domestic": 3406.1501,
      "Industry": 1098.4131,
      "LULUCF": -373.2517,
      "Public Sector": 532.61,
      "Transport": 4037.8809,
      "Waste": 586.8879
     },
     "gases_kt_co2e": {
      "CO2": 10205.4643,
      "CH4": 948.5507,
      "N2O": 387.9934
     },
     "fuels_kt_co2e": {
      "Electricity": 3520.7673,
      "Gas": 2307.7253,
      "Transport fuel": 4037.8809,
      "Livestock, waste & land": 689.6202,
      "Other fuels": 878.401,
      "Large industrial sites": 107.6137
     },
     "gwp20": {
      "total_kt_co2e": 13437.6457,
      "per_capita_t_co2e": 6.9399,
      "sectors_kt_co2e": {
       "Agriculture": 1135.371,
       "Commercial": 1696.6142,
       "Domestic": 3619.7831,
       "Industry": 1148.6369,
       "LULUCF": -358.3009,
       "Public Sector": 561.813,
       "Transport": 4077.8582,
       "Waste": 1555.8702
      },
      "gases_kt_co2e": {
       "CO2": 10205.4643,
       "CH4": 2845.6521,
       "N2O": 386.5293
      },
      "fuels_kt_co2e": {
       "Electricity": 3682.6496,
       "Gas": 2462.8116,
       "Transport fuel": 4077.8582,
       "Livestock, waste & land": 2169.8839,
       "Other fuels": 927.335,
       "Large industrial sites": 117.1074
      }
     }
    },
    "2015": {
     "total_kt_co2e": 11087.0735,
     "population_thousands": 1950.196,
     "per_capita_t_co2e": 5.6851,
     "sectors_kt_co2e": {
      "Agriculture": 658.5481,
      "Commercial": 1419.1277,
      "Domestic": 3259.1919,
      "Industry": 980.4874,
      "LULUCF": -389.4709,
      "Public Sector": 482.2677,
      "Transport": 4072.8306,
      "Waste": 604.091
     },
     "gases_kt_co2e": {
      "CO2": 9754.4384,
      "CH4": 945.322,
      "N2O": 387.3131
     },
     "fuels_kt_co2e": {
      "Electricity": 2978.6907,
      "Gas": 2412.1767,
      "Transport fuel": 4072.8306,
      "Livestock, waste & land": 679.8055,
      "Other fuels": 886.6398,
      "Large industrial sites": 56.9302
     },
     "gwp20": {
      "total_kt_co2e": 12976.2561,
      "per_capita_t_co2e": 6.6538,
      "sectors_kt_co2e": {
       "Agriculture": 1142.8779,
       "Commercial": 1491.6385,
       "Domestic": 3468.247,
       "Industry": 1020.3663,
       "LULUCF": -374.9308,
       "Public Sector": 509.3708,
       "Transport": 4111.845,
       "Waste": 1606.8414
      },
      "gases_kt_co2e": {
       "CO2": 9754.4384,
       "CH4": 2835.9661,
       "N2O": 385.8515
      },
      "fuels_kt_co2e": {
       "Electricity": 3124.7315,
       "Gas": 2567.7395,
       "Transport fuel": 4111.845,
       "Livestock, waste & land": 2177.2261,
       "Other fuels": 936.6352,
       "Large industrial sites": 58.0788
      }
     }
    },
    "2016": {
     "total_kt_co2e": 10609.0458,
     "population_thousands": 1966.66,
     "per_capita_t_co2e": 5.3944,
     "sectors_kt_co2e": {
      "Agriculture": 627.3387,
      "Commercial": 1195.4509,
      "Domestic": 3084.6473,
      "Industry": 900.7581,
      "LULUCF": -371.6032,
      "Public Sector": 406.0587,
      "Transport": 4183.5346,
      "Waste": 582.8607
     },
     "gases_kt_co2e": {
      "CO2": 9336.8635,
      "CH4": 894.2222,
      "N2O": 377.9601
     },
     "fuels_kt_co2e": {
      "Electricity": 2385.5978,
      "Gas": 2468.2534,
      "Transport fuel": 4183.5346,
      "Livestock, waste & land": 658.4343,
      "Other fuels": 848.4833,
      "Large industrial sites": 64.7422
     },
     "gwp20": {
      "total_kt_co2e": 12396.0638,
      "per_capita_t_co2e": 6.3031,
      "sectors_kt_co2e": {
       "Agriculture": 1093.5646,
       "Commercial": 1256.8359,
       "Domestic": 3273.6353,
       "Industry": 936.3318,
       "LULUCF": -356.2547,
       "Public Sector": 427.6599,
       "Transport": 4222.7331,
       "Waste": 1541.5579
      },
      "gases_kt_co2e": {
       "CO2": 9336.8635,
       "CH4": 2682.6665,
       "N2O": 376.5338
      },
      "fuels_kt_co2e": {
       "Electricity": 2504.6249,
       "Gas": 2608.4654,
       "Transport fuel": 4222.7331,
       "Livestock, waste & land": 2095.0576,
       "Other fuels": 897.7665,
       "Large industrial sites": 67.4163
      }
     }
    },
    "2017": {
     "total_kt_co2e": 10182.2423,
     "population_thousands": 1976.517,
     "per_capita_t_co2e": 5.1516,
     "sectors_kt_co2e": {
      "Agriculture": 633.617,
      "Commercial": 958.0816,
      "Domestic": 2900.8363,
      "Industry": 895.7308,
      "LULUCF": -386.7321,
      "Public Sector": 411.8837,
      "Transport": 4196.7381,
      "Waste": 572.0869
     },
     "gases_kt_co2e": {
      "CO2": 8926.737,
      "CH4": 868.2589,
      "N2O": 387.2464
     },
     "fuels_kt_co2e": {
      "Electricity": 2091.2905,
      "Gas": 2364.5197,
      "Transport fuel": 4196.7381,
      "Livestock, waste & land": 637.088,
      "Other fuels": 818.8016,
      "Large industrial sites": 73.8045
     },
     "gwp20": {
      "total_kt_co2e": 11917.2988,
      "per_capita_t_co2e": 6.0294,
      "sectors_kt_co2e": {
       "Agriculture": 1096.4367,
       "Commercial": 1009.7563,
       "Domestic": 3077.1309,
       "Industry": 931.6562,
       "LULUCF": -372.2752,
       "Public Sector": 434.1101,
       "Transport": 4239.0785,
       "Waste": 1501.4053
      },
      "gases_kt_co2e": {
       "CO2": 8926.737,
       "CH4": 2604.7767,
       "N2O": 385.7851
      },
      "fuels_kt_co2e": {
       "Electricity": 2200.2305,
       "Gas": 2490.1219,
       "Transport fuel": 4239.0785,
       "Livestock, waste & land": 2039.6196,
       "Other fuels": 871.5111,
       "Large industrial sites": 76.7371
      }
     }
    },
    "2018": {
     "total_kt_co2e": 10026.2224,
     "population_thousands": 1981.86,
     "per_capita_t_co2e": 5.059,
     "sectors_kt_co2e": {
      "Agriculture": 582.0966,
      "Commercial": 1142.0281,
      "Domestic": 2841.9637,
      "Industry": 818.7149,
      "LULUCF": -383.9408,
      "Public Sector": 376.9691,
      "Transport": 4090.8082,
      "Waste": 557.5826
     },
     "gases_kt_co2e": {
      "CO2": 8788.387,
      "CH4": 855.9784,
      "N2O": 381.857
     },
     "fuels_kt_co2e": {
      "Electricity": 1929.0046,
      "Gas": 2478.8915,
      "Transport fuel": 4090.8082,
      "Livestock, waste & land": 618.206,
      "Other fuels": 835.8824,
      "Large industrial sites": 73.4296
     },
     "gwp20": {
      "total_kt_co2e": 11736.7382,
      "per_capita_t_co2e": 5.9221,
      "sectors_kt_co2e": {
       "Agriculture": 1043.4445,
       "Commercial": 1202.9413,
       "Domestic": 3017.249,
       "Industry": 852.2063,
       "LULUCF": -369.1236,
       "Public Sector": 396.3705,
       "Transport": 4135.9257,
       "Waste": 1457.7245
      },
      "gases_kt_co2e": {
       "CO2": 8788.387,
       "CH4": 2567.9351,
       "N2O": 380.416
      },
      "fuels_kt_co2e": {
       "Electricity": 2032.7089,
       "Gas": 2608.449,
       "Transport fuel": 4135.9257,
       "Livestock, waste & land": 1990.9707,
       "Other fuels": 892.6894,
       "Large industrial sites": 75.9946
      }
     }
    },
    "2019": {
     "total_kt_co2e": 9438.5971,
     "population_thousands": 1985.982,
     "per_capita_t_co2e": 4.7526,
     "sectors_kt_co2e": {
      "Agriculture": 593.6096,
      "Commercial": 973.6777,
      "Domestic": 2708.7896,
      "Industry": 795.2591,
      "LULUCF": -388.4593,
      "Public Sector": 331.0766,
      "Transport": 3953.9091,
      "Waste": 470.7347
     },
     "gases_kt_co2e": {
      "CO2": 8287.2406,
      "CH4": 757.4846,
      "N2O": 393.8718
     },
     "fuels_kt_co2e": {
      "Electricity": 1710.7965,
      "Gas": 2364.2976,
      "Transport fuel": 3953.9091,
      "Livestock, waste & land": 534.8278,
      "Other fuels": 793.1577,
      "Large industrial sites": 81.6083
     },
     "gwp20": {
      "total_kt_co2e": 10952.0801,
      "per_capita_t_co2e": 5.5147,
      "sectors_kt_co2e": {
       "Agriculture": 1045.2674,
       "Commercial": 1030.7198,
       "Domestic": 2883.6233,
       "Industry": 828.8913,
       "LULUCF": -373.9155,
       "Public Sector": 349.0677,
       "Transport": 3994.9723,
       "Waste": 1193.4538
      },
      "gases_kt_co2e": {
       "CO2": 8287.2406,
       "CH4": 2272.4539,
       "N2O": 392.3855
      },
      "fuels_kt_co2e": {
       "Electricity": 1814.18,
       "Gas": 2487.9919,
       "Transport fuel": 3994.9723,
       "Livestock, waste & land": 1720.2582,
       "Other fuels": 850.7922,
       "Large industrial sites": 83.8856
      }
     }
    },
    "2020": {
     "total_kt_co2e": 8420.5498,
     "population_thousands": 1990.047,
     "per_capita_t_co2e": 4.2313,
     "sectors_kt_co2e": {
      "Agriculture": 564.6486,
      "Commercial": 856.277,
      "Domestic": 2685.509,
      "Industry": 747.5529,
      "LULUCF": -393.8431,
      "Public Sector": 307.1495,
      "Transport": 3239.9934,
      "Waste": 413.2625
     },
     "gases_kt_co2e": {
      "CO2": 7374.104,
      "CH4": 674.5668,
      "N2O": 371.879
     },
     "fuels_kt_co2e": {
      "Electricity": 1472.2753,
      "Gas": 2386.7429,
      "Transport fuel": 3239.9934,
      "Livestock, waste & land": 437.2011,
      "Other fuels": 807.3029,
      "Large industrial sites": 77.0341
     },
     "gwp20": {
      "total_kt_co2e": 9768.2799,
      "per_capita_t_co2e": 4.9086,
      "sectors_kt_co2e": {
       "Agriculture": 992.4372,
       "Commercial": 905.3395,
       "Domestic": 2856.6439,
       "Industry": 777.7835,
       "LULUCF": -380.0612,
       "Public Sector": 323.2383,
       "Transport": 3272.8289,
       "Waste": 1020.0698
      },
      "gases_kt_co2e": {
       "CO2": 7374.104,
       "CH4": 2023.7003,
       "N2O": 370.4757
      },
      "fuels_kt_co2e": {
       "Electricity": 1563.3098,
       "Gas": 2504.8596,
       "Transport fuel": 3272.8289,
       "Livestock, waste & land": 1482.0428,
       "Other fuels": 866.8914,
       "Large industrial sites": 78.3473
      }
     }
    },
    "2021": {
     "total_kt_co2e": 8844.6728,
     "population_thousands": 2001.786,
     "per_capita_t_co2e": 4.4184,
     "sectors_kt_co2e": {
      "Agriculture": 563.2172,
      "Commercial": 979.1711,
      "Domestic": 2716.7732,
      "Industry": 787.4371,
      "LULUCF": -378.0098,
      "Public Sector": 335.3963,
      "Transport": 3415.9518,
      "Waste": 424.7359
     },
     "gases_kt_co2e": {
      "CO2": 7793.1689,
      "CH4": 671.8332,
      "N2O": 379.6707
     },
     "fuels_kt_co2e": {
      "Electricity": 1596.7903,
      "Gas": 2479.7168,
      "Transport fuel": 3415.9518,
      "Livestock, waste & land": 465.1228,
      "Other fuels": 810.6701,
      "Large industrial sites": 76.421
     },
     "gwp20": {
      "total_kt_co2e": 10186.9065,
      "per_capita_t_co2e": 5.0889,
      "sectors_kt_co2e": {
       "Agriculture": 978.8627,
       "Commercial": 1031.3412,
       "Domestic": 2878.5614,
       "Industry": 816.4051,
       "LULUCF": -363.4009,
       "Public Sector": 351.6513,
       "Transport": 3444.0216,
       "Waste": 1049.4641
      },
      "gases_kt_co2e": {
       "CO2": 7793.1689,
       "CH4": 2015.4996,
       "N2O": 378.238
      },
      "fuels_kt_co2e": {
       "Electricity": 1688.2666,
       "Gas": 2589.4216,
       "Transport fuel": 3444.0216,
       "Livestock, waste & land": 1516.9021,
       "Other fuels": 870.1218,
       "Large industrial sites": 78.1728
      }
     }
    },
    "2022": {
     "total_kt_co2e": 8238.596,
     "population_thousands": 2020.486,
     "per_capita_t_co2e": 4.0775,
     "sectors_kt_co2e": {
      "Agriculture": 529.4378,
      "Commercial": 938.3426,
      "Domestic": 2338.963,
      "Industry": 641.4185,
      "LULUCF": -365.0647,
      "Public Sector": 302.1767,
      "Transport": 3443.3053,
      "Waste": 410.0168
     },
     "gases_kt_co2e": {
      "CO2": 7245.5896,
      "CH4": 633.9458,
      "N2O": 359.0606
     },
     "fuels_kt_co2e": {
      "Electricity": 1514.0758,
      "Gas": 2087.8212,
      "Transport fuel": 3443.3053,
      "Livestock, waste & land": 439.9047,
      "Other fuels": 681.7657,
      "Large industrial sites": 71.7233
     },
     "gwp20": {
      "total_kt_co2e": 9505.1325,
      "per_capita_t_co2e": 4.7044,
      "sectors_kt_co2e": {
       "Agriculture": 927.8621,
       "Commercial": 988.8497,
       "Domestic": 2485.8641,
       "Industry": 665.5616,
       "LULUCF": -349.9719,
       "Public Sector": 317.352,
       "Transport": 3468.0448,
       "Waste": 1001.5701
      },
      "gases_kt_co2e": {
       "CO2": 7245.5896,
       "CH4": 1901.8373,
       "N2O": 357.7057
      },
      "fuels_kt_co2e": {
       "Electricity": 1600.2213,
       "Gas": 2183.9143,
       "Transport fuel": 3468.0448,
       "Livestock, waste & land": 1441.5521,
       "Other fuels": 738.1148,
       "Large industrial sites": 73.2853
      }
     }
    },
    "2023": {
     "total_kt_co2e": 7824.3737,
     "population_thousands": 2046.186,
     "per_capita_t_co2e": 3.8239,
     "sectors_kt_co2e": {
      "Agriculture": 534.758,
      "Commercial": 811.0326,
      "Domestic": 2169.028,
      "Industry": 588.3103,
      "LULUCF": -383.0193,
      "Public Sector": 268.7869,
      "Transport": 3407.199,
      "Waste": 428.2782
     },
     "gases_kt_co2e": {
      "CO2": 6839.2186,
      "CH4": 628.7089,
      "N2O": 356.4461
     },
     "fuels_kt_co2e": {
      "Electricity": 1291.7266,
      "Gas": 1918.6162,
      "Transport fuel": 3407.199,
      "Livestock, waste & land": 426.9783,
      "Other fuels": 712.6194,
      "Large industrial sites": 67.2341
     },
     "gwp20": {
      "total_kt_co2e": 9080.4463,
      "per_capita_t_co2e": 4.4377,
      "sectors_kt_co2e": {
       "Agriculture": 914.6082,
       "Commercial": 855.6561,
       "Domestic": 2304.3565,
       "Industry": 610.8065,
       "LULUCF": -369.1245,
       "Public Sector": 282.3428,
       "Transport": 3431.4762,
       "Waste": 1050.3245
      },
      "gases_kt_co2e": {
       "CO2": 6839.2186,
       "CH4": 1886.1266,
       "N2O": 355.101
      },
      "fuels_kt_co2e": {
       "Electricity": 1368.5943,
       "Gas": 2005.5468,
       "Transport fuel": 3431.4762,
       "Livestock, waste & land": 1439.528,
       "Other fuels": 766.5318,
       "Large industrial sites": 68.7691
      }
     }
    },
    "2024": {
     "total_kt_co2e": 7684.3148,
     "population_thousands": 2062.619,
     "per_capita_t_co2e": 3.7255,
     "sectors_kt_co2e": {
      "Agriculture": 545.3632,
      "Commercial": 725.3655,
      "Domestic": 2193.6611,
      "Industry": 542.5234,
      "LULUCF": -377.6559,
      "Public Sector": 265.4763,
      "Transport": 3399.3747,
      "Waste": 390.2065
     },
     "gases_kt_co2e": {
      "CO2": 6748.3975,
      "CH4": 584.0206,
      "N2O": 351.8968
     },
     "fuels_kt_co2e": {
      "Electricity": 1085.5224,
      "Gas": 2038.2563,
      "Transport fuel": 3399.3747,
      "Livestock, waste & land": 380.2647,
      "Other fuels": 718.0655,
      "Large industrial sites": 62.8313
     },
     "gwp20": {
      "total_kt_co2e": 8851.028,
      "per_capita_t_co2e": 4.2912,
      "sectors_kt_co2e": {
       "Agriculture": 915.4113,
       "Commercial": 768.0029,
       "Domestic": 2330.4441,
       "Industry": 566.7955,
       "LULUCF": -363.7841,
       "Public Sector": 278.9386,
       "Transport": 3423.0477,
       "Waste": 932.172
      },
      "gases_kt_co2e": {
       "CO2": 6748.3975,
       "CH4": 1752.0618,
       "N2O": 350.5689
      },
      "fuels_kt_co2e": {
       "Electricity": 1157.5044,
       "Gas": 2129.053,
       "Transport fuel": 3423.0477,
       "Livestock, waste & land": 1302.2319,
       "Other fuels": 774.8536,
       "Large industrial sites": 64.3375
      }
     }
    }
   }
  },
  "north-hampshire": {
   "name": "North Hampshire",
   "las": [
    "Basingstoke and Deane",
    "Hart",
    "Rushmoor"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 3026.6339,
     "population_thousands": 335.058,
     "per_capita_t_co2e": 9.0332,
     "sectors_kt_co2e": {
      "Agriculture": 141.576,
      "Commercial": 508.051,
      "Domestic": 861.8187,
      "Industry": 312.6585,
      "LULUCF": -73.3145,
      "Public Sector": 108.7456,
      "Transport": 992.007,
      "Waste": 175.0916
     },
     "gases_kt_co2e": {
      "CO2": 2679.6294,
      "CH4": 253.2725,
      "N2O": 93.732
     },
     "fuels_kt_co2e": {
      "Electricity": 951.1536,
      "Gas": 662.9865,
      "Transport fuel": 992.007,
      "Livestock, waste & land": 200.9065,
      "Other fuels": 218.9479,
      "Large industrial sites": 0.6324
     },
     "gwp20": {
      "total_kt_co2e": 3532.8254,
      "per_capita_t_co2e": 10.5439,
      "sectors_kt_co2e": {
       "Agriculture": 233.8792,
       "Commercial": 538.1162,
       "Domestic": 918.1562,
       "Industry": 327.9916,
       "LULUCF": -71.2953,
       "Public Sector": 115.0996,
       "Transport": 1005.59,
       "Waste": 465.2879
      },
      "gases_kt_co2e": {
       "CO2": 2679.6294,
       "CH4": 759.8176,
       "N2O": 93.3783
      },
      "fuels_kt_co2e": {
       "Electricity": 1009.2677,
       "Gas": 703.9009,
       "Transport fuel": 1005.59,
       "Livestock, waste & land": 584.2067,
       "Other fuels": 229.0489,
       "Large industrial sites": 0.8111
      }
     }
    },
    "2006": {
     "total_kt_co2e": 3030.717,
     "population_thousands": 338.704,
     "per_capita_t_co2e": 8.948,
     "sectors_kt_co2e": {
      "Agriculture": 137.1327,
      "Commercial": 524.957,
      "Domestic": 877.8024,
      "Industry": 293.5611,
      "LULUCF": -75.1685,
      "Public Sector": 104.7927,
      "Transport": 994.0434,
      "Waste": 173.5962
     },
     "gases_kt_co2e": {
      "CO2": 2693.8014,
      "CH4": 247.0256,
      "N2O": 89.8901
     },
     "fuels_kt_co2e": {
      "Electricity": 1009.9993,
      "Gas": 623.4763,
      "Transport fuel": 994.0434,
      "Livestock, waste & land": 192.7406,
      "Other fuels": 209.8233,
      "Large industrial sites": 0.6342
     },
     "gwp20": {
      "total_kt_co2e": 3524.4293,
      "per_capita_t_co2e": 10.4056,
      "sectors_kt_co2e": {
       "Agriculture": 227.2679,
       "Commercial": 553.105,
       "Domestic": 932.2599,
       "Industry": 307.121,
       "LULUCF": -73.2043,
       "Public Sector": 110.5607,
       "Transport": 1006.7503,
       "Waste": 460.5688
      },
      "gases_kt_co2e": {
       "CO2": 2693.8014,
       "CH4": 741.0769,
       "N2O": 89.5509
      },
      "fuels_kt_co2e": {
       "Electricity": 1064.6689,
       "Gas": 661.9556,
       "Transport fuel": 1006.7503,
       "Livestock, waste & land": 570.6604,
       "Other fuels": 219.5806,
       "Large industrial sites": 0.8133
      }
     }
    },
    "2007": {
     "total_kt_co2e": 2943.7847,
     "population_thousands": 341.94,
     "per_capita_t_co2e": 8.6091,
     "sectors_kt_co2e": {
      "Agriculture": 138.3326,
      "Commercial": 509.0917,
      "Domestic": 848.0366,
      "Industry": 290.5357,
      "LULUCF": -77.2095,
      "Public Sector": 100.6068,
      "Transport": 993.7581,
      "Waste": 140.6327
     },
     "gases_kt_co2e": {
      "CO2": 2643.0069,
      "CH4": 216.0791,
      "N2O": 84.6987
     },
     "fuels_kt_co2e": {
      "Electricity": 985.4515,
      "Gas": 597.6518,
      "Transport fuel": 993.7581,
      "Livestock, waste & land": 158.0921,
      "Other fuels": 208.1362,
      "Large industrial sites": 0.6949
     },
     "gwp20": {
      "total_kt_co2e": 3375.6232,
      "per_capita_t_co2e": 9.872,
      "sectors_kt_co2e": {
       "Agriculture": 228.2591,
       "Commercial": 535.2932,
       "Domestic": 899.3297,
       "Industry": 303.3369,
       "LULUCF": -75.2212,
       "Public Sector": 105.9806,
       "Transport": 1006.1834,
       "Waste": 372.4615
      },
      "gases_kt_co2e": {
       "CO2": 2643.0069,
       "CH4": 648.2373,
       "N2O": 84.3791
      },
      "fuels_kt_co2e": {
       "Electricity": 1036.4129,
       "Gas": 633.8101,
       "Transport fuel": 1006.1834,
       "Livestock, waste & land": 480.7186,
       "Other fuels": 217.603,
       "Large industrial sites": 0.8952
      }
     }
    },
    "2008": {
     "total_kt_co2e": 2914.5024,
     "population_thousands": 345.191,
     "per_capita_t_co2e": 8.4432,
     "sectors_kt_co2e": {
      "Agriculture": 145.7916,
      "Commercial": 517.7473,
      "Domestic": 857.5854,
      "Industry": 273.2586,
      "LULUCF": -81.0005,
      "Public Sector": 100.9308,
      "Transport": 968.4303,
      "Waste": 131.7589
     },
     "gases_kt_co2e": {
      "CO2": 2623.3734,
      "CH4": 210.5071,
      "N2O": 80.6218
     },
     "fuels_kt_co2e": {
      "Electricity": 992.3801,
      "Gas": 609.4998,
      "Transport fuel": 968.4303,
      "Livestock, waste & land": 147.0042,
      "Other fuels": 195.7496,
      "Large industrial sites": 1.4384
     },
     "gwp20": {
      "total_kt_co2e": 3335.2125,
      "per_capita_t_co2e": 9.6619,
      "sectors_kt_co2e": {
       "Agriculture": 232.9103,
       "Commercial": 544.3702,
       "Domestic": 907.6834,
       "Industry": 285.9794,
       "LULUCF": -79.0837,
       "Public Sector": 106.2284,
       "Transport": 979.3759,
       "Waste": 357.7486
      },
      "gases_kt_co2e": {
       "CO2": 2623.3734,
       "CH4": 631.5214,
       "N2O": 80.3175
      },
      "fuels_kt_co2e": {
       "Electricity": 1044.2242,
       "Gas": 643.8894,
       "Transport fuel": 979.3759,
       "Livestock, waste & land": 460.8548,
       "Other fuels": 204.9412,
       "Large industrial sites": 1.9269
      }
     }
    },
    "2009": {
     "total_kt_co2e": 2712.8763,
     "population_thousands": 347.693,
     "per_capita_t_co2e": 7.8025,
     "sectors_kt_co2e": {
      "Agriculture": 137.8599,
      "Commercial": 462.5798,
      "Domestic": 781.5795,
      "Industry": 243.767,
      "LULUCF": -80.806,
      "Public Sector": 89.2142,
      "Transport": 928.3583,
      "Waste": 150.3236
     },
     "gases_kt_co2e": {
      "CO2": 2410.7147,
      "CH4": 224.3423,
      "N2O": 77.8194
     },
     "fuels_kt_co2e": {
      "Electricity": 891.1677,
      "Gas": 549.1673,
      "Transport fuel": 928.3583,
      "Livestock, waste & land": 159.9622,
      "Other fuels": 182.8114,
      "Large industrial sites": 1.4094
     },
     "gwp20": {
      "total_kt_co2e": 3161.2675,
      "per_capita_t_co2e": 9.0921,
      "sectors_kt_co2e": {
       "Agriculture": 218.9971,
       "Commercial": 488.7148,
       "Domestic": 830.2636,
       "Industry": 256.1611,
       "LULUCF": -78.9732,
       "Public Sector": 94.297,
       "Transport": 939.5126,
       "Waste": 412.2945
      },
      "gases_kt_co2e": {
       "CO2": 2410.7147,
       "CH4": 673.027,
       "N2O": 77.5257
      },
      "fuels_kt_co2e": {
       "Electricity": 943.0283,
       "Gas": 580.9124,
       "Transport fuel": 939.5126,
       "Livestock, waste & land": 503.7046,
       "Other fuels": 192.2334,
       "Large industrial sites": 1.8762
      }
     }
    },
    "2010": {
     "total_kt_co2e": 2771.4375,
     "population_thousands": 351.037,
     "per_capita_t_co2e": 7.895,
     "sectors_kt_co2e": {
      "Agriculture": 136.2766,
      "Commercial": 469.0977,
      "Domestic": 836.8398,
      "Industry": 266.6226,
      "LULUCF": -81.4048,
      "Public Sector": 95.2591,
      "Transport": 919.9183,
      "Waste": 128.8282
     },
     "gases_kt_co2e": {
      "CO2": 2492.9093,
      "CH4": 200.1689,
      "N2O": 78.3593
     },
     "fuels_kt_co2e": {
      "Electricity": 898.6712,
      "Gas": 610.6771,
      "Transport fuel": 919.9183,
      "Livestock, waste & land": 135.8779,
      "Other fuels": 204.5464,
      "Large industrial sites": 1.7466
     },
     "gwp20": {
      "total_kt_co2e": 3171.4795,
      "per_capita_t_co2e": 9.0346,
      "sectors_kt_co2e": {
       "Agriculture": 214.605,
       "Commercial": 493.8706,
       "Domestic": 887.0917,
       "Industry": 278.9968,
       "LULUCF": -79.4549,
       "Public Sector": 100.4685,
       "Transport": 929.8196,
       "Waste": 346.0822
      },
      "gases_kt_co2e": {
       "CO2": 2492.9093,
       "CH4": 600.5066,
       "N2O": 78.0636
      },
      "fuels_kt_co2e": {
       "Electricity": 946.8753,
       "Gas": 645.701,
       "Transport fuel": 929.8196,
       "Livestock, waste & land": 432.2367,
       "Other fuels": 214.8187,
       "Large industrial sites": 2.0282
      }
     }
    },
    "2011": {
     "total_kt_co2e": 2578.1086,
     "population_thousands": 354.566,
     "per_capita_t_co2e": 7.2712,
     "sectors_kt_co2e": {
      "Agriculture": 132.726,
      "Commercial": 432.04,
      "Domestic": 744.7356,
      "Industry": 238.0688,
      "LULUCF": -82.8435,
      "Public Sector": 83.9806,
      "Transport": 898.7311,
      "Waste": 130.67
     },
     "gases_kt_co2e": {
      "CO2": 2298.432,
      "CH4": 194.9304,
      "N2O": 84.746
     },
     "fuels_kt_co2e": {
      "Electricity": 859.2001,
      "Gas": 500.019,
      "Transport fuel": 898.7311,
      "Livestock, waste & land": 137.9215,
      "Other fuels": 181.3898,
      "Large industrial sites": 0.847
     },
     "gwp20": {
      "total_kt_co2e": 2967.6495,
      "per_capita_t_co2e": 8.3698,
      "sectors_kt_co2e": {
       "Agriculture": 212.5856,
       "Commercial": 455.6132,
       "Domestic": 792.2325,
       "Industry": 249.5493,
       "LULUCF": -80.9227,
       "Public Sector": 88.7931,
       "Transport": 909.5459,
       "Waste": 340.2526
      },
      "gases_kt_co2e": {
       "CO2": 2298.432,
       "CH4": 584.7913,
       "N2O": 84.4262
      },
      "fuels_kt_co2e": {
       "Electricity": 905.9378,
       "Gas": 531.6788,
       "Transport fuel": 909.5459,
       "Livestock, waste & land": 428.1491,
       "Other fuels": 191.2145,
       "Large industrial sites": 1.1235
      }
     }
    },
    "2012": {
     "total_kt_co2e": 2641.2412,
     "population_thousands": 359.207,
     "per_capita_t_co2e": 7.353,
     "sectors_kt_co2e": {
      "Agriculture": 138.44,
      "Commercial": 442.6273,
      "Domestic": 799.8957,
      "Industry": 242.8859,
      "LULUCF": -79.8,
      "Public Sector": 86.8006,
      "Transport": 881.7073,
      "Waste": 128.6844
     },
     "gases_kt_co2e": {
      "CO2": 2362.6618,
      "CH4": 187.7839,
      "N2O": 90.7954
     },
     "fuels_kt_co2e": {
      "Electricity": 886.5128,
      "Gas": 551.6421,
      "Transport fuel": 881.7073,
      "Livestock, waste & land": 138.6601,
      "Other fuels": 181.5653,
      "Large industrial sites": 1.1535
     },
     "gwp20": {
      "total_kt_co2e": 3016.4663,
      "per_capita_t_co2e": 8.3976,
      "sectors_kt_co2e": {
       "Agriculture": 219.1708,
       "Commercial": 464.1589,
       "Domestic": 850.2407,
       "Industry": 254.216,
       "LULUCF": -77.9194,
       "Public Sector": 91.6559,
       "Transport": 890.9011,
       "Waste": 324.0423
      },
      "gases_kt_co2e": {
       "CO2": 2362.6618,
       "CH4": 563.3517,
       "N2O": 90.4528
      },
      "fuels_kt_co2e": {
       "Electricity": 927.4306,
       "Gas": 590.1338,
       "Transport fuel": 890.9011,
       "Livestock, waste & land": 415.5468,
       "Other fuels": 190.9842,
       "Large industrial sites": 1.4697
      }
     }
    },
    "2013": {
     "total_kt_co2e": 2543.756,
     "population_thousands": 362.659,
     "per_capita_t_co2e": 7.0142,
     "sectors_kt_co2e": {
      "Agriculture": 134.8847,
      "Commercial": 402.7967,
      "Domestic": 782.583,
      "Industry": 233.7235,
      "LULUCF": -83.9666,
      "Public Sector": 82.2255,
      "Transport": 870.8602,
      "Waste": 120.649
     },
     "gases_kt_co2e": {
      "CO2": 2280.8187,
      "CH4": 181.6323,
      "N2O": 81.3051
     },
     "fuels_kt_co2e": {
      "Electricity": 796.94,
      "Gas": 565.0441,
      "Transport fuel": 870.8602,
      "Livestock, waste & land": 124.4839,
      "Other fuels": 185.6766,
      "Large industrial sites": 0.7513
     },
     "gwp20": {
      "total_kt_co2e": 2906.7137,
      "per_capita_t_co2e": 8.015,
      "sectors_kt_co2e": {
       "Agriculture": 213.1476,
       "Commercial": 419.5265,
       "Domestic": 827.5264,
       "Industry": 243.302,
       "LULUCF": -82.2235,
       "Public Sector": 86.3762,
       "Transport": 879.7621,
       "Waste": 319.2964
      },
      "gases_kt_co2e": {
       "CO2": 2280.8187,
       "CH4": 544.8968,
       "N2O": 80.9983
      },
      "fuels_kt_co2e": {
       "Electricity": 827.3678,
       "Gas": 600.9586,
       "Transport fuel": 879.7621,
       "Livestock, waste & land": 402.1822,
       "Other fuels": 195.491,
       "Large industrial sites": 0.952
      }
     }
    },
    "2014": {
     "total_kt_co2e": 2357.8799,
     "population_thousands": 366.149,
     "per_capita_t_co2e": 6.4397,
     "sectors_kt_co2e": {
      "Agriculture": 127.5429,
      "Commercial": 357.4667,
      "Domestic": 669.28,
      "Industry": 211.954,
      "LULUCF": -83.3792,
      "Public Sector": 74.0759,
      "Transport": 889.1717,
      "Waste": 111.7679
     },
     "gases_kt_co2e": {
      "CO2": 2103.3423,
      "CH4": 170.9503,
      "N2O": 83.5873
     },
     "fuels_kt_co2e": {
      "Electricity": 684.2522,
      "Gas": 486.1089,
      "Transport fuel": 889.1717,
      "Livestock, waste & land": 118.1774,
      "Other fuels": 178.8758,
      "Large industrial sites": 1.2939
     },
     "gwp20": {
      "total_kt_co2e": 2699.4649,
      "per_capita_t_co2e": 7.3726,
      "sectors_kt_co2e": {
       "Agriculture": 206.1438,
       "Commercial": 374.6289,
       "Domestic": 711.3987,
       "Industry": 221.5371,
       "LULUCF": -81.5282,
       "Public Sector": 78.2177,
       "Transport": 897.8556,
       "Waste": 291.2113
      },
      "gases_kt_co2e": {
       "CO2": 2103.3423,
       "CH4": 512.8508,
       "N2O": 83.2719
      },
      "fuels_kt_co2e": {
       "Electricity": 715.7136,
       "Gas": 518.7769,
       "Transport fuel": 897.8556,
       "Livestock, waste & land": 377.2051,
       "Other fuels": 188.4043,
       "Large industrial sites": 1.5093
      }
     }
    },
    "2015": {
     "total_kt_co2e": 2287.5409,
     "population_thousands": 369.286,
     "per_capita_t_co2e": 6.1945,
     "sectors_kt_co2e": {
      "Agriculture": 133.3929,
      "Commercial": 319.1688,
      "Domestic": 644.2252,
      "Industry": 200.6577,
      "LULUCF": -86.1466,
      "Public Sector": 69.0286,
      "Transport": 898.462,
      "Waste": 108.7523
     },
     "gases_kt_co2e": {
      "CO2": 2039.4104,
      "CH4": 165.7151,
      "N2O": 82.4155
     },
     "fuels_kt_co2e": {
      "Electricity": 593.2276,
      "Gas": 505.5449,
      "Transport fuel": 898.462,
      "Livestock, waste & land": 109.8114,
      "Other fuels": 180.0335,
      "Large industrial sites": 0.4616
     },
     "gwp20": {
      "total_kt_co2e": 2618.6602,
      "per_capita_t_co2e": 7.0911,
      "sectors_kt_co2e": {
       "Agriculture": 209.2872,
       "Commercial": 335.396,
       "Domestic": 685.5407,
       "Industry": 209.7217,
       "LULUCF": -84.3691,
       "Public Sector": 72.9441,
       "Transport": 906.9515,
       "Waste": 283.1881
      },
      "gases_kt_co2e": {
       "CO2": 2039.4104,
       "CH4": 497.1453,
       "N2O": 82.1045
      },
      "fuels_kt_co2e": {
       "Electricity": 622.3127,
       "Gas": 538.1478,
       "Transport fuel": 906.9515,
       "Livestock, waste & land": 360.9912,
       "Other fuels": 189.734,
       "Large industrial sites": 0.523
      }
     }
    },
    "2016": {
     "total_kt_co2e": 2225.9818,
     "population_thousands": 373.297,
     "per_capita_t_co2e": 5.963,
     "sectors_kt_co2e": {
      "Agriculture": 131.6464,
      "Commercial": 268.0049,
      "Domestic": 613.9041,
      "Industry": 185.4369,
      "LULUCF": -81.9064,
      "Public Sector": 56.6053,
      "Transport": 926.3697,
      "Waste": 125.9209
     },
     "gases_kt_co2e": {
      "CO2": 1965.2635,
      "CH4": 177.9525,
      "N2O": 82.766
     },
     "fuels_kt_co2e": {
      "Electricity": 480.1394,
      "Gas": 511.7827,
      "Transport fuel": 926.3697,
      "Livestock, waste & land": 131.4268,
      "Other fuels": 174.9449,
      "Large industrial sites": 1.3184
     },
     "gwp20": {
      "total_kt_co2e": 2581.5746,
      "per_capita_t_co2e": 6.9156,
      "sectors_kt_co2e": {
       "Agriculture": 206.4262,
       "Commercial": 281.6975,
       "Domestic": 651.4017,
       "Industry": 193.2036,
       "LULUCF": -79.9446,
       "Public Sector": 59.6214,
       "Transport": 934.9338,
       "Waste": 334.235
      },
      "gases_kt_co2e": {
       "CO2": 1965.2635,
       "CH4": 533.8574,
       "N2O": 82.4537
      },
      "fuels_kt_co2e": {
       "Electricity": 504.0955,
       "Gas": 540.855,
       "Transport fuel": 934.9338,
       "Livestock, waste & land": 415.6294,
       "Other fuels": 184.6451,
       "Large industrial sites": 1.4158
      }
     }
    },
    "2017": {
     "total_kt_co2e": 2148.979,
     "population_thousands": 374.995,
     "per_capita_t_co2e": 5.7307,
     "sectors_kt_co2e": {
      "Agriculture": 133.7232,
      "Commercial": 208.2709,
      "Domestic": 574.0168,
      "Industry": 177.9577,
      "LULUCF": -84.8736,
      "Public Sector": 64.292,
      "Transport": 927.9165,
      "Waste": 147.6755
     },
     "gases_kt_co2e": {
      "CO2": 1867.8069,
      "CH4": 195.3026,
      "N2O": 85.8695
     },
     "fuels_kt_co2e": {
      "Electricity": 419.6393,
      "Gas": 471.9117,
      "Transport fuel": 927.9165,
      "Livestock, waste & land": 151.4746,
      "Other fuels": 176.6121,
      "Large industrial sites": 1.4248
     },
     "gwp20": {
      "total_kt_co2e": 2539.2601,
      "per_capita_t_co2e": 6.7715,
      "sectors_kt_co2e": {
       "Agriculture": 206.7682,
       "Commercial": 219.4757,
       "Domestic": 608.823,
       "Industry": 185.1443,
       "LULUCF": -83.1048,
       "Public Sector": 67.7561,
       "Transport": 937.1696,
       "Waste": 397.228
      },
      "gases_kt_co2e": {
       "CO2": 1867.8069,
       "CH4": 585.9077,
       "N2O": 85.5454
      },
      "fuels_kt_co2e": {
       "Electricity": 441.4992,
       "Gas": 496.9793,
       "Transport fuel": 937.1696,
       "Livestock, waste & land": 474.8873,
       "Other fuels": 187.1595,
       "Large industrial sites": 1.5652
      }
     }
    },
    "2018": {
     "total_kt_co2e": 2139.132,
     "population_thousands": 376.222,
     "per_capita_t_co2e": 5.6858,
     "sectors_kt_co2e": {
      "Agriculture": 121.6602,
      "Commercial": 258.7147,
      "Domestic": 567.5821,
      "Industry": 165.6965,
      "LULUCF": -84.0687,
      "Public Sector": 53.0998,
      "Transport": 912.0273,
      "Waste": 144.4201
     },
     "gases_kt_co2e": {
      "CO2": 1860.2222,
      "CH4": 194.1382,
      "N2O": 84.7716
     },
     "fuels_kt_co2e": {
      "Electricity": 388.7967,
      "Gas": 507.9723,
      "Transport fuel": 912.0273,
      "Livestock, waste & land": 148.6129,
      "Other fuels": 180.8441,
      "Large industrial sites": 0.8788
     },
     "gwp20": {
      "total_kt_co2e": 2527.0885,
      "per_capita_t_co2e": 6.717,
      "sectors_kt_co2e": {
       "Agriculture": 197.7543,
       "Commercial": 272.5005,
       "Domestic": 602.4044,
       "Industry": 172.4544,
       "LULUCF": -82.2017,
       "Public Sector": 55.8323,
       "Transport": 921.9843,
       "Waste": 386.36
      },
      "gases_kt_co2e": {
       "CO2": 1860.2222,
       "CH4": 582.4147,
       "N2O": 84.4517
      },
      "fuels_kt_co2e": {
       "Electricity": 409.6985,
       "Gas": 534.5211,
       "Transport fuel": 921.9843,
       "Livestock, waste & land": 467.699,
       "Other fuels": 192.2039,
       "Large industrial sites": 0.9816
      }
     }
    },
    "2019": {
     "total_kt_co2e": 2014.7365,
     "population_thousands": 378.879,
     "per_capita_t_co2e": 5.3176,
     "sectors_kt_co2e": {
      "Agriculture": 127.7345,
      "Commercial": 230.8804,
      "Domestic": 545.0724,
      "Industry": 160.0113,
      "LULUCF": -84.9166,
      "Public Sector": 47.0833,
      "Transport": 887.8665,
      "Waste": 101.0047
     },
     "gases_kt_co2e": {
      "CO2": 1776.2467,
      "CH4": 149.5376,
      "N2O": 88.9523
     },
     "fuels_kt_co2e": {
      "Electricity": 350.0789,
      "Gas": 491.3618,
      "Transport fuel": 887.8665,
      "Livestock, waste & land": 108.6223,
      "Other fuels": 176.4423,
      "Large industrial sites": 0.3647
     },
     "gwp20": {
      "total_kt_co2e": 2313.476,
      "per_capita_t_co2e": 6.1061,
      "sectors_kt_co2e": {
       "Agriculture": 203.9523,
       "Commercial": 244.4241,
       "Domestic": 579.9372,
       "Industry": 166.4409,
       "LULUCF": -83.119,
       "Public Sector": 49.6464,
       "Transport": 896.9723,
       "Waste": 255.2218
      },
      "gases_kt_co2e": {
       "CO2": 1776.2467,
       "CH4": 448.6127,
       "N2O": 88.6166
      },
      "fuels_kt_co2e": {
       "Electricity": 371.2342,
       "Gas": 517.0687,
       "Transport fuel": 896.9723,
       "Livestock, waste & land": 340.0088,
       "Other fuels": 187.7566,
       "Large industrial sites": 0.4355
      }
     }
    },
    "2020": {
     "total_kt_co2e": 1782.6258,
     "population_thousands": 381.564,
     "per_capita_t_co2e": 4.6719,
     "sectors_kt_co2e": {
      "Agriculture": 117.9308,
      "Commercial": 209.2191,
      "Domestic": 540.0404,
      "Industry": 144.1954,
      "LULUCF": -86.0229,
      "Public Sector": 45.3495,
      "Transport": 720.6486,
      "Waste": 91.2649
     },
     "gases_kt_co2e": {
      "CO2": 1567.7729,
      "CH4": 134.4343,
      "N2O": 80.4186
     },
     "fuels_kt_co2e": {
      "Electricity": 310.5879,
      "Gas": 486.8708,
      "Transport fuel": 720.6486,
      "Livestock, waste & land": 87.1972,
      "Other fuels": 175.3977,
      "Large industrial sites": 1.9236
     },
     "gwp20": {
      "total_kt_co2e": 2051.1908,
      "per_capita_t_co2e": 5.3757,
      "sectors_kt_co2e": {
       "Agriculture": 188.5874,
       "Commercial": 221.2924,
       "Domestic": 574.113,
       "Industry": 149.9081,
       "LULUCF": -84.3943,
       "Public Sector": 47.7313,
       "Transport": 727.8488,
       "Waste": 226.1041
      },
      "gases_kt_co2e": {
       "CO2": 1567.7729,
       "CH4": 403.3029,
       "N2O": 80.1151
      },
      "fuels_kt_co2e": {
       "Electricity": 329.7922,
       "Gas": 510.9653,
       "Transport fuel": 727.8488,
       "Livestock, waste & land": 293.5153,
       "Other fuels": 187.0418,
       "Large industrial sites": 2.0274
      }
     }
    },
    "2021": {
     "total_kt_co2e": 1881.0516,
     "population_thousands": 386.071,
     "per_capita_t_co2e": 4.8723,
     "sectors_kt_co2e": {
      "Agriculture": 115.5733,
      "Commercial": 237.4147,
      "Domestic": 551.2052,
      "Industry": 149.7982,
      "LULUCF": -82.5092,
      "Public Sector": 48.4036,
      "Transport": 770.9512,
      "Waste": 90.2146
     },
     "gases_kt_co2e": {
      "CO2": 1669.6316,
      "CH4": 130.3967,
      "N2O": 81.0234
     },
     "fuels_kt_co2e": {
      "Electricity": 337.2784,
      "Gas": 506.7422,
      "Transport fuel": 770.9512,
      "Livestock, waste & land": 88.5207,
      "Other fuels": 176.5543,
      "Large industrial sites": 1.0048
     },
     "gwp20": {
      "total_kt_co2e": 2141.5393,
      "per_capita_t_co2e": 5.547,
      "sectors_kt_co2e": {
       "Agriculture": 184.9041,
       "Commercial": 250.1395,
       "Domestic": 583.6515,
       "Industry": 155.1702,
       "LULUCF": -80.6947,
       "Public Sector": 50.758,
       "Transport": 777.183,
       "Waste": 220.4277
      },
      "gases_kt_co2e": {
       "CO2": 1669.6316,
       "CH4": 391.1901,
       "N2O": 80.7176
      },
      "fuels_kt_co2e": {
       "Electricity": 356.6003,
       "Gas": 529.1609,
       "Transport fuel": 777.183,
       "Livestock, waste & land": 289.155,
       "Other fuels": 188.2536,
       "Large industrial sites": 1.1866
      }
     }
    },
    "2022": {
     "total_kt_co2e": 1735.7576,
     "population_thousands": 390.131,
     "per_capita_t_co2e": 4.4492,
     "sectors_kt_co2e": {
      "Agriculture": 102.0418,
      "Commercial": 214.9207,
      "Domestic": 474.1338,
      "Industry": 113.8677,
      "LULUCF": -79.8538,
      "Public Sector": 42.1622,
      "Transport": 773.8399,
      "Waste": 94.6453
     },
     "gases_kt_co2e": {
      "CO2": 1531.3631,
      "CH4": 127.5995,
      "N2O": 76.7951
     },
     "fuels_kt_co2e": {
      "Electricity": 317.9979,
      "Gas": 410.7448,
      "Transport fuel": 773.8399,
      "Livestock, waste & land": 88.066,
      "Other fuels": 144.0703,
      "Large industrial sites": 1.0388
     },
     "gwp20": {
      "total_kt_co2e": 1990.6668,
      "per_capita_t_co2e": 5.1026,
      "sectors_kt_co2e": {
       "Agriculture": 164.5962,
       "Commercial": 226.5461,
       "Domestic": 503.5806,
       "Industry": 118.1762,
       "LULUCF": -77.9334,
       "Public Sector": 44.2966,
       "Transport": 779.2884,
       "Waste": 232.1161
      },
      "gases_kt_co2e": {
       "CO2": 1531.3631,
       "CH4": 382.7984,
       "N2O": 76.5053
      },
      "fuels_kt_co2e": {
       "Electricity": 336.0909,
       "Gas": 429.6495,
       "Transport fuel": 779.2884,
       "Livestock, waste & land": 289.4158,
       "Other fuels": 155.0517,
       "Large industrial sites": 1.1704
      }
     }
    },
    "2023": {
     "total_kt_co2e": 1646.8398,
     "population_thousands": 396.732,
     "per_capita_t_co2e": 4.151,
     "sectors_kt_co2e": {
      "Agriculture": 107.239,
      "Commercial": 189.6998,
      "Domestic": 439.6736,
      "Industry": 85.5946,
      "LULUCF": -83.9442,
      "Public Sector": 38.6876,
      "Transport": 769.959,
      "Waste": 99.9304
     },
     "gases_kt_co2e": {
      "CO2": 1440.0917,
      "CH4": 129.5622,
      "N2O": 77.1859
     },
     "fuels_kt_co2e": {
      "Electricity": 268.9567,
      "Gas": 369.3957,
      "Transport fuel": 769.959,
      "Livestock, waste & land": 89.2441,
      "Other fuels": 148.6485,
      "Large industrial sites": 0.6357
     },
     "gwp20": {
      "total_kt_co2e": 1905.6728,
      "per_capita_t_co2e": 4.8034,
      "sectors_kt_co2e": {
       "Agriculture": 169.476,
       "Commercial": 200.1736,
       "Domestic": 466.8652,
       "Industry": 88.8461,
       "LULUCF": -82.2889,
       "Public Sector": 40.6537,
       "Transport": 775.3334,
       "Waste": 246.6137
      },
      "gases_kt_co2e": {
       "CO2": 1440.0917,
       "CH4": 388.6865,
       "N2O": 76.8946
      },
      "fuels_kt_co2e": {
       "Electricity": 284.9618,
       "Gas": 386.1327,
       "Transport fuel": 775.3334,
       "Livestock, waste & land": 299.2178,
       "Other fuels": 159.2334,
       "Large industrial sites": 0.7936
      }
     }
    },
    "2024": {
     "total_kt_co2e": 1636.3064,
     "population_thousands": 402.023,
     "per_capita_t_co2e": 4.0702,
     "sectors_kt_co2e": {
      "Agriculture": 108.3562,
      "Commercial": 171.2431,
      "Domestic": 451.8166,
      "Industry": 82.7023,
      "LULUCF": -82.8775,
      "Public Sector": 37.1819,
      "Transport": 770.8458,
      "Waste": 97.038
     },
     "gases_kt_co2e": {
      "CO2": 1434.9137,
      "CH4": 124.9119,
      "N2O": 76.4807
     },
     "fuels_kt_co2e": {
      "Electricity": 230.3303,
      "Gas": 398.5274,
      "Transport fuel": 770.8458,
      "Livestock, waste & land": 84.115,
      "Other fuels": 151.8562,
      "Large industrial sites": 0.6317
     },
     "gwp20": {
      "total_kt_co2e": 1885.8415,
      "per_capita_t_co2e": 4.6909,
      "sectors_kt_co2e": {
       "Agriculture": 167.736,
       "Commercial": 181.3325,
       "Domestic": 479.5357,
       "Industry": 86.3641,
       "LULUCF": -81.2324,
       "Public Sector": 39.024,
       "Transport": 776.0545,
       "Waste": 237.0271
      },
      "gases_kt_co2e": {
       "CO2": 1434.9137,
       "CH4": 374.7358,
       "N2O": 76.1921
      },
      "fuels_kt_co2e": {
       "Electricity": 245.6036,
       "Gas": 416.2804,
       "Transport fuel": 776.0545,
       "Livestock, waste & land": 284.4206,
       "Other fuels": 162.6976,
       "Large industrial sites": 0.7849
      }
     }
    }
   }
  },
  "mid-hampshire": {
   "name": "Mid-Hampshire",
   "las": [
    "Winchester",
    "East Hampshire",
    "New Forest",
    "Test Valley"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 6010.5444,
     "population_thousands": 470.591,
     "per_capita_t_co2e": 12.7723,
     "sectors_kt_co2e": {
      "Agriculture": 436.5353,
      "Commercial": 564.6739,
      "Domestic": 1318.4327,
      "Industry": 1826.4601,
      "LULUCF": -216.4517,
      "Public Sector": 199.3691,
      "Transport": 1672.1724,
      "Waste": 209.3526
     },
     "gases_kt_co2e": {
      "CO2": 5107.149,
      "CH4": 704.1734,
      "N2O": 199.222
     },
     "fuels_kt_co2e": {
      "Electricity": 1315.8293,
      "Gas": 859.5258,
      "Transport fuel": 1672.1724,
      "Livestock, waste & land": 325.8037,
      "Other fuels": 420.9262,
      "Large industrial sites": 1416.287
     },
     "gwp20": {
      "total_kt_co2e": 7418.1393,
      "per_capita_t_co2e": 15.7634,
      "sectors_kt_co2e": {
       "Agriculture": 796.9727,
       "Commercial": 598.0372,
       "Domestic": 1401.5601,
       "Industry": 2333.5092,
       "LULUCF": -206.0854,
       "Public Sector": 211.0323,
       "Transport": 1695.0173,
       "Waste": 588.0959
      },
      "gases_kt_co2e": {
       "CO2": 5107.149,
       "CH4": 2112.5201,
       "N2O": 198.4702
      },
      "fuels_kt_co2e": {
       "Electricity": 1396.2246,
       "Gas": 912.5691,
       "Transport fuel": 1695.0173,
       "Livestock, waste & land": 1072.2679,
       "Other fuels": 438.559,
       "Large industrial sites": 1903.5015
      }
     }
    },
    "2006": {
     "total_kt_co2e": 5718.4584,
     "population_thousands": 473.273,
     "per_capita_t_co2e": 12.0828,
     "sectors_kt_co2e": {
      "Agriculture": 414.2101,
      "Commercial": 543.8682,
      "Domestic": 1322.9029,
      "Industry": 1617.4524,
      "LULUCF": -223.7155,
      "Public Sector": 175.2507,
      "Transport": 1662.0405,
      "Waste": 206.4491
     },
     "gases_kt_co2e": {
      "CO2": 4862.5622,
      "CH4": 665.4068,
      "N2O": 190.4894
     },
     "fuels_kt_co2e": {
      "Electricity": 1344.2153,
      "Gas": 770.4976,
      "Transport fuel": 1662.0405,
      "Livestock, waste & land": 296.8007,
      "Other fuels": 404.1195,
      "Large industrial sites": 1240.7848
     },
     "gwp20": {
      "total_kt_co2e": 7048.5532,
      "per_capita_t_co2e": 14.8932,
      "sectors_kt_co2e": {
       "Agriculture": 751.7486,
       "Commercial": 572.8948,
       "Domestic": 1401.8687,
       "Industry": 2088.334,
       "LULUCF": -213.4541,
       "Public Sector": 184.8628,
       "Transport": 1683.2676,
       "Waste": 579.0308
      },
      "gases_kt_co2e": {
       "CO2": 4862.5622,
       "CH4": 1996.2203,
       "N2O": 189.7706
      },
      "fuels_kt_co2e": {
       "Electricity": 1416.9755,
       "Gas": 818.0507,
       "Transport fuel": 1683.2676,
       "Livestock, waste & land": 1014.5004,
       "Other fuels": 421.1112,
       "Large industrial sites": 1694.6477
      }
     }
    },
    "2007": {
     "total_kt_co2e": 5875.6199,
     "population_thousands": 476.974,
     "per_capita_t_co2e": 12.3185,
     "sectors_kt_co2e": {
      "Agriculture": 419.1706,
      "Commercial": 535.7382,
      "Domestic": 1263.0733,
      "Industry": 1876.6431,
      "LULUCF": -230.3044,
      "Public Sector": 165.7568,
      "Transport": 1675.7549,
      "Waste": 169.7874
     },
     "gases_kt_co2e": {
      "CO2": 5010.0661,
      "CH4": 677.2495,
      "N2O": 188.3042
     },
     "fuels_kt_co2e": {
      "Electricity": 1327.0828,
      "Gas": 722.9443,
      "Transport fuel": 1675.7549,
      "Livestock, waste & land": 255.5626,
      "Other fuels": 399.5302,
      "Large industrial sites": 1494.745
     },
     "gwp20": {
      "total_kt_co2e": 7229.4081,
      "per_capita_t_co2e": 15.1568,
      "sectors_kt_co2e": {
       "Agriculture": 766.9676,
       "Commercial": 563.1673,
       "Domestic": 1337.0915,
       "Industry": 2442.4429,
       "LULUCF": -219.9215,
       "Public Sector": 174.5563,
       "Transport": 1696.6311,
       "Waste": 468.4729
      },
      "gases_kt_co2e": {
       "CO2": 5010.0661,
       "CH4": 2031.7484,
       "N2O": 187.5936
      },
      "fuels_kt_co2e": {
       "Electricity": 1395.7111,
       "Gas": 766.6827,
       "Transport fuel": 1696.6311,
       "Livestock, waste & land": 909.7972,
       "Other fuels": 416.2161,
       "Large industrial sites": 2044.3699
      }
     }
    },
    "2008": {
     "total_kt_co2e": 5676.0874,
     "population_thousands": 480.199,
     "per_capita_t_co2e": 11.8203,
     "sectors_kt_co2e": {
      "Agriculture": 427.4295,
      "Commercial": 535.5359,
      "Domestic": 1280.9013,
      "Industry": 1720.3579,
      "LULUCF": -241.8666,
      "Public Sector": 164.0953,
      "Transport": 1620.9761,
      "Waste": 168.658
     },
     "gases_kt_co2e": {
      "CO2": 4874.5147,
      "CH4": 620.1976,
      "N2O": 181.3751
     },
     "fuels_kt_co2e": {
      "Electricity": 1332.0994,
      "Gas": 725.4291,
      "Transport fuel": 1620.9761,
      "Livestock, waste & land": 239.0194,
      "Other fuels": 392.9022,
      "Large industrial sites": 1365.6613
     },
     "gwp20": {
      "total_kt_co2e": 6915.7983,
      "per_capita_t_co2e": 14.4019,
      "sectors_kt_co2e": {
       "Agriculture": 763.0041,
       "Commercial": 562.9402,
       "Domestic": 1353.4588,
       "Industry": 2190.2761,
       "LULUCF": -231.6491,
       "Public Sector": 172.6709,
       "Transport": 1639.2773,
       "Waste": 465.82
      },
      "gases_kt_co2e": {
       "CO2": 4874.5147,
       "CH4": 1860.5929,
       "N2O": 180.6907
      },
      "fuels_kt_co2e": {
       "Electricity": 1401.6912,
       "Gas": 766.3601,
       "Transport fuel": 1639.2773,
       "Livestock, waste & land": 879.3248,
       "Other fuels": 409.1654,
       "Large industrial sites": 1819.9794
      }
     }
    },
    "2009": {
     "total_kt_co2e": 5346.0498,
     "population_thousands": 483.318,
     "per_capita_t_co2e": 11.0611,
     "sectors_kt_co2e": {
      "Agriculture": 414.7413,
      "Commercial": 483.9242,
      "Domestic": 1174.2356,
      "Industry": 1664.8996,
      "LULUCF": -242.5791,
      "Public Sector": 150.115,
      "Transport": 1562.4964,
      "Waste": 138.2168
     },
     "gases_kt_co2e": {
      "CO2": 4553.9685,
      "CH4": 613.1953,
      "N2O": 178.886
     },
     "fuels_kt_co2e": {
      "Electricity": 1201.3827,
      "Gas": 659.9989,
      "Transport fuel": 1562.4964,
      "Livestock, waste & land": 200.2131,
      "Other fuels": 371.4203,
      "Large industrial sites": 1350.5383
     },
     "gwp20": {
      "total_kt_co2e": 6571.7652,
      "per_capita_t_co2e": 13.5972,
      "sectors_kt_co2e": {
       "Agriculture": 740.528,
       "Commercial": 511.1608,
       "Domestic": 1245.2511,
       "Industry": 2194.6702,
       "LULUCF": -232.5664,
       "Public Sector": 158.653,
       "Transport": 1581.1295,
       "Waste": 372.939
      },
      "gases_kt_co2e": {
       "CO2": 4553.9685,
       "CH4": 1839.5858,
       "N2O": 178.2109
      },
      "fuels_kt_co2e": {
       "Electricity": 1271.2959,
       "Gas": 698.1507,
       "Transport fuel": 1581.1295,
       "Livestock, waste & land": 768.044,
       "Other fuels": 388.5724,
       "Large industrial sites": 1864.5728
      }
     }
    },
    "2010": {
     "total_kt_co2e": 4616.4911,
     "population_thousands": 486.857,
     "per_capita_t_co2e": 9.4822,
     "sectors_kt_co2e": {
      "Agriculture": 412.0579,
      "Commercial": 498.7186,
      "Domestic": 1261.7449,
      "Industry": 846.7845,
      "LULUCF": -244.2223,
      "Public Sector": 159.1925,
      "Transport": 1552.5027,
      "Waste": 129.7123
     },
     "gases_kt_co2e": {
      "CO2": 3946.219,
      "CH4": 492.6257,
      "N2O": 177.6464
     },
     "fuels_kt_co2e": {
      "Electricity": 1231.5151,
      "Gas": 730.268,
      "Transport fuel": 1552.5027,
      "Livestock, waste & land": 186.0342,
      "Other fuels": 411.5197,
      "Large industrial sites": 504.6513
     },
     "gwp20": {
      "total_kt_co2e": 5601.072,
      "per_capita_t_co2e": 11.5046,
      "sectors_kt_co2e": {
       "Agriculture": 732.4111,
       "Commercial": 524.9444,
       "Domestic": 1335.0099,
       "Industry": 1160.3781,
       "LULUCF": -233.9506,
       "Public Sector": 167.8703,
       "Transport": 1569.0595,
       "Waste": 345.3493
      },
      "gases_kt_co2e": {
       "CO2": 3946.219,
       "CH4": 1477.8771,
       "N2O": 176.976
      },
      "fuels_kt_co2e": {
       "Electricity": 1297.5726,
       "Gas": 772.1507,
       "Transport fuel": 1569.0595,
       "Livestock, waste & land": 729.5915,
       "Other fuels": 429.9062,
       "Large industrial sites": 802.7915
      }
     }
    },
    "2011": {
     "total_kt_co2e": 4202.6369,
     "population_thousands": 489.656,
     "per_capita_t_co2e": 8.5828,
     "sectors_kt_co2e": {
      "Agriculture": 392.7897,
      "Commercial": 464.6697,
      "Domestic": 1112.3274,
      "Industry": 673.1586,
      "LULUCF": -251.3272,
      "Public Sector": 143.7015,
      "Transport": 1531.5938,
      "Waste": 135.7234
     },
     "gases_kt_co2e": {
      "CO2": 3551.7494,
      "CH4": 471.5028,
      "N2O": 179.3847
     },
     "fuels_kt_co2e": {
      "Electricity": 1174.5397,
      "Gas": 606.6577,
      "Transport fuel": 1531.5938,
      "Livestock, waste & land": 179.1597,
      "Other fuels": 357.7954,
      "Large industrial sites": 352.8906
     },
     "gwp20": {
      "total_kt_co2e": 5144.9655,
      "per_capita_t_co2e": 10.5073,
      "sectors_kt_co2e": {
       "Agriculture": 698.793,
       "Commercial": 489.9233,
       "Domestic": 1181.1187,
       "Industry": 951.794,
       "LULUCF": -240.9595,
       "Public Sector": 151.904,
       "Transport": 1549.8427,
       "Waste": 362.5493
      },
      "gases_kt_co2e": {
       "CO2": 3551.7494,
       "CH4": 1414.5083,
       "N2O": 178.7078
      },
      "fuels_kt_co2e": {
       "Electricity": 1238.4308,
       "Gas": 645.0694,
       "Transport fuel": 1549.8427,
       "Livestock, waste & land": 719.8118,
       "Other fuels": 375.7442,
       "Large industrial sites": 616.0666
      }
     }
    },
    "2012": {
     "total_kt_co2e": 4348.9194,
     "population_thousands": 491.958,
     "per_capita_t_co2e": 8.84,
     "sectors_kt_co2e": {
      "Agriculture": 403.0074,
      "Commercial": 500.1947,
      "Domestic": 1192.3749,
      "Industry": 687.9399,
      "LULUCF": -241.836,
      "Public Sector": 156.3387,
      "Transport": 1509.4781,
      "Waste": 141.4217
     },
     "gases_kt_co2e": {
      "CO2": 3692.4082,
      "CH4": 477.1759,
      "N2O": 179.3353
     },
     "fuels_kt_co2e": {
      "Electricity": 1251.6444,
      "Gas": 674.0054,
      "Transport fuel": 1509.4781,
      "Livestock, waste & land": 188.3652,
      "Other fuels": 360.2549,
      "Large industrial sites": 365.1713
     },
     "gwp20": {
      "total_kt_co2e": 5302.5943,
      "per_capita_t_co2e": 10.7786,
      "sectors_kt_co2e": {
       "Agriculture": 702.6136,
       "Commercial": 524.3204,
       "Domestic": 1264.7464,
       "Industry": 972.4765,
       "LULUCF": -231.5309,
       "Public Sector": 165.025,
       "Transport": 1525.0276,
       "Waste": 379.9157
      },
      "gases_kt_co2e": {
       "CO2": 3692.4082,
       "CH4": 1431.5276,
       "N2O": 178.6585
      },
      "fuels_kt_co2e": {
       "Electricity": 1309.4153,
       "Gas": 721.0354,
       "Transport fuel": 1525.0276,
       "Livestock, waste & land": 734.1989,
       "Other fuels": 377.5359,
       "Large industrial sites": 635.3813
      }
     }
    },
    "2013": {
     "total_kt_co2e": 4240.5026,
     "population_thousands": 495.298,
     "per_capita_t_co2e": 8.5615,
     "sectors_kt_co2e": {
      "Agriculture": 398.6638,
      "Commercial": 472.0687,
      "Domestic": 1162.9248,
      "Industry": 688.6826,
      "LULUCF": -255.2024,
      "Public Sector": 153.2312,
      "Transport": 1497.6611,
      "Waste": 122.4728
     },
     "gases_kt_co2e": {
      "CO2": 3610.4555,
      "CH4": 448.9909,
      "N2O": 181.0562
     },
     "fuels_kt_co2e": {
      "Electricity": 1146.2316,
      "Gas": 703.6505,
      "Transport fuel": 1497.6611,
      "Livestock, waste & land": 153.7749,
      "Other fuels": 368.6199,
      "Large industrial sites": 370.5646
     },
     "gwp20": {
      "total_kt_co2e": 5137.801,
      "per_capita_t_co2e": 10.3731,
      "sectors_kt_co2e": {
       "Agriculture": 693.9914,
       "Commercial": 491.534,
       "Domestic": 1227.4697,
       "Industry": 974.3377,
       "LULUCF": -245.2745,
       "Public Sector": 160.9184,
       "Transport": 1512.7649,
       "Waste": 322.0594
      },
      "gases_kt_co2e": {
       "CO2": 3610.4555,
       "CH4": 1346.9726,
       "N2O": 180.3729
      },
      "fuels_kt_co2e": {
       "Electricity": 1189.9956,
       "Gas": 748.3747,
       "Transport fuel": 1512.7649,
       "Livestock, waste & land": 656.2366,
       "Other fuels": 386.3656,
       "Large industrial sites": 644.0637
      }
     }
    },
    "2014": {
     "total_kt_co2e": 3718.2591,
     "population_thousands": 498.788,
     "per_capita_t_co2e": 7.4546,
     "sectors_kt_co2e": {
      "Agriculture": 375.678,
      "Commercial": 407.2606,
      "Domestic": 1000.748,
      "Industry": 383.5691,
      "LULUCF": -253.7195,
      "Public Sector": 131.2199,
      "Transport": 1541.5772,
      "Waste": 131.9258
     },
     "gases_kt_co2e": {
      "CO2": 3218.1969,
      "CH4": 324.3209,
      "N2O": 175.7415
     },
     "fuels_kt_co2e": {
      "Electricity": 975.5738,
      "Gas": 595.4132,
      "Transport fuel": 1541.5772,
      "Livestock, waste & land": 164.0542,
      "Other fuels": 341.2695,
      "Large industrial sites": 100.3714
     },
     "gwp20": {
      "total_kt_co2e": 4366.2378,
      "per_capita_t_co2e": 8.7537,
      "sectors_kt_co2e": {
       "Agriculture": 673.1182,
       "Commercial": 426.6601,
       "Domestic": 1061.7392,
       "Industry": 404.2971,
       "LULUCF": -243.4712,
       "Public Sector": 138.4825,
       "Transport": 1556.405,
       "Waste": 349.0069
      },
      "gases_kt_co2e": {
       "CO2": 3218.1969,
       "CH4": 972.9626,
       "N2O": 175.0783
      },
      "fuels_kt_co2e": {
       "Electricity": 1020.43,
       "Gas": 635.4267,
       "Transport fuel": 1556.405,
       "Livestock, waste & land": 686.7011,
       "Other fuels": 358.1698,
       "Large industrial sites": 109.1054
      }
     }
    },
    "2015": {
     "total_kt_co2e": 3574.3138,
     "population_thousands": 502.384,
     "per_capita_t_co2e": 7.1147,
     "sectors_kt_co2e": {
      "Agriculture": 390.9788,
      "Commercial": 348.3725,
      "Domestic": 958.6691,
      "Industry": 308.3462,
      "LULUCF": -264.1856,
      "Public Sector": 115.4742,
      "Transport": 1563.9971,
      "Waste": 152.6615
     },
     "gases_kt_co2e": {
      "CO2": 3064.0401,
      "CH4": 334.5897,
      "N2O": 175.684
     },
     "fuels_kt_co2e": {
      "Electricity": 818.7971,
      "Gas": 616.2744,
      "Transport fuel": 1563.9971,
      "Livestock, waste & land": 169.4347,
      "Other fuels": 354.8553,
      "Large industrial sites": 50.9552
     },
     "gwp20": {
      "total_kt_co2e": 4242.8301,
      "per_capita_t_co2e": 8.4454,
      "sectors_kt_co2e": {
       "Agriculture": 680.754,
       "Commercial": 365.854,
       "Domestic": 1018.4935,
       "Industry": 320.4717,
       "LULUCF": -254.2237,
       "Public Sector": 121.9894,
       "Transport": 1578.548,
       "Waste": 410.9432
      },
      "gases_kt_co2e": {
       "CO2": 3064.0401,
       "CH4": 1003.769,
       "N2O": 175.021
      },
      "fuels_kt_co2e": {
       "Electricity": 858.9415,
       "Gas": 656.0184,
       "Transport fuel": 1578.548,
       "Livestock, waste & land": 725.1851,
       "Other fuels": 372.3135,
       "Large industrial sites": 51.8236
      }
     }
    },
    "2016": {
     "total_kt_co2e": 3454.6695,
     "population_thousands": 505.531,
     "per_capita_t_co2e": 6.8337,
     "sectors_kt_co2e": {
      "Agriculture": 371.9789,
      "Commercial": 285.8216,
      "Domestic": 912.3905,
      "Industry": 289.0204,
      "LULUCF": -252.874,
      "Public Sector": 95.4956,
      "Transport": 1619.007,
      "Waste": 133.8295
     },
     "gases_kt_co2e": {
      "CO2": 2978.4926,
      "CH4": 305.6506,
      "N2O": 170.5264
     },
     "fuels_kt_co2e": {
      "Electricity": 653.5482,
      "Gas": 633.72,
      "Transport fuel": 1619.007,
      "Livestock, waste & land": 149.515,
      "Other fuels": 342.8302,
      "Large industrial sites": 56.0491
     },
     "gwp20": {
      "total_kt_co2e": 4065.3271,
      "per_capita_t_co2e": 8.0417,
      "sectors_kt_co2e": {
       "Agriculture": 650.7666,
       "Commercial": 300.3411,
       "Domestic": 966.9971,
       "Industry": 301.0358,
       "LULUCF": -242.3946,
       "Public Sector": 100.5736,
       "Transport": 1633.7386,
       "Waste": 354.2689
      },
      "gases_kt_co2e": {
       "CO2": 2978.4926,
       "CH4": 916.9517,
       "N2O": 169.8829
      },
      "fuels_kt_co2e": {
       "Electricity": 686.1564,
       "Gas": 669.7192,
       "Transport fuel": 1633.7386,
       "Livestock, waste & land": 657.1992,
       "Other fuels": 360.1908,
       "Large industrial sites": 58.323
      }
     }
    },
    "2017": {
     "total_kt_co2e": 3367.8968,
     "population_thousands": 507.69,
     "per_capita_t_co2e": 6.6338,
     "sectors_kt_co2e": {
      "Agriculture": 376.8648,
      "Commercial": 234.1258,
      "Domestic": 857.9718,
      "Industry": 302.3631,
      "LULUCF": -262.9004,
      "Public Sector": 90.8423,
      "Transport": 1635.0754,
      "Waste": 133.554
     },
     "gases_kt_co2e": {
      "CO2": 2889.9165,
      "CH4": 303.2897,
      "N2O": 174.6906
     },
     "fuels_kt_co2e": {
      "Electricity": 579.3042,
      "Gas": 606.0262,
      "Transport fuel": 1635.0754,
      "Livestock, waste & land": 143.2721,
      "Other fuels": 343.2129,
      "Large industrial sites": 61.006
     },
     "gwp20": {
      "total_kt_co2e": 3973.817,
      "per_capita_t_co2e": 7.8272,
      "sectors_kt_co2e": {
       "Agriculture": 656.8999,
       "Commercial": 246.7511,
       "Domestic": 909.3087,
       "Industry": 314.6859,
       "LULUCF": -252.9951,
       "Public Sector": 95.7507,
       "Transport": 1651.1449,
       "Waste": 352.2709
      },
      "gases_kt_co2e": {
       "CO2": 2889.9165,
       "CH4": 909.8692,
       "N2O": 174.0314
      },
      "fuels_kt_co2e": {
       "Electricity": 609.4814,
       "Gas": 638.2182,
       "Transport fuel": 1651.1449,
       "Livestock, waste & land": 649.6767,
       "Other fuels": 361.897,
       "Large industrial sites": 63.3989
      }
     }
    },
    "2018": {
     "total_kt_co2e": 3327.138,
     "population_thousands": 509.77,
     "per_capita_t_co2e": 6.5267,
     "sectors_kt_co2e": {
      "Agriculture": 346.7712,
      "Commercial": 287.7403,
      "Domestic": 844.9105,
      "Industry": 280.7102,
      "LULUCF": -261.5118,
      "Public Sector": 90.05,
      "Transport": 1610.9145,
      "Waste": 127.5531
     },
     "gases_kt_co2e": {
      "CO2": 2858.4726,
      "CH4": 297.8316,
      "N2O": 170.8336
     },
     "fuels_kt_co2e": {
      "Electricity": 532.4277,
      "Gas": 647.3603,
      "Transport fuel": 1610.9145,
      "Livestock, waste & land": 133.4695,
      "Other fuels": 340.5364,
      "Large industrial sites": 62.4295
     },
     "gwp20": {
      "total_kt_co2e": 3922.1564,
      "per_capita_t_co2e": 7.694,
      "sectors_kt_co2e": {
       "Agriculture": 624.211,
       "Commercial": 302.9919,
       "Domestic": 896.2256,
       "Industry": 292.16,
       "LULUCF": -251.384,
       "Public Sector": 94.6579,
       "Transport": 1628.2825,
       "Waste": 335.0115
      },
      "gases_kt_co2e": {
       "CO2": 2858.4726,
       "CH4": 893.4947,
       "N2O": 170.189
      },
      "fuels_kt_co2e": {
       "Electricity": 561.0513,
       "Gas": 681.1942,
       "Transport fuel": 1628.2825,
       "Livestock, waste & land": 626.4853,
       "Other fuels": 360.5686,
       "Large industrial sites": 64.5744
      }
     }
    },
    "2019": {
     "total_kt_co2e": 3140.1215,
     "population_thousands": 512.155,
     "per_capita_t_co2e": 6.1312,
     "sectors_kt_co2e": {
      "Agriculture": 354.5544,
      "Commercial": 239.8768,
      "Domestic": 805.3854,
      "Industry": 274.096,
      "LULUCF": -264.4723,
      "Public Sector": 77.6687,
      "Transport": 1554.3022,
      "Waste": 98.7103
     },
     "gases_kt_co2e": {
      "CO2": 2698.3343,
      "CH4": 264.4412,
      "N2O": 177.3461
     },
     "fuels_kt_co2e": {
      "Electricity": 473.4345,
      "Gas": 606.7412,
      "Transport fuel": 1554.3022,
      "Livestock, waste & land": 106.8127,
      "Other fuels": 327.8489,
      "Large industrial sites": 70.982
     },
     "gwp20": {
      "total_kt_co2e": 3668.3345,
      "per_capita_t_co2e": 7.1625,
      "sectors_kt_co2e": {
       "Agriculture": 627.8423,
       "Commercial": 253.9144,
       "Domestic": 856.3734,
       "Industry": 285.2394,
       "LULUCF": -254.513,
       "Public Sector": 81.856,
       "Transport": 1570.0943,
       "Waste": 247.5277
      },
      "gases_kt_co2e": {
       "CO2": 2698.3343,
       "CH4": 793.3235,
       "N2O": 176.6768
      },
      "fuels_kt_co2e": {
       "Electricity": 502.0443,
       "Gas": 638.4843,
       "Transport fuel": 1570.0943,
       "Livestock, waste & land": 536.8713,
       "Other fuels": 347.9132,
       "Large industrial sites": 72.9271
      }
     }
    },
    "2020": {
     "total_kt_co2e": 2786.8924,
     "population_thousands": 514.656,
     "per_capita_t_co2e": 5.4151,
     "sectors_kt_co2e": {
      "Agriculture": 340.5087,
      "Commercial": 202.6515,
      "Domestic": 800.9677,
      "Industry": 259.8099,
      "LULUCF": -268.6539,
      "Public Sector": 76.0558,
      "Transport": 1287.1786,
      "Waste": 88.3741
     },
     "gases_kt_co2e": {
      "CO2": 2376.3352,
      "CH4": 244.7897,
      "N2O": 165.7674
     },
     "fuels_kt_co2e": {
      "Electricity": 415.2657,
      "Gas": 605.018,
      "Transport fuel": 1287.1786,
      "Livestock, waste & land": 75.9222,
      "Other fuels": 339.35,
      "Large industrial sites": 64.1578
     },
     "gwp20": {
      "total_kt_co2e": 3275.8461,
      "per_capita_t_co2e": 6.3651,
      "sectors_kt_co2e": {
       "Agriculture": 603.45,
       "Commercial": 214.301,
       "Domestic": 851.3396,
       "Industry": 269.3744,
       "LULUCF": -259.1812,
       "Public Sector": 80.0066,
       "Transport": 1299.9661,
       "Waste": 216.5896
      },
      "gases_kt_co2e": {
       "CO2": 2376.3352,
       "CH4": 734.3692,
       "N2O": 165.1419
      },
      "fuels_kt_co2e": {
       "Electricity": 440.9427,
       "Gas": 634.9595,
       "Transport fuel": 1299.9661,
       "Livestock, waste & land": 474.5776,
       "Other fuels": 360.3106,
       "Large industrial sites": 65.0897
      }
     }
    },
    "2021": {
     "total_kt_co2e": 2922.4494,
     "population_thousands": 521.118,
     "per_capita_t_co2e": 5.608,
     "sectors_kt_co2e": {
      "Agriculture": 343.0884,
      "Commercial": 231.2386,
      "Domestic": 808.3344,
      "Industry": 271.6993,
      "LULUCF": -258.2788,
      "Public Sector": 83.1546,
      "Transport": 1355.5663,
      "Waste": 87.6466
     },
     "gases_kt_co2e": {
      "CO2": 2512.5208,
      "CH4": 239.2526,
      "N2O": 170.676
     },
     "fuels_kt_co2e": {
      "Electricity": 451.3913,
      "Gas": 627.9755,
      "Transport fuel": 1355.5663,
      "Livestock, waste & land": 88.5521,
      "Other fuels": 336.7901,
      "Large industrial sites": 62.174
     },
     "gwp20": {
      "total_kt_co2e": 3400.3105,
      "per_capita_t_co2e": 6.525,
      "sectors_kt_co2e": {
       "Agriculture": 601.1402,
       "Commercial": 243.6578,
       "Domestic": 856.1414,
       "Industry": 280.9293,
       "LULUCF": -248.28,
       "Public Sector": 87.1624,
       "Transport": 1366.422,
       "Waste": 213.1374
      },
      "gases_kt_co2e": {
       "CO2": 2512.5208,
       "CH4": 717.7579,
       "N2O": 170.0319
      },
      "fuels_kt_co2e": {
       "Electricity": 477.2505,
       "Gas": 655.7577,
       "Transport fuel": 1366.422,
       "Livestock, waste & land": 480.2532,
       "Other fuels": 357.3176,
       "Large industrial sites": 63.3096
      }
     }
    },
    "2022": {
     "total_kt_co2e": 2734.267,
     "population_thousands": 526.032,
     "per_capita_t_co2e": 5.1979,
     "sectors_kt_co2e": {
      "Agriculture": 315.8996,
      "Commercial": 237.1166,
      "Domestic": 692.843,
      "Industry": 223.5647,
      "LULUCF": -250.1612,
      "Public Sector": 75.4978,
      "Transport": 1356.8781,
      "Waste": 82.6284
     },
     "gases_kt_co2e": {
      "CO2": 2346.4256,
      "CH4": 226.8169,
      "N2O": 161.0244
     },
     "fuels_kt_co2e": {
      "Electricity": 428.2007,
      "Gas": 531.7688,
      "Transport fuel": 1356.8781,
      "Livestock, waste & land": 80.6076,
      "Other fuels": 277.4434,
      "Large industrial sites": 59.3683
     },
     "gwp20": {
      "total_kt_co2e": 3187.2932,
      "per_capita_t_co2e": 6.0591,
      "sectors_kt_co2e": {
       "Agriculture": 567.4605,
       "Commercial": 250.0242,
       "Domestic": 736.0102,
       "Industry": 231.1017,
       "LULUCF": -239.8523,
       "Public Sector": 79.2847,
       "Transport": 1366.3278,
       "Waste": 196.9364
      },
      "gases_kt_co2e": {
       "CO2": 2346.4256,
       "CH4": 680.4508,
       "N2O": 160.4167
      },
      "fuels_kt_co2e": {
       "Electricity": 452.5638,
       "Gas": 556.2438,
       "Transport fuel": 1366.3278,
       "Livestock, waste & land": 455.2757,
       "Other fuels": 296.4657,
       "Large industrial sites": 60.4164
      }
     }
    },
    "2023": {
     "total_kt_co2e": 2633.1593,
     "population_thousands": 530.914,
     "per_capita_t_co2e": 4.9597,
     "sectors_kt_co2e": {
      "Agriculture": 317.7014,
      "Commercial": 203.1372,
      "Domestic": 647.4276,
      "Industry": 219.3689,
      "LULUCF": -261.4177,
      "Public Sector": 67.1093,
      "Transport": 1338.7633,
      "Waste": 101.0693
     },
     "gases_kt_co2e": {
      "CO2": 2242.8418,
      "CH4": 232.7147,
      "N2O": 157.6028
     },
     "fuels_kt_co2e": {
      "Electricity": 364.7503,
      "Gas": 491.2645,
      "Transport fuel": 1338.7633,
      "Livestock, waste & land": 75.9811,
      "Other fuels": 305.9355,
      "Large industrial sites": 56.4646
     },
     "gwp20": {
      "total_kt_co2e": 3097.9941,
      "per_capita_t_co2e": 5.8352,
      "sectors_kt_co2e": {
       "Agriculture": 552.1121,
       "Commercial": 214.4611,
       "Domestic": 687.2757,
       "Industry": 226.6391,
       "LULUCF": -251.8806,
       "Public Sector": 70.4962,
       "Transport": 1348.0155,
       "Waste": 250.875
      },
      "gases_kt_co2e": {
       "CO2": 2242.8418,
       "CH4": 698.1442,
       "N2O": 157.008
      },
      "fuels_kt_co2e": {
       "Electricity": 386.4557,
       "Gas": 513.5231,
       "Transport fuel": 1348.0155,
       "Livestock, waste & land": 468.2205,
       "Other fuels": 324.3247,
       "Large industrial sites": 57.4545
      }
     }
    },
    "2024": {
     "total_kt_co2e": 2596.6679,
     "population_thousands": 535.243,
     "per_capita_t_co2e": 4.8514,
     "sectors_kt_co2e": {
      "Agriculture": 318.4363,
      "Commercial": 185.8058,
      "Domestic": 659.4785,
      "Industry": 186.3134,
      "LULUCF": -257.8613,
      "Public Sector": 66.614,
      "Transport": 1347.4381,
      "Waste": 90.4431
     },
     "gases_kt_co2e": {
      "CO2": 2222.5874,
      "CH4": 219.8144,
      "N2O": 154.2662
     },
     "fuels_kt_co2e": {
      "Electricity": 303.9333,
      "Gas": 527.1373,
      "Transport fuel": 1347.4381,
      "Livestock, waste & land": 61.5068,
      "Other fuels": 303.7366,
      "Large industrial sites": 52.9158
     },
     "gwp20": {
      "total_kt_co2e": 3035.7145,
      "per_capita_t_co2e": 5.6717,
      "sectors_kt_co2e": {
       "Agriculture": 548.6726,
       "Commercial": 196.8098,
       "Domestic": 699.994,
       "Industry": 193.8362,
       "LULUCF": -248.3351,
       "Public Sector": 69.9651,
       "Transport": 1356.6198,
       "Waste": 218.1521
      },
      "gases_kt_co2e": {
       "CO2": 2222.5874,
       "CH4": 659.4431,
       "N2O": 153.684
      },
      "fuels_kt_co2e": {
       "Electricity": 324.0874,
       "Gas": 550.6193,
       "Transport fuel": 1356.6198,
       "Livestock, waste & land": 427.3684,
       "Other fuels": 323.1446,
       "Large industrial sites": 53.8751
      }
     }
    }
   }
  },
  "south-east-hampshire": {
   "name": "South East Hampshire",
   "las": [
    "Fareham",
    "Gosport",
    "Havant",
    "Portsmouth",
    "East Hampshire",
    "Winchester"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 3682.7427,
     "population_thousands": 523.023,
     "per_capita_t_co2e": 7.0413,
     "sectors_kt_co2e": {
      "Agriculture": 43.9021,
      "Commercial": 604.3312,
      "Domestic": 1235.4117,
      "Industry": 358.0293,
      "LULUCF": -4.3126,
      "Public Sector": 265.3174,
      "Transport": 958.2322,
      "Waste": 221.8314
     },
     "gases_kt_co2e": {
      "CO2": 3328.3675,
      "CH4": 294.5328,
      "N2O": 59.8425
     },
     "fuels_kt_co2e": {
      "Electricity": 1381.3102,
      "Gas": 872.396,
      "Transport fuel": 958.2322,
      "Livestock, waste & land": 248.4858,
      "Other fuels": 218.1383,
      "Large industrial sites": 4.1803
     },
     "gwp20": {
      "total_kt_co2e": 4271.5825,
      "per_capita_t_co2e": 8.1671,
      "sectors_kt_co2e": {
       "Agriculture": 80.1107,
       "Commercial": 640.5408,
       "Domestic": 1317.8101,
       "Industry": 374.5981,
       "LULUCF": -4.0265,
       "Public Sector": 280.7828,
       "Transport": 972.1453,
       "Waste": 609.6212
      },
      "gases_kt_co2e": {
       "CO2": 3328.3675,
       "CH4": 883.5984,
       "N2O": 59.6166
      },
      "fuels_kt_co2e": {
       "Electricity": 1465.7063,
       "Gas": 926.2336,
       "Transport fuel": 972.1453,
       "Livestock, waste & land": 672.3354,
       "Other fuels": 230.6316,
       "Large industrial sites": 4.5302
      }
     }
    },
    "2006": {
     "total_kt_co2e": 3644.2613,
     "population_thousands": 524.336,
     "per_capita_t_co2e": 6.9502,
     "sectors_kt_co2e": {
      "Agriculture": 45.8792,
      "Commercial": 611.5843,
      "Domestic": 1220.0905,
      "Industry": 353.4939,
      "LULUCF": -5.1647,
      "Public Sector": 258.9856,
      "Transport": 940.2368,
      "Waste": 219.1557
     },
     "gases_kt_co2e": {
      "CO2": 3296.7359,
      "CH4": 287.9203,
      "N2O": 59.605
     },
     "fuels_kt_co2e": {
      "Electricity": 1416.4599,
      "Gas": 832.1311,
      "Transport fuel": 940.2368,
      "Livestock, waste & land": 247.0578,
      "Other fuels": 204.8614,
      "Large industrial sites": 3.5142
     },
     "gwp20": {
      "total_kt_co2e": 4219.8768,
      "per_capita_t_co2e": 8.048,
      "sectors_kt_co2e": {
       "Agriculture": 85.9261,
       "Commercial": 644.7698,
       "Domestic": 1297.4699,
       "Industry": 368.8268,
       "LULUCF": -4.8889,
       "Public Sector": 273.0037,
       "Transport": 952.9871,
       "Waste": 601.7823
      },
      "gases_kt_co2e": {
       "CO2": 3296.7359,
       "CH4": 863.7608,
       "N2O": 59.3801
      },
      "fuels_kt_co2e": {
       "Electricity": 1493.1305,
       "Gas": 883.4879,
       "Transport fuel": 952.9871,
       "Livestock, waste & land": 669.6043,
       "Other fuels": 216.7794,
       "Large industrial sites": 3.8877
      }
     }
    },
    "2007": {
     "total_kt_co2e": 3491.9566,
     "population_thousands": 526.025,
     "per_capita_t_co2e": 6.6384,
     "sectors_kt_co2e": {
      "Agriculture": 45.3103,
      "Commercial": 583.3926,
      "Domestic": 1162.0409,
      "Industry": 347.121,
      "LULUCF": -6.2213,
      "Public Sector": 243.4931,
      "Transport": 932.0691,
      "Waste": 184.7509
     },
     "gases_kt_co2e": {
      "CO2": 3186.4131,
      "CH4": 247.876,
      "N2O": 57.6674
     },
     "fuels_kt_co2e": {
      "Electricity": 1361.5504,
      "Gas": 779.0608,
      "Transport fuel": 932.0691,
      "Livestock, waste & land": 211.401,
      "Other fuels": 203.8385,
      "Large industrial sites": 4.0368
     },
     "gwp20": {
      "total_kt_co2e": 3987.491,
      "per_capita_t_co2e": 7.5804,
      "sectors_kt_co2e": {
       "Agriculture": 85.9363,
       "Commercial": 613.7501,
       "Domestic": 1233.6274,
       "Industry": 361.1584,
       "LULUCF": -5.9383,
       "Public Sector": 256.2559,
       "Transport": 944.4644,
       "Waste": 498.2368
      },
      "gases_kt_co2e": {
       "CO2": 3186.4131,
       "CH4": 743.6281,
       "N2O": 57.4498
      },
      "fuels_kt_co2e": {
       "Electricity": 1431.9612,
       "Gas": 826.1942,
       "Transport fuel": 944.4644,
       "Livestock, waste & land": 565.4128,
       "Other fuels": 215.0213,
       "Large industrial sites": 4.437
      }
     }
    },
    "2008": {
     "total_kt_co2e": 3418.2864,
     "population_thousands": 530.011,
     "per_capita_t_co2e": 6.4495,
     "sectors_kt_co2e": {
      "Agriculture": 44.0338,
      "Commercial": 594.0867,
      "Domestic": 1177.8695,
      "Industry": 326.5935,
      "LULUCF": -7.2667,
      "Public Sector": 248.1503,
      "Transport": 886.1906,
      "Waste": 148.6287
     },
     "gases_kt_co2e": {
      "CO2": 3153.6988,
      "CH4": 209.2041,
      "N2O": 55.3835
     },
     "fuels_kt_co2e": {
      "Electricity": 1375.2317,
      "Gas": 799.1847,
      "Transport fuel": 886.1906,
      "Livestock, waste & land": 171.6727,
      "Other fuels": 180.9986,
      "Large industrial sites": 5.0081
     },
     "gwp20": {
      "total_kt_co2e": 3836.4857,
      "per_capita_t_co2e": 7.2385,
      "sectors_kt_co2e": {
       "Agriculture": 79.8944,
       "Commercial": 624.9494,
       "Domestic": 1247.9973,
       "Industry": 341.4216,
       "LULUCF": -7.0014,
       "Public Sector": 261.0748,
       "Transport": 896.8926,
       "Waste": 391.257
      },
      "gases_kt_co2e": {
       "CO2": 3153.6988,
       "CH4": 627.6124,
       "N2O": 55.1745
      },
      "fuels_kt_co2e": {
       "Electricity": 1447.0767,
       "Gas": 844.277,
       "Transport fuel": 896.8926,
       "Livestock, waste & land": 450.0385,
       "Other fuels": 192.1275,
       "Large industrial sites": 6.0735
      }
     }
    },
    "2009": {
     "total_kt_co2e": 3161.6921,
     "population_thousands": 534.395,
     "per_capita_t_co2e": 5.9164,
     "sectors_kt_co2e": {
      "Agriculture": 41.5351,
      "Commercial": 514.579,
      "Domestic": 1065.9104,
      "Industry": 286.3532,
      "LULUCF": -7.9896,
      "Public Sector": 216.7962,
      "Transport": 868.7673,
      "Waste": 175.7405
     },
     "gases_kt_co2e": {
      "CO2": 2874.9554,
      "CH4": 232.203,
      "N2O": 54.5337
     },
     "fuels_kt_co2e": {
      "Electricity": 1203.8882,
      "Gas": 722.2799,
      "Transport fuel": 868.7673,
      "Livestock, waste & land": 196.5899,
      "Other fuels": 165.7998,
      "Large industrial sites": 4.367
     },
     "gwp20": {
      "total_kt_co2e": 3625.8921,
      "per_capita_t_co2e": 6.785,
      "sectors_kt_co2e": {
       "Agriculture": 75.8309,
       "Commercial": 543.915,
       "Domestic": 1133.8046,
       "Industry": 300.543,
       "LULUCF": -7.7425,
       "Public Sector": 229.1584,
       "Transport": 879.7855,
       "Waste": 470.5972
      },
      "gases_kt_co2e": {
       "CO2": 2874.9554,
       "CH4": 696.6089,
       "N2O": 54.3279
      },
      "fuels_kt_co2e": {
       "Electricity": 1273.9473,
       "Gas": 764.0318,
       "Transport fuel": 879.7855,
       "Livestock, waste & land": 525.6108,
       "Other fuels": 177.2162,
       "Large industrial sites": 5.3006
      }
     }
    },
    "2010": {
     "total_kt_co2e": 3278.9517,
     "population_thousands": 539.945,
     "per_capita_t_co2e": 6.0728,
     "sectors_kt_co2e": {
      "Agriculture": 43.4669,
      "Commercial": 534.0426,
      "Domestic": 1138.9716,
      "Industry": 318.242,
      "LULUCF": -8.2535,
      "Public Sector": 227.2732,
      "Transport": 854.9341,
      "Waste": 170.2748
     },
     "gases_kt_co2e": {
      "CO2": 2995.7902,
      "CH4": 227.071,
      "N2O": 56.0904
     },
     "fuels_kt_co2e": {
      "Electricity": 1239.0152,
      "Gas": 796.6432,
      "Transport fuel": 854.9341,
      "Livestock, waste & land": 192.7422,
      "Other fuels": 192.6398,
      "Large industrial sites": 2.9771
     },
     "gwp20": {
      "total_kt_co2e": 3732.8819,
      "per_capita_t_co2e": 6.9134,
      "sectors_kt_co2e": {
       "Agriculture": 81.2058,
       "Commercial": 562.5262,
       "Domestic": 1209.1092,
       "Industry": 332.2976,
       "LULUCF": -7.9916,
       "Public Sector": 239.5861,
       "Transport": 864.6839,
       "Waste": 451.4647
      },
      "gases_kt_co2e": {
       "CO2": 2995.7902,
       "CH4": 681.2131,
       "N2O": 55.8787
      },
      "fuels_kt_co2e": {
       "Electricity": 1305.4751,
       "Gas": 842.3328,
       "Transport fuel": 864.6839,
       "Livestock, waste & land": 511.5474,
       "Other fuels": 205.2579,
       "Large industrial sites": 3.5849
      }
     }
    },
    "2011": {
     "total_kt_co2e": 3035.4629,
     "population_thousands": 544.41,
     "per_capita_t_co2e": 5.5757,
     "sectors_kt_co2e": {
      "Agriculture": 41.002,
      "Commercial": 483.1346,
      "Domestic": 997.9613,
      "Industry": 294.8443,
      "LULUCF": -9.3463,
      "Public Sector": 208.215,
      "Transport": 838.0297,
      "Waste": 181.6223
     },
     "gases_kt_co2e": {
      "CO2": 2745.5999,
      "CH4": 233.4443,
      "N2O": 56.4187
     },
     "fuels_kt_co2e": {
      "Electricity": 1156.0228,
      "Gas": 653.3953,
      "Transport fuel": 838.0297,
      "Livestock, waste & land": 202.1236,
      "Other fuels": 182.6505,
      "Large industrial sites": 3.2411
     },
     "gwp20": {
      "total_kt_co2e": 3502.1385,
      "per_capita_t_co2e": 6.4329,
      "sectors_kt_co2e": {
       "Agriculture": 76.985,
       "Commercial": 509.7438,
       "Domestic": 1063.0059,
       "Industry": 308.0942,
       "LULUCF": -9.081,
       "Public Sector": 219.9295,
       "Transport": 848.6453,
       "Waste": 484.8158
      },
      "gases_kt_co2e": {
       "CO2": 2745.5999,
       "CH4": 700.3328,
       "N2O": 56.2058
      },
      "fuels_kt_co2e": {
       "Electricity": 1218.9067,
       "Gas": 694.7663,
       "Transport fuel": 848.6453,
       "Livestock, waste & land": 541.2077,
       "Other fuels": 194.7764,
       "Large industrial sites": 3.8362
      }
     }
    },
    "2012": {
     "total_kt_co2e": 3155.2808,
     "population_thousands": 546.501,
     "per_capita_t_co2e": 5.7736,
     "sectors_kt_co2e": {
      "Agriculture": 41.7578,
      "Commercial": 512.2418,
      "Domestic": 1077.3472,
      "Industry": 297.5259,
      "LULUCF": -9.1861,
      "Public Sector": 217.7085,
      "Transport": 846.2427,
      "Waste": 171.643
     },
     "gases_kt_co2e": {
      "CO2": 2873.3629,
      "CH4": 223.3302,
      "N2O": 58.5876
     },
     "fuels_kt_co2e": {
      "Electricity": 1230.9587,
      "Gas": 709.3837,
      "Transport fuel": 846.2427,
      "Livestock, waste & land": 191.4948,
      "Other fuels": 173.5233,
      "Large industrial sites": 3.6776
     },
     "gwp20": {
      "total_kt_co2e": 3601.7199,
      "per_capita_t_co2e": 6.5905,
      "sectors_kt_co2e": {
       "Agriculture": 76.6183,
       "Commercial": 537.3865,
       "Domestic": 1146.4262,
       "Industry": 309.9677,
       "LULUCF": -8.9291,
       "Public Sector": 229.1984,
       "Transport": 855.5702,
       "Waste": 455.4817
      },
      "gases_kt_co2e": {
       "CO2": 2873.3629,
       "CH4": 669.9906,
       "N2O": 58.3665
      },
      "fuels_kt_co2e": {
       "Electricity": 1287.7748,
       "Gas": 758.8821,
       "Transport fuel": 855.5702,
       "Livestock, waste & land": 510.0864,
       "Other fuels": 185.0626,
       "Large industrial sites": 4.3439
      }
     }
    },
    "2013": {
     "total_kt_co2e": 3049.4636,
     "population_thousands": 547.313,
     "per_capita_t_co2e": 5.5717,
     "sectors_kt_co2e": {
      "Agriculture": 40.2652,
      "Commercial": 483.0295,
      "Domestic": 1039.3378,
      "Industry": 300.8253,
      "LULUCF": -10.3291,
      "Public Sector": 209.4569,
      "Transport": 827.3154,
      "Waste": 159.5626
     },
     "gases_kt_co2e": {
      "CO2": 2789.3703,
      "CH4": 201.6309,
      "N2O": 58.4624
     },
     "fuels_kt_co2e": {
      "Electricity": 1126.6806,
      "Gas": 726.871,
      "Transport fuel": 827.3154,
      "Livestock, waste & land": 177.1443,
      "Other fuels": 185.4546,
      "Large industrial sites": 5.9976
     },
     "gwp20": {
      "total_kt_co2e": 3452.5047,
      "per_capita_t_co2e": 6.3081,
      "sectors_kt_co2e": {
       "Agriculture": 73.7614,
       "Commercial": 503.3137,
       "Domestic": 1100.1126,
       "Industry": 311.4453,
       "LULUCF": -10.0664,
       "Public Sector": 219.3203,
       "Transport": 836.2413,
       "Waste": 418.3765
      },
      "gases_kt_co2e": {
       "CO2": 2789.3703,
       "CH4": 604.8926,
       "N2O": 58.2418
      },
      "fuels_kt_co2e": {
       "Electricity": 1169.6979,
       "Gas": 773.071,
       "Transport fuel": 836.2413,
       "Livestock, waste & land": 469.3842,
       "Other fuels": 197.6659,
       "Large industrial sites": 6.4444
      }
     }
    },
    "2014": {
     "total_kt_co2e": 2739.5952,
     "population_thousands": 549.465,
     "per_capita_t_co2e": 4.9859,
     "sectors_kt_co2e": {
      "Agriculture": 37.9988,
      "Commercial": 408.8706,
      "Domestic": 887.9734,
      "Industry": 269.3973,
      "LULUCF": -10.4172,
      "Public Sector": 177.4604,
      "Transport": 830.5813,
      "Waste": 137.7306
     },
     "gases_kt_co2e": {
      "CO2": 2504.1492,
      "CH4": 176.5067,
      "N2O": 58.9393
     },
     "fuels_kt_co2e": {
      "Electricity": 952.2498,
      "Gas": 609.5341,
      "Transport fuel": 830.5813,
      "Livestock, waste & land": 155.3288,
      "Other fuels": 188.214,
      "Large industrial sites": 3.6872
     },
     "gwp20": {
      "total_kt_co2e": 3092.3863,
      "per_capita_t_co2e": 5.628,
      "sectors_kt_co2e": {
       "Agriculture": 71.161,
       "Commercial": 428.7115,
       "Domestic": 944.995,
       "Industry": 280.1132,
       "LULUCF": -10.1653,
       "Public Sector": 186.82,
       "Transport": 839.1594,
       "Waste": 351.5915
      },
      "gases_kt_co2e": {
       "CO2": 2504.1492,
       "CH4": 529.5201,
       "N2O": 58.7169
      },
      "fuels_kt_co2e": {
       "Electricity": 996.0334,
       "Gas": 650.4966,
       "Transport fuel": 839.1594,
       "Livestock, waste & land": 402.3066,
       "Other fuels": 200.2356,
       "Large industrial sites": 4.1545
      }
     }
    },
    "2015": {
     "total_kt_co2e": 2617.0584,
     "population_thousands": 552.571,
     "per_capita_t_co2e": 4.7361,
     "sectors_kt_co2e": {
      "Agriculture": 38.8725,
      "Commercial": 356.7963,
      "Domestic": 849.5962,
      "Industry": 249.39,
      "LULUCF": -11.4901,
      "Public Sector": 155.514,
      "Transport": 833.3552,
      "Waste": 145.0243
     },
     "gases_kt_co2e": {
      "CO2": 2377.6299,
      "CH4": 179.8808,
      "N2O": 59.5477
     },
     "fuels_kt_co2e": {
      "Electricity": 804.6177,
      "Gas": 633.7317,
      "Transport fuel": 833.3552,
      "Livestock, waste & land": 160.6318,
      "Other fuels": 181.4222,
      "Large industrial sites": 3.3
     },
     "gwp20": {
      "total_kt_co2e": 2976.5954,
      "per_capita_t_co2e": 5.3868,
      "sectors_kt_co2e": {
       "Agriculture": 70.2093,
       "Commercial": 375.001,
       "Domestic": 905.372,
       "Industry": 259.2368,
       "LULUCF": -11.2526,
       "Public Sector": 163.9895,
       "Transport": 841.6817,
       "Waste": 372.3577
      },
      "gases_kt_co2e": {
       "CO2": 2377.6299,
       "CH4": 539.6424,
       "N2O": 59.323
      },
      "fuels_kt_co2e": {
       "Electricity": 844.0668,
       "Gas": 674.6014,
       "Transport fuel": 841.6817,
       "Livestock, waste & land": 419.2274,
       "Other fuels": 193.5481,
       "Large industrial sites": 3.47
      }
     }
    },
    "2016": {
     "total_kt_co2e": 2473.9693,
     "population_thousands": 556.809,
     "per_capita_t_co2e": 4.4431,
     "sectors_kt_co2e": {
      "Agriculture": 36.0441,
      "Commercial": 298.7939,
      "Domestic": 799.9289,
      "Industry": 225.8924,
      "LULUCF": -10.8111,
      "Public Sector": 132.7265,
      "Transport": 850.9794,
      "Waste": 140.4152
     },
     "gases_kt_co2e": {
      "CO2": 2247.9946,
      "CH4": 168.2015,
      "N2O": 57.7732
     },
     "fuels_kt_co2e": {
      "Electricity": 641.6234,
      "Gas": 651.1296,
      "Transport fuel": 850.9794,
      "Livestock, waste & land": 154.8336,
      "Other fuels": 170.551,
      "Large industrial sites": 4.8523
     },
     "gwp20": {
      "total_kt_co2e": 2810.1543,
      "per_capita_t_co2e": 5.0469,
      "sectors_kt_co2e": {
       "Agriculture": 65.7963,
       "Commercial": 314.1294,
       "Domestic": 849.8547,
       "Industry": 234.244,
       "LULUCF": -10.5355,
       "Public Sector": 139.6846,
       "Transport": 859.2962,
       "Waste": 357.6846
      },
      "gases_kt_co2e": {
       "CO2": 2247.9946,
       "CH4": 504.6046,
       "N2O": 57.5552
      },
      "fuels_kt_co2e": {
       "Electricity": 673.6366,
       "Gas": 688.1178,
       "Transport fuel": 859.2962,
       "Livestock, waste & land": 401.8573,
       "Other fuels": 182.1405,
       "Large industrial sites": 5.1059
      }
     }
    },
    "2017": {
     "total_kt_co2e": 2368.1468,
     "population_thousands": 558.652,
     "per_capita_t_co2e": 4.239,
     "sectors_kt_co2e": {
      "Agriculture": 36.9391,
      "Commercial": 247.688,
      "Domestic": 755.146,
      "Industry": 207.8791,
      "LULUCF": -11.4188,
      "Public Sector": 128.3642,
      "Transport": 851.9135,
      "Waste": 151.6357
     },
     "gases_kt_co2e": {
      "CO2": 2132.9923,
      "CH4": 175.8453,
      "N2O": 59.3092
     },
     "fuels_kt_co2e": {
      "Electricity": 553.4902,
      "Gas": 639.5589,
      "Transport fuel": 851.9135,
      "Livestock, waste & land": 166.4031,
      "Other fuels": 147.5368,
      "Large industrial sites": 9.2444
     },
     "gwp20": {
      "total_kt_co2e": 2719.6137,
      "per_capita_t_co2e": 4.8682,
      "sectors_kt_co2e": {
       "Agriculture": 66.7213,
       "Commercial": 261.0294,
       "Domestic": 801.4791,
       "Industry": 216.2184,
       "LULUCF": -11.1822,
       "Public Sector": 135.2995,
       "Transport": 860.8354,
       "Waste": 389.2128
      },
      "gases_kt_co2e": {
       "CO2": 2132.9923,
       "CH4": 527.536,
       "N2O": 59.0854
      },
      "fuels_kt_co2e": {
       "Electricity": 582.3229,
       "Gas": 673.532,
       "Transport fuel": 860.8354,
       "Livestock, waste & land": 433.6974,
       "Other fuels": 159.6292,
       "Large industrial sites": 9.5969
      }
     }
    },
    "2018": {
     "total_kt_co2e": 2308.8646,
     "population_thousands": 558.721,
     "per_capita_t_co2e": 4.1324,
     "sectors_kt_co2e": {
      "Agriculture": 32.9635,
      "Commercial": 272.7602,
      "Domestic": 732.7233,
      "Industry": 206.5611,
      "LULUCF": -11.301,
      "Public Sector": 117.971,
      "Transport": 814.0158,
      "Waste": 143.1707
     },
     "gases_kt_co2e": {
      "CO2": 2083.1647,
      "CH4": 167.3657,
      "N2O": 58.3342
     },
     "fuels_kt_co2e": {
      "Electricity": 510.5032,
      "Gas": 662.8695,
      "Transport fuel": 814.0158,
      "Livestock, waste & land": 156.6773,
      "Other fuels": 156.6308,
      "Large industrial sites": 8.168
     },
     "gwp20": {
      "total_kt_co2e": 2643.3759,
      "per_capita_t_co2e": 4.7311,
      "sectors_kt_co2e": {
       "Agriculture": 61.7115,
       "Commercial": 287.3631,
       "Domestic": 778.446,
       "Industry": 215.4923,
       "LULUCF": -11.0481,
       "Public Sector": 124.0228,
       "Transport": 823.3035,
       "Waste": 364.0848
      },
      "gases_kt_co2e": {
       "CO2": 2083.1647,
       "CH4": 502.097,
       "N2O": 58.1141
      },
      "fuels_kt_co2e": {
       "Electricity": 537.9481,
       "Gas": 697.5139,
       "Transport fuel": 823.3035,
       "Livestock, waste & land": 406.3489,
       "Other fuels": 169.8235,
       "Large industrial sites": 8.4379
      }
     }
    },
    "2019": {
     "total_kt_co2e": 2136.2559,
     "population_thousands": 557.287,
     "per_capita_t_co2e": 3.8333,
     "sectors_kt_co2e": {
      "Agriculture": 30.7236,
      "Commercial": 240.2852,
      "Domestic": 696.6631,
      "Industry": 191.8961,
      "LULUCF": -11.2704,
      "Public Sector": 95.0062,
      "Transport": 789.2496,
      "Waste": 103.7025
     },
     "gases_kt_co2e": {
      "CO2": 1953.4228,
      "CH4": 123.8953,
      "N2O": 58.9377
     },
     "fuels_kt_co2e": {
      "Electricity": 449.0695,
      "Gas": 628.8151,
      "Transport fuel": 789.2496,
      "Livestock, waste & land": 115.4316,
      "Other fuels": 145.5238,
      "Large industrial sites": 8.1662
     },
     "gwp20": {
      "total_kt_co2e": 2383.8241,
      "per_capita_t_co2e": 4.2776,
      "sectors_kt_co2e": {
       "Agriculture": 54.9201,
       "Commercial": 254.3539,
       "Domestic": 742.3051,
       "Industry": 200.7238,
       "LULUCF": -11.027,
       "Public Sector": 100.2286,
       "Transport": 797.7384,
       "Waste": 244.5812
      },
      "gases_kt_co2e": {
       "CO2": 1953.4228,
       "CH4": 371.6859,
       "N2O": 58.7153
      },
      "fuels_kt_co2e": {
       "Electricity": 476.2068,
       "Gas": 661.7132,
       "Transport fuel": 797.7384,
       "Livestock, waste & land": 280.5485,
       "Other fuels": 159.2353,
       "Large industrial sites": 8.3818
      }
     }
    },
    "2020": {
     "total_kt_co2e": 1946.4532,
     "population_thousands": 555.714,
     "per_capita_t_co2e": 3.5026,
     "sectors_kt_co2e": {
      "Agriculture": 28.89,
      "Commercial": 216.3467,
      "Domestic": 688.1483,
      "Industry": 188.5915,
      "LULUCF": -11.3331,
      "Public Sector": 80.5113,
      "Transport": 649.164,
      "Waste": 106.1345
     },
     "gases_kt_co2e": {
      "CO2": 1763.7617,
      "CH4": 122.3785,
      "N2O": 60.3129
     },
     "fuels_kt_co2e": {
      "Electricity": 375.2888,
      "Gas": 652.0574,
      "Transport fuel": 649.164,
      "Livestock, waste & land": 115.937,
      "Other fuels": 145.0847,
      "Large industrial sites": 8.9213
     },
     "gwp20": {
      "total_kt_co2e": 2190.9825,
      "per_capita_t_co2e": 3.9426,
      "sectors_kt_co2e": {
       "Agriculture": 51.7093,
       "Commercial": 228.63,
       "Domestic": 732.4811,
       "Industry": 197.2231,
       "LULUCF": -11.1236,
       "Public Sector": 84.8232,
       "Transport": 655.9622,
       "Waste": 251.2772
      },
      "gases_kt_co2e": {
       "CO2": 1763.7617,
       "CH4": 367.1355,
       "N2O": 60.0853
      },
      "fuels_kt_co2e": {
       "Electricity": 398.4939,
       "Gas": 684.3268,
       "Transport fuel": 655.9622,
       "Livestock, waste & land": 283.9147,
       "Other fuels": 159.1303,
       "Large industrial sites": 9.1546
      }
     }
    },
    "2021": {
     "total_kt_co2e": 2045.5843,
     "population_thousands": 554.391,
     "per_capita_t_co2e": 3.6898,
     "sectors_kt_co2e": {
      "Agriculture": 31.1726,
      "Commercial": 245.8754,
      "Domestic": 692.7279,
      "Industry": 192.0656,
      "LULUCF": -10.6309,
      "Public Sector": 89.9898,
      "Transport": 685.4733,
      "Waste": 118.9106
     },
     "gases_kt_co2e": {
      "CO2": 1850.0805,
      "CH4": 133.5322,
      "N2O": 61.9716
     },
     "fuels_kt_co2e": {
      "Electricity": 404.3744,
      "Gas": 669.9169,
      "Transport fuel": 685.4733,
      "Livestock, waste & land": 131.526,
      "Other fuels": 145.2422,
      "Large industrial sites": 9.0516
     },
     "gwp20": {
      "total_kt_co2e": 2312.4148,
      "per_capita_t_co2e": 4.1711,
      "sectors_kt_co2e": {
       "Agriculture": 55.0727,
       "Commercial": 258.8566,
       "Domestic": 734.2824,
       "Industry": 199.7835,
       "LULUCF": -10.3831,
       "Public Sector": 94.4757,
       "Transport": 691.3412,
       "Waste": 288.9858
      },
      "gases_kt_co2e": {
       "CO2": 1850.0805,
       "CH4": 400.5966,
       "N2O": 61.7378
      },
      "fuels_kt_co2e": {
       "Electricity": 427.54,
       "Gas": 699.5547,
       "Transport fuel": 691.3412,
       "Livestock, waste & land": 325.5796,
       "Other fuels": 158.9826,
       "Large industrial sites": 9.4167
      }
     }
    },
    "2022": {
     "total_kt_co2e": 1907.4016,
     "population_thousands": 557.378,
     "per_capita_t_co2e": 3.4221,
     "sectors_kt_co2e": {
      "Agriculture": 28.6568,
      "Commercial": 244.7286,
      "Domestic": 596.2903,
      "Industry": 156.5855,
      "LULUCF": -9.7009,
      "Public Sector": 76.7807,
      "Transport": 695.6383,
      "Waste": 118.4223
     },
     "gases_kt_co2e": {
      "CO2": 1720.2844,
      "CH4": 129.4695,
      "N2O": 57.6478
     },
     "fuels_kt_co2e": {
      "Electricity": 383.1326,
      "Gas": 560.8797,
      "Transport fuel": 695.6383,
      "Livestock, waste & land": 130.9442,
      "Other fuels": 129.8248,
      "Large industrial sites": 6.9821
     },
     "gwp20": {
      "total_kt_co2e": 2166.1231,
      "per_capita_t_co2e": 3.8863,
      "sectors_kt_co2e": {
       "Agriculture": 52.2691,
       "Commercial": 257.7604,
       "Domestic": 634.0544,
       "Industry": 162.976,
       "LULUCF": -9.4311,
       "Public Sector": 80.7499,
       "Transport": 700.884,
       "Waste": 286.8604
      },
      "gases_kt_co2e": {
       "CO2": 1720.2844,
       "CH4": 388.4084,
       "N2O": 57.4303
      },
      "fuels_kt_co2e": {
       "Electricity": 404.9314,
       "Gas": 586.6944,
       "Transport fuel": 700.884,
       "Livestock, waste & land": 323.1221,
       "Other fuels": 143.1937,
       "Large industrial sites": 7.2974
      }
     }
    },
    "2023": {
     "total_kt_co2e": 1785.9512,
     "population_thousands": 563.833,
     "per_capita_t_co2e": 3.1675,
     "sectors_kt_co2e": {
      "Agriculture": 28.9905,
      "Commercial": 208.285,
      "Domestic": 552.0058,
      "Industry": 145.3661,
      "LULUCF": -10.4908,
      "Public Sector": 67.4321,
      "Transport": 684.8446,
      "Waste": 109.5179
     },
     "gases_kt_co2e": {
      "CO2": 1611.6841,
      "CH4": 116.3303,
      "N2O": 57.9368
     },
     "fuels_kt_co2e": {
      "Electricity": 327.7681,
      "Gas": 519.2662,
      "Transport fuel": 684.8446,
      "Livestock, waste & land": 120.3235,
      "Other fuels": 126.7125,
      "Large industrial sites": 7.0363
     },
     "gwp20": {
      "total_kt_co2e": 2018.3931,
      "per_capita_t_co2e": 3.5798,
      "sectors_kt_co2e": {
       "Agriculture": 51.3572,
       "Commercial": 219.6091,
       "Domestic": 586.7432,
       "Industry": 151.6235,
       "LULUCF": -10.2751,
       "Public Sector": 70.9439,
       "Transport": 689.9677,
       "Waste": 258.4236
      },
      "gases_kt_co2e": {
       "CO2": 1611.6841,
       "CH4": 348.9908,
       "N2O": 57.7182
      },
      "fuels_kt_co2e": {
       "Electricity": 347.2728,
       "Gas": 542.7938,
       "Transport fuel": 689.9677,
       "Livestock, waste & land": 291.6681,
       "Other fuels": 139.3194,
       "Large industrial sites": 7.3712
      }
     }
    },
    "2024": {
     "total_kt_co2e": 1740.8307,
     "population_thousands": 566.197,
     "per_capita_t_co2e": 3.0746,
     "sectors_kt_co2e": {
      "Agriculture": 29.3317,
      "Commercial": 182.8125,
      "Domestic": 552.4347,
      "Industry": 147.4889,
      "LULUCF": -10.1256,
      "Public Sector": 66.2822,
      "Transport": 669.6349,
      "Waste": 102.9714
     },
     "gases_kt_co2e": {
      "CO2": 1573.1661,
      "CH4": 109.3903,
      "N2O": 58.2745
     },
     "fuels_kt_co2e": {
      "Electricity": 273.1374,
      "Gas": 550.2699,
      "Transport fuel": 669.6349,
      "Livestock, waste & land": 113.8806,
      "Other fuels": 126.8627,
      "Large industrial sites": 7.0452
     },
     "gwp20": {
      "total_kt_co2e": 1959.3917,
      "per_capita_t_co2e": 3.4606,
      "sectors_kt_co2e": {
       "Agriculture": 51.6524,
       "Commercial": 193.4651,
       "Domestic": 587.3212,
       "Industry": 154.5662,
       "LULUCF": -9.9081,
       "Public Sector": 69.8543,
       "Transport": 674.5323,
       "Waste": 237.9083
      },
      "gases_kt_co2e": {
       "CO2": 1573.1661,
       "CH4": 328.171,
       "N2O": 58.0546
      },
      "fuels_kt_co2e": {
       "Electricity": 291.2495,
       "Gas": 574.7823,
       "Transport fuel": 674.5323,
       "Livestock, waste & land": 271.2078,
       "Other fuels": 140.2212,
       "Large industrial sites": 7.3986
      }
     }
    }
   }
  },
  "south-west-hampshire": {
   "name": "South West Hampshire",
   "las": [
    "Eastleigh",
    "Southampton",
    "Test Valley"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 2741.1401,
     "population_thousands": 357.376,
     "per_capita_t_co2e": 7.6702,
     "sectors_kt_co2e": {
      "Agriculture": 31.234,
      "Commercial": 486.2177,
      "Domestic": 828.0148,
      "Industry": 277.2844,
      "LULUCF": 5.0936,
      "Public Sector": 189.6731,
      "Transport": 751.7141,
      "Waste": 171.9084
     },
     "gases_kt_co2e": {
      "CO2": 2469.3844,
      "CH4": 225.6298,
      "N2O": 46.1257
     },
     "fuels_kt_co2e": {
      "Electricity": 1020.1063,
      "Gas": 621.6087,
      "Transport fuel": 751.7141,
      "Livestock, waste & land": 200.4773,
      "Other fuels": 146.2852,
      "Large industrial sites": 0.9482
     },
     "gwp20": {
      "total_kt_co2e": 3192.2254,
      "per_capita_t_co2e": 8.9324,
      "sectors_kt_co2e": {
       "Agriculture": 58.4304,
       "Commercial": 515.2549,
       "Domestic": 882.9161,
       "Industry": 290.0857,
       "LULUCF": 7.2156,
       "Public Sector": 200.9532,
       "Transport": 762.3111,
       "Waste": 475.0584
      },
      "gases_kt_co2e": {
       "CO2": 2469.3844,
       "CH4": 676.8894,
       "N2O": 45.9516
      },
      "fuels_kt_co2e": {
       "Electricity": 1082.4334,
       "Gas": 659.9696,
       "Transport fuel": 762.3111,
       "Livestock, waste & land": 532.7186,
       "Other fuels": 153.8374,
       "Large industrial sites": 0.9554
      }
     }
    },
    "2006": {
     "total_kt_co2e": 2704.0423,
     "population_thousands": 358.847,
     "per_capita_t_co2e": 7.5354,
     "sectors_kt_co2e": {
      "Agriculture": 30.3281,
      "Commercial": 487.0371,
      "Domestic": 817.9181,
      "Industry": 267.2657,
      "LULUCF": 4.5283,
      "Public Sector": 174.8426,
      "Transport": 752.4758,
      "Waste": 169.6466
     },
     "gases_kt_co2e": {
      "CO2": 2440.0915,
      "CH4": 217.701,
      "N2O": 46.2496
     },
     "fuels_kt_co2e": {
      "Electricity": 1043.4236,
      "Gas": 572.5864,
      "Transport fuel": 752.4758,
      "Livestock, waste & land": 196.8571,
      "Other fuels": 136.8409,
      "Large industrial sites": 1.8584
     },
     "gwp20": {
      "total_kt_co2e": 3139.2696,
      "per_capita_t_co2e": 8.7482,
      "sectors_kt_co2e": {
       "Agriculture": 56.3114,
       "Commercial": 513.2258,
       "Domestic": 869.3377,
       "Industry": 278.8268,
       "LULUCF": 6.6423,
       "Public Sector": 184.6101,
       "Transport": 762.2901,
       "Waste": 468.0254
      },
      "gases_kt_co2e": {
       "CO2": 2440.0915,
       "CH4": 653.1031,
       "N2O": 46.0751
      },
      "fuels_kt_co2e": {
       "Electricity": 1099.9025,
       "Gas": 607.925,
       "Transport fuel": 762.2901,
       "Livestock, waste & land": 523.1254,
       "Other fuels": 144.1556,
       "Large industrial sites": 1.8712
      }
     }
    },
    "2007": {
     "total_kt_co2e": 2590.7511,
     "population_thousands": 360.633,
     "per_capita_t_co2e": 7.1839,
     "sectors_kt_co2e": {
      "Agriculture": 30.9522,
      "Commercial": 454.3632,
      "Domestic": 783.9526,
      "Industry": 259.8298,
      "LULUCF": 3.9053,
      "Public Sector": 163.3532,
      "Transport": 735.7285,
      "Waste": 158.6663
     },
     "gases_kt_co2e": {
      "CO2": 2341.8605,
      "CH4": 203.8174,
      "N2O": 45.0731
     },
     "fuels_kt_co2e": {
      "Electricity": 988.9515,
      "Gas": 542.4833,
      "Transport fuel": 735.7285,
      "Livestock, waste & land": 186.2479,
      "Other fuels": 136.0857,
      "Large industrial sites": 1.2543
     },
     "gwp20": {
      "total_kt_co2e": 2998.2159,
      "per_capita_t_co2e": 8.3138,
      "sectors_kt_co2e": {
       "Agriculture": 59.2356,
       "Commercial": 477.7783,
       "Domestic": 831.7402,
       "Industry": 270.43,
       "LULUCF": 6.0231,
       "Public Sector": 172.2233,
       "Transport": 745.2004,
       "Waste": 435.585
      },
      "gases_kt_co2e": {
       "CO2": 2341.8605,
       "CH4": 611.4523,
       "N2O": 44.903
      },
      "fuels_kt_co2e": {
       "Electricity": 1040.0939,
       "Gas": 575.3037,
       "Transport fuel": 745.2004,
       "Livestock, waste & land": 493.3733,
       "Other fuels": 142.9834,
       "Large industrial sites": 1.2612
      }
     }
    },
    "2008": {
     "total_kt_co2e": 2553.5485,
     "population_thousands": 362.648,
     "per_capita_t_co2e": 7.0414,
     "sectors_kt_co2e": {
      "Agriculture": 31.3234,
      "Commercial": 461.3353,
      "Domestic": 791.9864,
      "Industry": 240.972,
      "LULUCF": 3.1356,
      "Public Sector": 161.5185,
      "Transport": 685.662,
      "Waste": 177.6153
     },
     "gases_kt_co2e": {
      "CO2": 2288.5654,
      "CH4": 221.7885,
      "N2O": 43.1945
     },
     "fuels_kt_co2e": {
      "Electricity": 1003.7882,
      "Gas": 541.2224,
      "Transport fuel": 685.662,
      "Livestock, waste & land": 204.0379,
      "Other fuels": 117.5488,
      "Large industrial sites": 1.2891
     },
     "gwp20": {
      "total_kt_co2e": 2996.9624,
      "per_capita_t_co2e": 8.2641,
      "sectors_kt_co2e": {
       "Agriculture": 58.6314,
       "Commercial": 485.1185,
       "Domestic": 838.7313,
       "Industry": 251.2955,
       "LULUCF": 5.2406,
       "Public Sector": 170.0891,
       "Transport": 693.7209,
       "Waste": 494.1351
      },
      "gases_kt_co2e": {
       "CO2": 2288.5654,
       "CH4": 665.3656,
       "N2O": 43.0315
      },
      "fuels_kt_co2e": {
       "Electricity": 1056.2282,
       "Gas": 571.7598,
       "Transport fuel": 693.7209,
       "Livestock, waste & land": 549.7744,
       "Other fuels": 124.1777,
       "Large industrial sites": 1.3015
      }
     }
    },
    "2009": {
     "total_kt_co2e": 2277.5506,
     "population_thousands": 365.299,
     "per_capita_t_co2e": 6.2348,
     "sectors_kt_co2e": {
      "Agriculture": 30.0094,
      "Commercial": 398.5475,
      "Domestic": 716.1967,
      "Industry": 215.1646,
      "LULUCF": 2.7451,
      "Public Sector": 148.307,
      "Transport": 677.029,
      "Waste": 89.5513
     },
     "gases_kt_co2e": {
      "CO2": 2103.4249,
      "CH4": 131.1344,
      "N2O": 42.9914
     },
     "fuels_kt_co2e": {
      "Electricity": 872.4019,
      "Gas": 505.1686,
      "Transport fuel": 677.029,
      "Livestock, waste & land": 114.7246,
      "Other fuels": 107.1214,
      "Large industrial sites": 1.1053
     },
     "gwp20": {
      "total_kt_co2e": 2539.6573,
      "per_capita_t_co2e": 6.9523,
      "sectors_kt_co2e": {
       "Agriculture": 56.055,
       "Commercial": 421.1814,
       "Domestic": 761.469,
       "Industry": 225.2867,
       "LULUCF": 4.8372,
       "Public Sector": 156.8169,
       "Transport": 685.4255,
       "Waste": 228.5856
      },
      "gases_kt_co2e": {
       "CO2": 2103.4249,
       "CH4": 393.4031,
       "N2O": 42.8292
      },
      "fuels_kt_co2e": {
       "Electricity": 923.1704,
       "Gas": 534.3702,
       "Transport fuel": 685.4255,
       "Livestock, waste & land": 281.6998,
       "Other fuels": 113.8712,
       "Large industrial sites": 1.12
      }
     }
    },
    "2010": {
     "total_kt_co2e": 2333.7432,
     "population_thousands": 370.293,
     "per_capita_t_co2e": 6.3024,
     "sectors_kt_co2e": {
      "Agriculture": 30.2369,
      "Commercial": 396.9221,
      "Domestic": 757.5322,
      "Industry": 229.6463,
      "LULUCF": 2.4822,
      "Public Sector": 153.0023,
      "Transport": 669.0807,
      "Waste": 94.8405
     },
     "gases_kt_co2e": {
      "CO2": 2155.1719,
      "CH4": 134.8548,
      "N2O": 43.7164
     },
     "fuels_kt_co2e": {
      "Electricity": 872.6094,
      "Gas": 551.0029,
      "Transport fuel": 669.0807,
      "Livestock, waste & land": 119.9365,
      "Other fuels": 120.1879,
      "Large industrial sites": 0.9257
     },
     "gwp20": {
      "total_kt_co2e": 2603.2877,
      "per_capita_t_co2e": 7.0303,
      "sectors_kt_co2e": {
       "Agriculture": 56.7494,
       "Commercial": 417.9413,
       "Domestic": 803.731,
       "Industry": 239.5143,
       "LULUCF": 4.5832,
       "Public Sector": 161.4377,
       "Transport": 676.5335,
       "Waste": 242.7973
      },
      "gases_kt_co2e": {
       "CO2": 2155.1719,
       "CH4": 404.5644,
       "N2O": 43.5515
      },
      "fuels_kt_co2e": {
       "Electricity": 919.4155,
       "Gas": 582.6044,
       "Transport fuel": 676.5335,
       "Livestock, waste & land": 296.3138,
       "Other fuels": 127.4816,
       "Large industrial sites": 0.9389
      }
     }
    },
    "2011": {
     "total_kt_co2e": 2171.6441,
     "population_thousands": 374.789,
     "per_capita_t_co2e": 5.7943,
     "sectors_kt_co2e": {
      "Agriculture": 29.3339,
      "Commercial": 362.4514,
      "Domestic": 667.5922,
      "Industry": 213.0858,
      "LULUCF": 1.9364,
      "Public Sector": 134.4342,
      "Transport": 658.7173,
      "Waste": 104.0929
     },
     "gases_kt_co2e": {
      "CO2": 1986.0103,
      "CH4": 141.3609,
      "N2O": 44.2728
     },
     "fuels_kt_co2e": {
      "Electricity": 821.6482,
      "Gas": 449.9706,
      "Transport fuel": 658.7173,
      "Livestock, waste & land": 128.728,
      "Other fuels": 111.6531,
      "Large industrial sites": 0.9269
     },
     "gwp20": {
      "total_kt_co2e": 2454.1988,
      "per_capita_t_co2e": 6.5482,
      "sectors_kt_co2e": {
       "Agriculture": 55.8089,
       "Commercial": 382.2429,
       "Domestic": 710.5844,
       "Industry": 222.5,
       "LULUCF": 4.0388,
       "Public Sector": 142.2409,
       "Transport": 666.9031,
       "Waste": 269.8798
      },
      "gases_kt_co2e": {
       "CO2": 1986.0103,
       "CH4": 424.0828,
       "N2O": 44.1058
      },
      "fuels_kt_co2e": {
       "Electricity": 866.3432,
       "Gas": 478.4614,
       "Transport fuel": 666.9031,
       "Livestock, waste & land": 322.9106,
       "Other fuels": 118.6418,
       "Large industrial sites": 0.9388
      }
     }
    },
    "2012": {
     "total_kt_co2e": 2269.7804,
     "population_thousands": 377.733,
     "per_capita_t_co2e": 6.009,
     "sectors_kt_co2e": {
      "Agriculture": 30.6317,
      "Commercial": 395.6295,
      "Domestic": 716.3062,
      "Industry": 219.0876,
      "LULUCF": 1.9189,
      "Public Sector": 148.1122,
      "Transport": 651.3599,
      "Waste": 106.7344
     },
     "gases_kt_co2e": {
      "CO2": 2077.9077,
      "CH4": 144.9003,
      "N2O": 46.9724
     },
     "fuels_kt_co2e": {
      "Electricity": 881.7615,
      "Gas": 499.8845,
      "Transport fuel": 651.3599,
      "Livestock, waste & land": 131.6249,
      "Other fuels": 103.1441,
      "Large industrial sites": 2.0054
     },
     "gwp20": {
      "total_kt_co2e": 2559.4037,
      "per_capita_t_co2e": 6.7757,
      "sectors_kt_co2e": {
       "Agriculture": 57.665,
       "Commercial": 414.7652,
       "Domestic": 761.4513,
       "Industry": 228.4053,
       "LULUCF": 4.0151,
       "Public Sector": 156.5957,
       "Transport": 658.4139,
       "Waste": 278.0922
      },
      "gases_kt_co2e": {
       "CO2": 2077.9077,
       "CH4": 434.7008,
       "N2O": 46.7951
      },
      "fuels_kt_co2e": {
       "Electricity": 922.46,
       "Gas": 534.7648,
       "Transport fuel": 658.4139,
       "Livestock, waste & land": 331.9288,
       "Other fuels": 109.8227,
       "Large industrial sites": 2.0133
      }
     }
    },
    "2013": {
     "total_kt_co2e": 2138.153,
     "population_thousands": 380.065,
     "per_capita_t_co2e": 5.6258,
     "sectors_kt_co2e": {
      "Agriculture": 29.4433,
      "Commercial": 353.6627,
      "Domestic": 691.117,
      "Industry": 204.9032,
      "LULUCF": 1.3785,
      "Public Sector": 131.9838,
      "Transport": 638.494,
      "Waste": 87.1705
     },
     "gases_kt_co2e": {
      "CO2": 1974.1581,
      "CH4": 116.928,
      "N2O": 47.067
     },
     "fuels_kt_co2e": {
      "Electricity": 791.6246,
      "Gas": 490.9325,
      "Transport fuel": 638.494,
      "Livestock, waste & land": 110.5972,
      "Other fuels": 104.4969,
      "Large industrial sites": 2.0078
     },
     "gwp20": {
      "total_kt_co2e": 2371.8313,
      "per_capita_t_co2e": 6.2406,
      "sectors_kt_co2e": {
       "Agriculture": 54.5993,
       "Commercial": 368.156,
       "Domestic": 730.6707,
       "Industry": 212.3032,
       "LULUCF": 3.4547,
       "Public Sector": 138.7082,
       "Transport": 645.2708,
       "Waste": 218.6684
      },
      "gases_kt_co2e": {
       "CO2": 1974.1581,
       "CH4": 350.7839,
       "N2O": 46.8894
      },
      "fuels_kt_co2e": {
       "Electricity": 821.8494,
       "Gas": 522.1362,
       "Transport fuel": 645.2708,
       "Livestock, waste & land": 269.1645,
       "Other fuels": 111.3939,
       "Large industrial sites": 2.0165
      }
     }
    },
    "2014": {
     "total_kt_co2e": 1959.0623,
     "population_thousands": 382.976,
     "per_capita_t_co2e": 5.1154,
     "sectors_kt_co2e": {
      "Agriculture": 27.4501,
      "Commercial": 304.9318,
      "Domestic": 589.0166,
      "Industry": 184.4429,
      "LULUCF": 1.2997,
      "Public Sector": 115.3688,
      "Transport": 647.9904,
      "Waste": 88.562
     },
     "gases_kt_co2e": {
      "CO2": 1797.1442,
      "CH4": 116.2443,
      "N2O": 45.6738
     },
     "fuels_kt_co2e": {
      "Electricity": 669.3158,
      "Gas": 420.4636,
      "Transport fuel": 647.9904,
      "Livestock, waste & land": 111.4532,
      "Other fuels": 109.2414,
      "Large industrial sites": 0.5978
     },
     "gwp20": {
      "total_kt_co2e": 2191.3784,
      "per_capita_t_co2e": 5.722,
      "sectors_kt_co2e": {
       "Agriculture": 52.2513,
       "Commercial": 319.4898,
       "Domestic": 626.1836,
       "Industry": 191.8273,
       "LULUCF": 3.3798,
       "Public Sector": 121.8866,
       "Transport": 654.5661,
       "Waste": 221.7939
      },
      "gases_kt_co2e": {
       "CO2": 1797.1442,
       "CH4": 348.7329,
       "N2O": 45.5014
      },
      "fuels_kt_co2e": {
       "Electricity": 700.0905,
       "Gas": 448.72,
       "Transport fuel": 654.5661,
       "Livestock, waste & land": 271.4192,
       "Other fuels": 115.9724,
       "Large industrial sites": 0.6102
      }
     }
    },
    "2015": {
     "total_kt_co2e": 1871.3193,
     "population_thousands": 386.639,
     "per_capita_t_co2e": 4.84,
     "sectors_kt_co2e": {
      "Agriculture": 26.7042,
      "Commercial": 259.5932,
      "Domestic": 558.594,
      "Industry": 175.7114,
      "LULUCF": 0.6084,
      "Public Sector": 109.0137,
      "Transport": 647.811,
      "Waste": 93.2834
     },
     "gases_kt_co2e": {
      "CO2": 1707.8409,
      "CH4": 117.7805,
      "N2O": 45.6977
     },
     "fuels_kt_co2e": {
      "Electricity": 560.3669,
      "Gas": 441.9396,
      "Transport fuel": 647.811,
      "Livestock, waste & land": 113.6754,
      "Other fuels": 106.8573,
      "Large industrial sites": 0.6692
     },
     "gwp20": {
      "total_kt_co2e": 2106.7079,
      "per_capita_t_co2e": 5.4488,
      "sectors_kt_co2e": {
       "Agriculture": 48.5616,
       "Commercial": 272.7801,
       "Domestic": 594.6642,
       "Industry": 182.7965,
       "LULUCF": 2.6729,
       "Public Sector": 115.3059,
       "Transport": 654.1849,
       "Waste": 235.7418
      },
      "gases_kt_co2e": {
       "CO2": 1707.8409,
       "CH4": 353.3416,
       "N2O": 45.5253
      },
      "fuels_kt_co2e": {
       "Electricity": 587.8409,
       "Gas": 470.4405,
       "Transport fuel": 654.1849,
       "Livestock, waste & land": 279.9041,
       "Other fuels": 113.6538,
       "Large industrial sites": 0.6836
      }
     }
    },
    "2016": {
     "total_kt_co2e": 1757.9497,
     "population_thousands": 391.372,
     "per_capita_t_co2e": 4.4918,
     "sectors_kt_co2e": {
      "Agriculture": 25.3176,
      "Commercial": 214.8203,
      "Domestic": 526.5001,
      "Industry": 160.7994,
      "LULUCF": 1.1221,
      "Public Sector": 89.7638,
      "Transport": 654.5267,
      "Waste": 85.0997
     },
     "gases_kt_co2e": {
      "CO2": 1608.4148,
      "CH4": 104.9259,
      "N2O": 44.609
     },
     "fuels_kt_co2e": {
      "Electricity": 446.5221,
      "Gas": 449.5232,
      "Transport fuel": 654.5267,
      "Livestock, waste & land": 105.0237,
      "Other fuels": 101.2968,
      "Large industrial sites": 1.0573
     },
     "gwp20": {
      "total_kt_co2e": 1967.6333,
      "per_capita_t_co2e": 5.0275,
      "sectors_kt_co2e": {
       "Agriculture": 46.0478,
       "Commercial": 225.8635,
       "Domestic": 558.9912,
       "Industry": 166.8927,
       "LULUCF": 3.2056,
       "Public Sector": 94.6186,
       "Transport": 660.8376,
       "Waste": 211.1763
      },
      "gases_kt_co2e": {
       "CO2": 1608.4148,
       "CH4": 314.7777,
       "N2O": 44.4407
      },
      "fuels_kt_co2e": {
       "Electricity": 468.8008,
       "Gas": 475.0589,
       "Transport fuel": 660.8376,
       "Livestock, waste & land": 253.777,
       "Other fuels": 108.0762,
       "Large industrial sites": 1.0827
      }
     }
    },
    "2017": {
     "total_kt_co2e": 1665.3023,
     "population_thousands": 393.903,
     "per_capita_t_co2e": 4.2277,
     "sectors_kt_co2e": {
      "Agriculture": 24.3013,
      "Commercial": 164.5701,
      "Domestic": 494.5536,
      "Industry": 168.6166,
      "LULUCF": 0.7002,
      "Public Sector": 96.5862,
      "Transport": 648.583,
      "Waste": 67.3913
     },
     "gases_kt_co2e": {
      "CO2": 1536.6047,
      "CH4": 83.8771,
      "N2O": 44.8206
     },
     "fuels_kt_co2e": {
      "Electricity": 395.2369,
      "Gas": 435.7656,
      "Transport fuel": 648.583,
      "Livestock, waste & land": 85.6791,
      "Other fuels": 99.3747,
      "Large industrial sites": 0.6631
     },
     "gwp20": {
      "total_kt_co2e": 1832.8875,
      "per_capita_t_co2e": 4.6531,
      "sectors_kt_co2e": {
       "Agriculture": 43.3154,
       "Commercial": 173.5701,
       "Domestic": 524.7572,
       "Industry": 175.1793,
       "LULUCF": 2.7519,
       "Public Sector": 101.7961,
       "Transport": 655.3042,
       "Waste": 156.2133
      },
      "gases_kt_co2e": {
       "CO2": 1536.6047,
       "CH4": 251.6314,
       "N2O": 44.6515
      },
      "fuels_kt_co2e": {
       "Electricity": 415.8257,
       "Gas": 458.9133,
       "Transport fuel": 655.3042,
       "Livestock, waste & land": 195.4091,
       "Other fuels": 106.7503,
       "Large industrial sites": 0.685
      }
     }
    },
    "2018": {
     "total_kt_co2e": 1622.3857,
     "population_thousands": 395.482,
     "per_capita_t_co2e": 4.1023,
     "sectors_kt_co2e": {
      "Agriculture": 22.8803,
      "Commercial": 205.4868,
      "Domestic": 484.2428,
      "Industry": 136.794,
      "LULUCF": 0.8753,
      "Public Sector": 86.6484,
      "Transport": 623.4829,
      "Waste": 61.9752
     },
     "gases_kt_co2e": {
      "CO2": 1498.6158,
      "CH4": 78.7898,
      "N2O": 44.9801
     },
     "fuels_kt_co2e": {
      "Electricity": 365.3637,
      "Gas": 448.7795,
      "Transport fuel": 623.4829,
      "Livestock, waste & land": 80.568,
      "Other fuels": 103.7046,
      "Large industrial sites": 0.4869
     },
     "gwp20": {
      "total_kt_co2e": 1779.7955,
      "per_capita_t_co2e": 4.5003,
      "sectors_kt_co2e": {
       "Agriculture": 42.4764,
       "Commercial": 216.6153,
       "Domestic": 514.2328,
       "Industry": 142.0913,
       "LULUCF": 2.931,
       "Public Sector": 91.1432,
       "Transport": 630.5248,
       "Waste": 139.7807
      },
      "gases_kt_co2e": {
       "CO2": 1498.6158,
       "CH4": 236.3693,
       "N2O": 44.8103
      },
      "fuels_kt_co2e": {
       "Electricity": 385.0059,
       "Gas": 472.2347,
       "Transport fuel": 630.5248,
       "Livestock, waste & land": 179.8867,
       "Other fuels": 111.6355,
       "Large industrial sites": 0.508
      }
     }
    },
    "2019": {
     "total_kt_co2e": 1531.5806,
     "population_thousands": 395.897,
     "per_capita_t_co2e": 3.8686,
     "sectors_kt_co2e": {
      "Agriculture": 22.6231,
      "Commercial": 177.7119,
      "Domestic": 459.5023,
      "Industry": 125.7328,
      "LULUCF": 0.7596,
      "Public Sector": 82.7869,
      "Transport": 596.5544,
      "Waste": 65.9096
     },
     "gases_kt_co2e": {
      "CO2": 1405.1091,
      "CH4": 81.0823,
      "N2O": 45.3892
     },
     "fuels_kt_co2e": {
      "Electricity": 321.2248,
      "Gas": 436.1676,
      "Transport fuel": 596.5544,
      "Livestock, waste & land": 84.1458,
      "Other fuels": 92.8612,
      "Large industrial sites": 0.6269
     },
     "gwp20": {
      "total_kt_co2e": 1693.574,
      "per_capita_t_co2e": 4.2778,
      "sectors_kt_co2e": {
       "Agriculture": 41.1472,
       "Commercial": 188.2962,
       "Domestic": 489.3578,
       "Industry": 131.0206,
       "LULUCF": 2.8028,
       "Public Sector": 87.2645,
       "Transport": 602.8985,
       "Waste": 150.7864
      },
      "gases_kt_co2e": {
       "CO2": 1405.1091,
       "CH4": 243.247,
       "N2O": 45.2179
      },
      "fuels_kt_co2e": {
       "Electricity": 340.6363,
       "Gas": 458.9868,
       "Transport fuel": 602.8985,
       "Livestock, waste & land": 189.4523,
       "Other fuels": 100.9527,
       "Large industrial sites": 0.6474
      }
     }
    },
    "2020": {
     "total_kt_co2e": 1365.0952,
     "population_thousands": 397.198,
     "per_capita_t_co2e": 3.4368,
     "sectors_kt_co2e": {
      "Agriculture": 23.6664,
      "Commercial": 152.2046,
      "Domestic": 456.2045,
      "Industry": 113.7039,
      "LULUCF": 0.7628,
      "Public Sector": 78.2872,
      "Transport": 481.0909,
      "Waste": 59.1749
     },
     "gases_kt_co2e": {
      "CO2": 1250.4233,
      "CH4": 70.4687,
      "N2O": 44.2032
     },
     "fuels_kt_co2e": {
      "Electricity": 271.3029,
      "Gas": 440.2836,
      "Transport fuel": 481.0909,
      "Livestock, waste & land": 75.4844,
      "Other fuels": 96.384,
      "Large industrial sites": 0.5494
     },
     "gwp20": {
      "total_kt_co2e": 1505.8656,
      "per_capita_t_co2e": 3.7912,
      "sectors_kt_co2e": {
       "Agriculture": 39.8243,
       "Commercial": 161.1158,
       "Domestic": 485.4162,
       "Industry": 118.2526,
       "LULUCF": 2.7808,
       "Public Sector": 82.3324,
       "Transport": 486.0902,
       "Waste": 130.0533
      },
      "gases_kt_co2e": {
       "CO2": 1250.4233,
       "CH4": 211.406,
       "N2O": 44.0364
      },
      "fuels_kt_co2e": {
       "Electricity": 288.0782,
       "Gas": 462.0727,
       "Transport fuel": 486.0902,
       "Livestock, waste & land": 164.2581,
       "Other fuels": 104.798,
       "Large industrial sites": 0.5686
      }
     }
    },
    "2021": {
     "total_kt_co2e": 1447.1969,
     "population_thousands": 399.322,
     "per_capita_t_co2e": 3.6241,
     "sectors_kt_co2e": {
      "Agriculture": 21.8065,
      "Commercial": 172.8183,
      "Domestic": 463.6841,
      "Industry": 127.5677,
      "LULUCF": 1.1807,
      "Public Sector": 85.2915,
      "Transport": 495.2474,
      "Waste": 79.6007
     },
     "gases_kt_co2e": {
      "CO2": 1313.3123,
      "CH4": 89.0426,
      "N2O": 44.842
     },
     "fuels_kt_co2e": {
      "Electricity": 294.9293,
      "Gas": 458.27,
      "Transport fuel": 495.2474,
      "Livestock, waste & land": 95.7129,
      "Other fuels": 100.3145,
      "Large industrial sites": 2.7228
     },
     "gwp20": {
      "total_kt_co2e": 1625.1129,
      "per_capita_t_co2e": 4.0697,
      "sectors_kt_co2e": {
       "Agriculture": 36.3911,
       "Commercial": 182.2452,
       "Domestic": 491.2649,
       "Industry": 132.3694,
       "LULUCF": 3.2235,
       "Public Sector": 89.3371,
       "Transport": 499.4508,
       "Waste": 190.8309
      },
      "gases_kt_co2e": {
       "CO2": 1313.3123,
       "CH4": 267.1277,
       "N2O": 44.6728
      },
      "fuels_kt_co2e": {
       "Electricity": 311.825,
       "Gas": 478.5442,
       "Transport fuel": 499.4508,
       "Livestock, waste & land": 223.3721,
       "Other fuels": 109.1509,
       "Large industrial sites": 2.7699
      }
     }
    },
    "2022": {
     "total_kt_co2e": 1366.641,
     "population_thousands": 406.189,
     "per_capita_t_co2e": 3.3645,
     "sectors_kt_co2e": {
      "Agriculture": 18.375,
      "Commercial": 166.9034,
      "Domestic": 404.7412,
      "Industry": 112.7837,
      "LULUCF": 1.695,
      "Public Sector": 80.2595,
      "Transport": 505.3372,
      "Waste": 76.546
     },
     "gases_kt_co2e": {
      "CO2": 1239.335,
      "CH4": 83.4606,
      "N2O": 43.8455
     },
     "fuels_kt_co2e": {
      "Electricity": 281.9483,
      "Gas": 399.629,
      "Transport fuel": 505.3372,
      "Livestock, waste & land": 92.097,
      "Other fuels": 84.7508,
      "Large industrial sites": 2.8789
     },
     "gwp20": {
      "total_kt_co2e": 1533.3968,
      "per_capita_t_co2e": 3.7751,
      "sectors_kt_co2e": {
       "Agriculture": 31.6662,
       "Commercial": 175.9903,
       "Domestic": 430.0793,
       "Industry": 117.2882,
       "LULUCF": 3.7537,
       "Public Sector": 84.1929,
       "Transport": 509.1129,
       "Waste": 181.3133
      },
      "gases_kt_co2e": {
       "CO2": 1239.335,
       "CH4": 250.3819,
       "N2O": 43.68
      },
      "fuels_kt_co2e": {
       "Electricity": 297.9901,
       "Gas": 418.0221,
       "Transport fuel": 509.1129,
       "Livestock, waste & land": 212.0917,
       "Other fuels": 93.2546,
       "Large industrial sites": 2.9255
      }
     }
    },
    "2023": {
     "total_kt_co2e": 1292.3527,
     "population_thousands": 413.426,
     "per_capita_t_co2e": 3.126,
     "sectors_kt_co2e": {
      "Agriculture": 18.7542,
      "Commercial": 143.6486,
      "Domestic": 371.4833,
      "Industry": 106.2302,
      "LULUCF": 1.1069,
      "Public Sector": 70.7926,
      "Transport": 503.1301,
      "Waste": 77.2068
     },
     "gases_kt_co2e": {
      "CO2": 1166.0761,
      "CH4": 81.745,
      "N2O": 44.5315
     },
     "fuels_kt_co2e": {
      "Electricity": 242.9458,
      "Gas": 366.8259,
      "Transport fuel": 503.1301,
      "Livestock, waste & land": 92.2179,
      "Other fuels": 85.5891,
      "Large industrial sites": 1.6438
     },
     "gwp20": {
      "total_kt_co2e": 1455.6744,
      "per_capita_t_co2e": 3.521,
      "sectors_kt_co2e": {
       "Agriculture": 32.3433,
       "Commercial": 151.7004,
       "Domestic": 394.7621,
       "Industry": 110.6077,
       "LULUCF": 3.1317,
       "Public Sector": 74.2649,
       "Transport": 506.8535,
       "Waste": 182.0108
      },
      "gases_kt_co2e": {
       "CO2": 1166.0761,
       "CH4": 245.235,
       "N2O": 44.3634
      },
      "fuels_kt_co2e": {
       "Electricity": 257.4029,
       "Gas": 383.4464,
       "Transport fuel": 506.8535,
       "Livestock, waste & land": 212.5343,
       "Other fuels": 93.7615,
       "Large industrial sites": 1.6758
      }
     }
    },
    "2024": {
     "total_kt_co2e": 1252.4234,
     "population_thousands": 417.496,
     "per_capita_t_co2e": 2.9998,
     "sectors_kt_co2e": {
      "Agriculture": 19.1168,
      "Commercial": 128.9807,
      "Domestic": 372.027,
      "Industry": 96.4487,
      "LULUCF": 1.2468,
      "Public Sector": 70.4224,
      "Transport": 501.7212,
      "Waste": 62.4598
     },
     "gases_kt_co2e": {
      "CO2": 1141.6028,
      "CH4": 66.4091,
      "N2O": 44.4116
     },
     "fuels_kt_co2e": {
      "Electricity": 205.9323,
      "Gas": 379.6593,
      "Transport fuel": 501.7212,
      "Livestock, waste & land": 77.4089,
      "Other fuels": 86.9096,
      "Large industrial sites": 0.7922
     },
     "gwp20": {
      "total_kt_co2e": 1385.0739,
      "per_capita_t_co2e": 3.3176,
      "sectors_kt_co2e": {
       "Agriculture": 32.7761,
       "Commercial": 136.7441,
       "Domestic": 395.3748,
       "Industry": 101.0086,
       "LULUCF": 3.2715,
       "Public Sector": 73.8809,
       "Transport": 505.3252,
       "Waste": 136.6927
      },
      "gases_kt_co2e": {
       "CO2": 1141.6028,
       "CH4": 199.2272,
       "N2O": 44.244
      },
      "fuels_kt_co2e": {
       "Electricity": 219.5879,
       "Gas": 396.5718,
       "Transport fuel": 505.3252,
       "Livestock, waste & land": 167.2123,
       "Other fuels": 95.564,
       "Large industrial sites": 0.8128
      }
     }
    }
   }
  },
  "isle-of-wight": {
   "name": "Isle of Wight",
   "las": [
    "Isle of Wight"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 967.8636,
     "population_thousands": 137.179,
     "per_capita_t_co2e": 7.0555,
     "sectors_kt_co2e": {
      "Agriculture": 80.8344,
      "Commercial": 188.1622,
      "Domestic": 359.5612,
      "Industry": 63.476,
      "LULUCF": -22.5176,
      "Public Sector": 47.1106,
      "Transport": 146.8768,
      "Waste": 104.36
     },
     "gases_kt_co2e": {
      "CO2": 779.5636,
      "CH4": 160.1175,
      "N2O": 28.1824
     },
     "fuels_kt_co2e": {
      "Electricity": 338.3007,
      "Gas": 264.2543,
      "Transport fuel": 146.8768,
      "Livestock, waste & land": 142.3425,
      "Other fuels": 74.2888,
      "Large industrial sites": 1.8004
     },
     "gwp20": {
      "total_kt_co2e": 1287.9922,
      "per_capita_t_co2e": 9.3891,
      "sectors_kt_co2e": {
       "Agriculture": 161.3351,
       "Commercial": 199.523,
       "Domestic": 383.0185,
       "Industry": 65.9829,
       "LULUCF": -21.9388,
       "Public Sector": 49.8777,
       "Transport": 149.0469,
       "Waste": 301.1469
      },
      "gases_kt_co2e": {
       "CO2": 779.5636,
       "CH4": 480.3526,
       "N2O": 28.076
      },
      "fuels_kt_co2e": {
       "Electricity": 358.9704,
       "Gas": 280.5621,
       "Transport fuel": 149.0469,
       "Livestock, waste & land": 419.5021,
       "Other fuels": 78.0837,
       "Large industrial sites": 1.827
      }
     }
    },
    "2006": {
     "total_kt_co2e": 946.1805,
     "population_thousands": 137.727,
     "per_capita_t_co2e": 6.87,
     "sectors_kt_co2e": {
      "Agriculture": 78.8108,
      "Commercial": 181.0321,
      "Domestic": 355.9111,
      "Industry": 60.088,
      "LULUCF": -23.0644,
      "Public Sector": 44.1617,
      "Transport": 147.4107,
      "Waste": 101.8305
     },
     "gases_kt_co2e": {
      "CO2": 763.6494,
      "CH4": 155.0158,
      "N2O": 27.5154
     },
     "fuels_kt_co2e": {
      "Electricity": 342.8074,
      "Gas": 245.3222,
      "Transport fuel": 147.4107,
      "Livestock, waste & land": 137.878,
      "Other fuels": 70.1592,
      "Large industrial sites": 2.603
     },
     "gwp20": {
      "total_kt_co2e": 1256.1083,
      "per_capita_t_co2e": 9.1203,
      "sectors_kt_co2e": {
       "Agriculture": 157.7271,
       "Commercial": 191.1209,
       "Domestic": 377.8936,
       "Industry": 62.3667,
       "LULUCF": -22.4987,
       "Public Sector": 46.5896,
       "Transport": 149.4404,
       "Waste": 293.4687
      },
      "gases_kt_co2e": {
       "CO2": 763.6494,
       "CH4": 465.0474,
       "N2O": 27.4115
      },
      "fuels_kt_co2e": {
       "Electricity": 361.3631,
       "Gas": 260.4628,
       "Transport fuel": 149.4404,
       "Livestock, waste & land": 408.3624,
       "Other fuels": 73.8394,
       "Large industrial sites": 2.6402
      }
     }
    },
    "2007": {
     "total_kt_co2e": 918.6361,
     "population_thousands": 138.289,
     "per_capita_t_co2e": 6.6429,
     "sectors_kt_co2e": {
      "Agriculture": 77.2225,
      "Commercial": 173.296,
      "Domestic": 339.247,
      "Industry": 57.6239,
      "LULUCF": -23.8192,
      "Public Sector": 42.2059,
      "Transport": 146.625,
      "Waste": 106.235
     },
     "gases_kt_co2e": {
      "CO2": 733.9611,
      "CH4": 158.0049,
      "N2O": 26.6701
     },
     "fuels_kt_co2e": {
      "Electricity": 327.8121,
      "Gas": 234.7856,
      "Transport fuel": 146.625,
      "Livestock, waste & land": 140.7863,
      "Other fuels": 67.04,
      "Large industrial sites": 1.5871
     },
     "gwp20": {
      "total_kt_co2e": 1234.5451,
      "per_capita_t_co2e": 8.9273,
      "sectors_kt_co2e": {
       "Agriculture": 156.5105,
       "Commercial": 182.6209,
       "Domestic": 359.7192,
       "Industry": 59.6913,
       "LULUCF": -23.2387,
       "Public Sector": 44.4637,
       "Transport": 148.5892,
       "Waste": 306.189
      },
      "gases_kt_co2e": {
       "CO2": 733.9611,
       "CH4": 474.0146,
       "N2O": 26.5694
      },
      "fuels_kt_co2e": {
       "Electricity": 344.7645,
       "Gas": 248.9902,
       "Transport fuel": 148.5892,
       "Livestock, waste & land": 420.0094,
       "Other fuels": 70.5816,
       "Large industrial sites": 1.6103
      }
     }
    },
    "2008": {
     "total_kt_co2e": 927.4974,
     "population_thousands": 138.675,
     "per_capita_t_co2e": 6.6883,
     "sectors_kt_co2e": {
      "Agriculture": 78.7399,
      "Commercial": 172.5135,
      "Domestic": 342.9347,
      "Industry": 52.2779,
      "LULUCF": -25.083,
      "Public Sector": 41.2123,
      "Transport": 139.1532,
      "Waste": 125.7489
     },
     "gases_kt_co2e": {
      "CO2": 724.3262,
      "CH4": 176.3148,
      "N2O": 26.8563
     },
     "fuels_kt_co2e": {
      "Electricity": 335.3577,
      "Gas": 227.3312,
      "Transport fuel": 139.1532,
      "Livestock, waste & land": 158.9287,
      "Other fuels": 65.236,
      "Large industrial sites": 1.4905
     },
     "gwp20": {
      "total_kt_co2e": 1280.0258,
      "per_capita_t_co2e": 9.2304,
      "sectors_kt_co2e": {
       "Agriculture": 156.8084,
       "Commercial": 181.6191,
       "Domestic": 362.9671,
       "Industry": 54.2996,
       "LULUCF": -24.5365,
       "Public Sector": 43.3733,
       "Transport": 140.8544,
       "Waste": 364.6404
      },
      "gases_kt_co2e": {
       "CO2": 724.3262,
       "CH4": 528.9445,
       "N2O": 26.755
      },
      "fuels_kt_co2e": {
       "Electricity": 352.8775,
       "Gas": 240.158,
       "Transport fuel": 140.8544,
       "Livestock, waste & land": 475.8442,
       "Other fuels": 68.7808,
       "Large industrial sites": 1.5109
      }
     }
    },
    "2009": {
     "total_kt_co2e": 804.9016,
     "population_thousands": 138.361,
     "per_capita_t_co2e": 5.8174,
     "sectors_kt_co2e": {
      "Agriculture": 75.2168,
      "Commercial": 143.2228,
      "Domestic": 311.1863,
      "Industry": 45.4869,
      "LULUCF": -25.373,
      "Public Sector": 33.7913,
      "Transport": 134.3881,
      "Waste": 86.9824
     },
     "gases_kt_co2e": {
      "CO2": 643.2328,
      "CH4": 135.4296,
      "N2O": 26.2392
     },
     "fuels_kt_co2e": {
      "Electricity": 294.1511,
      "Gas": 195.032,
      "Transport fuel": 134.3881,
      "Livestock, waste & land": 118.1536,
      "Other fuels": 61.3999,
      "Large industrial sites": 1.7769
     },
     "gwp20": {
      "total_kt_co2e": 1075.6618,
      "per_capita_t_co2e": 7.7743,
      "sectors_kt_co2e": {
       "Agriculture": 150.9582,
       "Commercial": 151.4155,
       "Domestic": 330.6844,
       "Industry": 47.4568,
       "LULUCF": -24.8555,
       "Public Sector": 35.7189,
       "Transport": 136.0895,
       "Waste": 248.194
      },
      "gases_kt_co2e": {
       "CO2": 643.2328,
       "CH4": 406.2888,
       "N2O": 26.1402
      },
      "fuels_kt_co2e": {
       "Electricity": 311.2689,
       "Gas": 206.3061,
       "Transport fuel": 136.0895,
       "Livestock, waste & land": 355.0668,
       "Other fuels": 65.0727,
       "Large industrial sites": 1.8579
      }
     }
    },
    "2010": {
     "total_kt_co2e": 881.8657,
     "population_thousands": 138.364,
     "per_capita_t_co2e": 6.3735,
     "sectors_kt_co2e": {
      "Agriculture": 76.6606,
      "Commercial": 181.0282,
      "Domestic": 332.0281,
      "Industry": 56.5408,
      "LULUCF": -25.5957,
      "Public Sector": 44.9323,
      "Transport": 133.3349,
      "Waste": 82.9365
     },
     "gases_kt_co2e": {
      "CO2": 722.9205,
      "CH4": 132.3929,
      "N2O": 26.5522
     },
     "fuels_kt_co2e": {
      "Electricity": 304.0649,
      "Gas": 260.8973,
      "Transport fuel": 133.3349,
      "Livestock, waste & land": 113.5845,
      "Other fuels": 68.4227,
      "Large industrial sites": 1.5614
     },
     "gwp20": {
      "total_kt_co2e": 1146.5513,
      "per_capita_t_co2e": 8.2865,
      "sectors_kt_co2e": {
       "Agriculture": 152.9648,
       "Commercial": 190.8997,
       "Domestic": 352.0818,
       "Industry": 58.8078,
       "LULUCF": -25.0589,
       "Public Sector": 47.4023,
       "Transport": 134.8436,
       "Waste": 234.6102
      },
      "gases_kt_co2e": {
       "CO2": 722.9205,
       "CH4": 397.1788,
       "N2O": 26.452
      },
      "fuels_kt_co2e": {
       "Electricity": 320.3747,
       "Gas": 275.8605,
       "Transport fuel": 134.8436,
       "Livestock, waste & land": 341.4447,
       "Other fuels": 72.4184,
       "Large industrial sites": 1.6094
      }
     }
    },
    "2011": {
     "total_kt_co2e": 789.151,
     "population_thousands": 138.392,
     "per_capita_t_co2e": 5.7023,
     "sectors_kt_co2e": {
      "Agriculture": 72.4993,
      "Commercial": 157.2392,
      "Domestic": 289.5438,
      "Industry": 53.6593,
      "LULUCF": -26.5152,
      "Public Sector": 39.0342,
      "Transport": 131.6134,
      "Waste": 72.077
     },
     "gases_kt_co2e": {
      "CO2": 643.5299,
      "CH4": 121.6721,
      "N2O": 23.9492
     },
     "fuels_kt_co2e": {
      "Electricity": 276.3176,
      "Gas": 215.3981,
      "Transport fuel": 131.6134,
      "Livestock, waste & land": 100.5096,
      "Other fuels": 63.6616,
      "Large industrial sites": 1.6509
     },
     "gwp20": {
      "total_kt_co2e": 1032.4049,
      "per_capita_t_co2e": 7.46,
      "sectors_kt_co2e": {
       "Agriculture": 145.973,
       "Commercial": 166.2654,
       "Domestic": 308.0817,
       "Industry": 55.8623,
       "LULUCF": -25.9746,
       "Public Sector": 41.2975,
       "Transport": 133.2681,
       "Waste": 207.6315
      },
      "gases_kt_co2e": {
       "CO2": 643.5299,
       "CH4": 365.0163,
       "N2O": 23.8588
      },
      "fuels_kt_co2e": {
       "Electricity": 291.3484,
       "Gas": 229.0365,
       "Transport fuel": 133.2681,
       "Livestock, waste & land": 309.4815,
       "Other fuels": 67.5407,
       "Large industrial sites": 1.7299
      }
     }
    },
    "2012": {
     "total_kt_co2e": 840.6567,
     "population_thousands": 138.632,
     "per_capita_t_co2e": 6.0639,
     "sectors_kt_co2e": {
      "Agriculture": 73.4316,
      "Commercial": 169.5795,
      "Domestic": 315.389,
      "Industry": 51.7929,
      "LULUCF": -26.0262,
      "Public Sector": 41.4333,
      "Transport": 129.7827,
      "Waste": 85.2739
     },
     "gases_kt_co2e": {
      "CO2": 681.9502,
      "CH4": 134.7103,
      "N2O": 23.9961
     },
     "fuels_kt_co2e": {
      "Electricity": 303.4515,
      "Gas": 232.0252,
      "Transport fuel": 129.7827,
      "Livestock, waste & land": 112.7229,
      "Other fuels": 61.0499,
      "Large industrial sites": 1.6245
     },
     "gwp20": {
      "total_kt_co2e": 1109.9868,
      "per_capita_t_co2e": 8.0067,
      "sectors_kt_co2e": {
       "Agriculture": 144.8266,
       "Commercial": 178.8108,
       "Domestic": 335.1032,
       "Industry": 53.9419,
       "LULUCF": -25.4972,
       "Public Sector": 43.7764,
       "Transport": 131.1975,
       "Waste": 247.8276
      },
      "gases_kt_co2e": {
       "CO2": 681.9502,
       "CH4": 404.1309,
       "N2O": 23.9056
      },
      "fuels_kt_co2e": {
       "Electricity": 317.4576,
       "Gas": 248.2152,
       "Transport fuel": 131.1975,
       "Livestock, waste & land": 346.5798,
       "Other fuels": 64.8403,
       "Large industrial sites": 1.6963
      }
     }
    },
    "2013": {
     "total_kt_co2e": 819.3244,
     "population_thousands": 138.146,
     "per_capita_t_co2e": 5.9309,
     "sectors_kt_co2e": {
      "Agriculture": 70.5464,
      "Commercial": 153.3806,
      "Domestic": 302.3375,
      "Industry": 51.0371,
      "LULUCF": -27.0087,
      "Public Sector": 37.4727,
      "Transport": 127.0034,
      "Waste": 104.5554
     },
     "gases_kt_co2e": {
      "CO2": 645.7685,
      "CH4": 149.7445,
      "N2O": 23.8113
     },
     "fuels_kt_co2e": {
      "Electricity": 274.1728,
      "Gas": 223.4994,
      "Transport fuel": 127.0034,
      "Livestock, waste & land": 129.1368,
      "Other fuels": 63.5165,
      "Large industrial sites": 1.9955
     },
     "gwp20": {
      "total_kt_co2e": 1118.7234,
      "per_capita_t_co2e": 8.0981,
      "sectors_kt_co2e": {
       "Agriculture": 138.9997,
       "Commercial": 160.5992,
       "Domestic": 319.6375,
       "Industry": 52.7772,
       "LULUCF": -26.5182,
       "Public Sector": 39.3482,
       "Transport": 128.3602,
       "Waste": 305.5196
      },
      "gases_kt_co2e": {
       "CO2": 645.7685,
       "CH4": 449.2335,
       "N2O": 23.7215
      },
      "fuels_kt_co2e": {
       "Electricity": 284.6409,
       "Gas": 237.705,
       "Transport fuel": 128.3602,
       "Livestock, waste & land": 398.5098,
       "Other fuels": 67.4458,
       "Large industrial sites": 2.0618
      }
     }
    },
    "2014": {
     "total_kt_co2e": 767.2118,
     "population_thousands": 138.899,
     "per_capita_t_co2e": 5.5235,
     "sectors_kt_co2e": {
      "Agriculture": 66.4303,
      "Commercial": 139.6883,
      "Domestic": 259.1321,
      "Industry": 49.0498,
      "LULUCF": -27.0355,
      "Public Sector": 34.485,
      "Transport": 128.5602,
      "Waste": 116.9016
     },
     "gases_kt_co2e": {
      "CO2": 582.6318,
      "CH4": 160.5286,
      "N2O": 24.0515
     },
     "fuels_kt_co2e": {
      "Electricity": 239.3756,
      "Gas": 196.2056,
      "Transport fuel": 128.5602,
      "Livestock, waste & land": 140.6066,
      "Other fuels": 60.8003,
      "Large industrial sites": 1.6635
     },
     "gwp20": {
      "total_kt_co2e": 1088.1783,
      "per_capita_t_co2e": 7.8343,
      "sectors_kt_co2e": {
       "Agriculture": 132.6967,
       "Commercial": 147.1239,
       "Domestic": 275.4666,
       "Industry": 50.8622,
       "LULUCF": -26.516,
       "Public Sector": 36.4062,
       "Transport": 129.8721,
       "Waste": 342.2666
      },
      "gases_kt_co2e": {
       "CO2": 582.6318,
       "CH4": 481.5858,
       "N2O": 23.9607
      },
      "fuels_kt_co2e": {
       "Electricity": 250.382,
       "Gas": 209.3913,
       "Transport fuel": 129.8721,
       "Livestock, waste & land": 432.2519,
       "Other fuels": 64.553,
       "Large industrial sites": 1.728
      }
     }
    },
    "2015": {
     "total_kt_co2e": 736.8412,
     "population_thousands": 139.316,
     "per_capita_t_co2e": 5.289,
     "sectors_kt_co2e": {
      "Agriculture": 68.5997,
      "Commercial": 135.1969,
      "Domestic": 248.1075,
      "Industry": 46.3821,
      "LULUCF": -28.2571,
      "Public Sector": 33.2372,
      "Transport": 129.2054,
      "Waste": 104.3695
     },
     "gases_kt_co2e": {
      "CO2": 565.5171,
      "CH4": 147.356,
      "N2O": 23.9682
     },
     "fuels_kt_co2e": {
      "Electricity": 201.6815,
      "Gas": 214.6862,
      "Transport fuel": 129.2054,
      "Livestock, waste & land": 126.2524,
      "Other fuels": 63.4714,
      "Large industrial sites": 1.5443
     },
     "gwp20": {
      "total_kt_co2e": 1031.4626,
      "per_capita_t_co2e": 7.4038,
      "sectors_kt_co2e": {
       "Agriculture": 134.0658,
       "Commercial": 142.6074,
       "Domestic": 264.1767,
       "Industry": 48.1396,
       "LULUCF": -27.7583,
       "Public Sector": 35.1419,
       "Transport": 130.4789,
       "Waste": 304.6106
      },
      "gases_kt_co2e": {
       "CO2": 565.5171,
       "CH4": 442.0679,
       "N2O": 23.8777
      },
      "fuels_kt_co2e": {
       "Electricity": 211.5696,
       "Gas": 228.5314,
       "Transport fuel": 130.4789,
       "Livestock, waste & land": 391.9182,
       "Other fuels": 67.3859,
       "Large industrial sites": 1.5787
      }
     }
    },
    "2016": {
     "total_kt_co2e": 696.4751,
     "population_thousands": 139.65,
     "per_capita_t_co2e": 4.9873,
     "sectors_kt_co2e": {
      "Agriculture": 62.3517,
      "Commercial": 128.0103,
      "Domestic": 231.9237,
      "Industry": 39.6088,
      "LULUCF": -27.1339,
      "Public Sector": 31.4674,
      "Transport": 132.6518,
      "Waste": 97.5953
     },
     "gases_kt_co2e": {
      "CO2": 536.698,
      "CH4": 137.4917,
      "N2O": 22.2854
     },
     "fuels_kt_co2e": {
      "Electricity": 163.7647,
      "Gas": 222.0979,
      "Transport fuel": 132.6518,
      "Livestock, waste & land": 117.6352,
      "Other fuels": 58.8604,
      "Large industrial sites": 1.4651
     },
     "gwp20": {
      "total_kt_co2e": 971.3746,
      "per_capita_t_co2e": 6.9558,
      "sectors_kt_co2e": {
       "Agriculture": 124.5277,
       "Commercial": 134.8044,
       "Domestic": 246.3906,
       "Industry": 40.9556,
       "LULUCF": -26.5855,
       "Public Sector": 33.1617,
       "Transport": 133.9269,
       "Waste": 284.1932
      },
      "gases_kt_co2e": {
       "CO2": 536.698,
       "CH4": 412.4751,
       "N2O": 22.2013
      },
      "fuels_kt_co2e": {
       "Electricity": 171.9356,
       "Gas": 234.7145,
       "Transport fuel": 133.9269,
       "Livestock, waste & land": 366.5947,
       "Other fuels": 62.7139,
       "Large industrial sites": 1.4889
      }
     }
    },
    "2017": {
     "total_kt_co2e": 631.9174,
     "population_thousands": 141.277,
     "per_capita_t_co2e": 4.4729,
     "sectors_kt_co2e": {
      "Agriculture": 61.7885,
      "Commercial": 103.4269,
      "Domestic": 219.1481,
      "Industry": 38.9143,
      "LULUCF": -28.2394,
      "Public Sector": 31.799,
      "Transport": 133.2496,
      "Waste": 71.8304
     },
     "gases_kt_co2e": {
      "CO2": 499.4166,
      "CH4": 109.9441,
      "N2O": 22.5565
     },
     "fuels_kt_co2e": {
      "Electricity": 143.6199,
      "Gas": 211.2572,
      "Transport fuel": 133.2496,
      "Livestock, waste & land": 90.2592,
      "Other fuels": 52.0651,
      "Large industrial sites": 1.4662
     },
     "gwp20": {
      "total_kt_co2e": 851.7203,
      "per_capita_t_co2e": 6.0287,
      "sectors_kt_co2e": {
       "Agriculture": 122.7318,
       "Commercial": 108.93,
       "Domestic": 232.7629,
       "Industry": 40.4283,
       "LULUCF": -27.745,
       "Public Sector": 33.5077,
       "Transport": 134.6243,
       "Waste": 206.4803
      },
      "gases_kt_co2e": {
       "CO2": 499.4166,
       "CH4": 329.8324,
       "N2O": 22.4714
      },
      "fuels_kt_co2e": {
       "Electricity": 151.1013,
       "Gas": 222.4791,
       "Transport fuel": 134.6243,
       "Livestock, waste & land": 285.9492,
       "Other fuels": 56.0752,
       "Large industrial sites": 1.4912
      }
     }
    },
    "2018": {
     "total_kt_co2e": 628.7023,
     "population_thousands": 141.665,
     "per_capita_t_co2e": 4.438,
     "sectors_kt_co2e": {
      "Agriculture": 57.8214,
      "Commercial": 117.3261,
      "Domestic": 212.505,
      "Industry": 28.9532,
      "LULUCF": -27.9346,
      "Public Sector": 29.1999,
      "Transport": 130.3678,
      "Waste": 80.4635
     },
     "gases_kt_co2e": {
      "CO2": 487.9117,
      "CH4": 117.8532,
      "N2O": 22.9375
     },
     "fuels_kt_co2e": {
      "Electricity": 131.9132,
      "Gas": 211.9099,
      "Transport fuel": 130.3678,
      "Livestock, waste & land": 98.8783,
      "Other fuels": 54.1666,
      "Large industrial sites": 1.4664
     },
     "gwp20": {
      "total_kt_co2e": 864.3221,
      "per_capita_t_co2e": 6.1012,
      "sectors_kt_co2e": {
       "Agriculture": 117.2913,
       "Commercial": 123.4706,
       "Domestic": 225.9403,
       "Industry": 30.0083,
       "LULUCF": -27.4207,
       "Public Sector": 30.7143,
       "Transport": 131.8306,
       "Waste": 232.4874
      },
      "gases_kt_co2e": {
       "CO2": 487.9117,
       "CH4": 353.5595,
       "N2O": 22.8509
      },
      "fuels_kt_co2e": {
       "Electricity": 139.005,
       "Gas": 222.9852,
       "Transport fuel": 131.8306,
       "Livestock, waste & land": 310.5508,
       "Other fuels": 58.4579,
       "Large industrial sites": 1.4926
      }
     }
    },
    "2019": {
     "total_kt_co2e": 615.9027,
     "population_thousands": 141.764,
     "per_capita_t_co2e": 4.3446,
     "sectors_kt_co2e": {
      "Agriculture": 57.9739,
      "Commercial": 84.9234,
      "Domestic": 202.1664,
      "Industry": 43.5229,
      "LULUCF": -28.5596,
      "Public Sector": 28.5315,
      "Transport": 125.9364,
      "Waste": 101.4078
     },
     "gases_kt_co2e": {
      "CO2": 454.1278,
      "CH4": 138.5283,
      "N2O": 23.2466
     },
     "fuels_kt_co2e": {
      "Electricity": 116.9888,
      "Gas": 201.212,
      "Transport fuel": 125.9364,
      "Livestock, waste & land": 119.8154,
      "Other fuels": 50.4815,
      "Large industrial sites": 1.4685
     },
     "gwp20": {
      "total_kt_co2e": 892.8713,
      "per_capita_t_co2e": 6.2983,
      "sectors_kt_co2e": {
       "Agriculture": 117.4055,
       "Commercial": 89.7312,
       "Domestic": 215.6498,
       "Industry": 45.4665,
       "LULUCF": -28.0594,
       "Public Sector": 30.0721,
       "Transport": 127.2688,
       "Waste": 295.3368
      },
      "gases_kt_co2e": {
       "CO2": 454.1278,
       "CH4": 415.5848,
       "N2O": 23.1589
      },
      "fuels_kt_co2e": {
       "Electricity": 124.0584,
       "Gas": 211.7389,
       "Transport fuel": 127.2688,
       "Livestock, waste & land": 373.3773,
       "Other fuels": 54.9343,
       "Large industrial sites": 1.4937
      }
     }
    },
    "2020": {
     "total_kt_co2e": 539.4833,
     "population_thousands": 140.915,
     "per_capita_t_co2e": 3.8284,
     "sectors_kt_co2e": {
      "Agriculture": 53.6527,
      "Commercial": 75.8551,
      "Domestic": 200.1481,
      "Industry": 41.2522,
      "LULUCF": -28.5959,
      "Public Sector": 26.9457,
      "Transport": 101.9113,
      "Waste": 68.3141
     },
     "gases_kt_co2e": {
      "CO2": 415.8108,
      "CH4": 102.4956,
      "N2O": 21.1769
     },
     "fuels_kt_co2e": {
      "Electricity": 99.83,
      "Gas": 202.5131,
      "Transport fuel": 101.9113,
      "Livestock, waste & land": 82.6602,
      "Other fuels": 51.0865,
      "Large industrial sites": 1.482
     },
     "gwp20": {
      "total_kt_co2e": 744.3946,
      "per_capita_t_co2e": 5.2826,
      "sectors_kt_co2e": {
       "Agriculture": 108.8662,
       "Commercial": 80.0003,
       "Domestic": 213.2939,
       "Industry": 43.0253,
       "LULUCF": -28.143,
       "Public Sector": 28.3447,
       "Transport": 102.9616,
       "Waste": 196.0456
      },
      "gases_kt_co2e": {
       "CO2": 415.8108,
       "CH4": 307.4868,
       "N2O": 21.097
      },
      "fuels_kt_co2e": {
       "Electricity": 106.0029,
       "Gas": 212.5353,
       "Transport fuel": 102.9616,
       "Livestock, waste & land": 265.7772,
       "Other fuels": 55.6107,
       "Large industrial sites": 1.507
      }
     }
    },
    "2021": {
     "total_kt_co2e": 548.3907,
     "population_thousands": 140.885,
     "per_capita_t_co2e": 3.8925,
     "sectors_kt_co2e": {
      "Agriculture": 51.5764,
      "Commercial": 91.8242,
      "Domestic": 200.8216,
      "Industry": 46.3063,
      "LULUCF": -27.7715,
      "Public Sector": 28.5567,
      "Transport": 108.7136,
      "Waste": 48.3634
     },
     "gases_kt_co2e": {
      "CO2": 447.6237,
      "CH4": 79.6091,
      "N2O": 21.1578
     },
     "fuels_kt_co2e": {
      "Electricity": 108.8169,
      "Gas": 216.8123,
      "Transport fuel": 108.7136,
      "Livestock, waste & land": 60.8112,
      "Other fuels": 51.7689,
      "Large industrial sites": 1.4678
     },
     "gwp20": {
      "total_kt_co2e": 707.529,
      "per_capita_t_co2e": 5.022,
      "sectors_kt_co2e": {
       "Agriculture": 101.3546,
       "Commercial": 96.4421,
       "Domestic": 213.2213,
       "Industry": 48.1527,
       "LULUCF": -27.2666,
       "Public Sector": 29.9181,
       "Transport": 109.6245,
       "Waste": 136.0823
      },
      "gases_kt_co2e": {
       "CO2": 447.6237,
       "CH4": 238.8273,
       "N2O": 21.0779
      },
      "fuels_kt_co2e": {
       "Electricity": 115.0508,
       "Gas": 226.4042,
       "Transport fuel": 109.6245,
       "Livestock, waste & land": 198.5423,
       "Other fuels": 56.4172,
       "Large industrial sites": 1.49
      }
     }
    },
    "2022": {
     "total_kt_co2e": 494.5286,
     "population_thousands": 140.756,
     "per_capita_t_co2e": 3.5134,
     "sectors_kt_co2e": {
      "Agriculture": 64.4646,
      "Commercial": 74.6733,
      "Domestic": 170.9546,
      "Industry": 34.6168,
      "LULUCF": -27.0438,
      "Public Sector": 27.4765,
      "Transport": 111.6119,
      "Waste": 37.7747
     },
     "gases_kt_co2e": {
      "CO2": 408.1816,
      "CH4": 66.5993,
      "N2O": 19.7478
     },
     "fuels_kt_co2e": {
      "Electricity": 102.7963,
      "Gas": 184.799,
      "Transport fuel": 111.6119,
      "Livestock, waste & land": 48.1899,
      "Other fuels": 45.6764,
      "Large industrial sites": 1.4552
     },
     "gwp20": {
      "total_kt_co2e": 627.6527,
      "per_capita_t_co2e": 4.4592,
      "sectors_kt_co2e": {
       "Agriculture": 111.8701,
       "Commercial": 78.5287,
       "Domestic": 182.1396,
       "Industry": 36.0196,
       "LULUCF": -26.5088,
       "Public Sector": 28.8279,
       "Transport": 112.4317,
       "Waste": 104.3439
      },
      "gases_kt_co2e": {
       "CO2": 408.1816,
       "CH4": 199.7978,
       "N2O": 19.6733
      },
      "fuels_kt_co2e": {
       "Electricity": 108.6451,
       "Gas": 193.3045,
       "Transport fuel": 112.4317,
       "Livestock, waste & land": 161.6468,
       "Other fuels": 50.1491,
       "Large industrial sites": 1.4756
      }
     }
    },
    "2023": {
     "total_kt_co2e": 466.0708,
     "population_thousands": 141.281,
     "per_capita_t_co2e": 3.2989,
     "sectors_kt_co2e": {
      "Agriculture": 62.0729,
      "Commercial": 66.262,
      "Domestic": 158.4377,
      "Industry": 31.7505,
      "LULUCF": -28.2735,
      "Public Sector": 24.7653,
      "Transport": 110.5021,
      "Waste": 40.5538
     },
     "gases_kt_co2e": {
      "CO2": 378.525,
      "CH4": 68.3567,
      "N2O": 19.1891
     },
     "fuels_kt_co2e": {
      "Electricity": 87.3057,
      "Gas": 171.8639,
      "Transport fuel": 110.5021,
      "Livestock, waste & land": 49.2117,
      "Other fuels": 45.7337,
      "Large industrial sites": 1.4537
     },
     "gwp20": {
      "total_kt_co2e": 602.7118,
      "per_capita_t_co2e": 4.266,
      "sectors_kt_co2e": {
       "Agriculture": 109.3195,
       "Commercial": 69.7119,
       "Domestic": 168.7102,
       "Industry": 33.0902,
       "LULUCF": -27.8116,
       "Public Sector": 25.9841,
       "Transport": 111.3061,
       "Waste": 112.4014
      },
      "gases_kt_co2e": {
       "CO2": 378.525,
       "CH4": 205.0701,
       "N2O": 19.1167
      },
      "fuels_kt_co2e": {
       "Electricity": 92.5011,
       "Gas": 179.6508,
       "Transport fuel": 111.3061,
       "Livestock, waste & land": 167.8872,
       "Other fuels": 49.8927,
       "Large industrial sites": 1.4739
      }
     }
    },
    "2024": {
     "total_kt_co2e": 458.0861,
     "population_thousands": 141.66,
     "per_capita_t_co2e": 3.2337,
     "sectors_kt_co2e": {
      "Agriculture": 70.1221,
      "Commercial": 56.5234,
      "Domestic": 157.9042,
      "Industry": 29.5701,
      "LULUCF": -28.0384,
      "Public Sector": 24.9758,
      "Transport": 109.7348,
      "Waste": 37.2941
     },
     "gases_kt_co2e": {
      "CO2": 376.1275,
      "CH4": 63.4949,
      "N2O": 18.4638
     },
     "fuels_kt_co2e": {
      "Electricity": 72.1891,
      "Gas": 182.6624,
      "Transport fuel": 109.7348,
      "Livestock, waste & land": 43.3533,
      "Other fuels": 48.7003,
      "Large industrial sites": 1.4463
     },
     "gwp20": {
      "total_kt_co2e": 585.0064,
      "per_capita_t_co2e": 4.1297,
      "sectors_kt_co2e": {
       "Agriculture": 114.5742,
       "Commercial": 59.6514,
       "Domestic": 168.2184,
       "Industry": 31.0205,
       "LULUCF": -27.58,
       "Public Sector": 26.2143,
       "Transport": 110.5158,
       "Waste": 102.3918
      },
      "gases_kt_co2e": {
       "CO2": 376.1275,
       "CH4": 190.4846,
       "N2O": 18.3941
      },
      "fuels_kt_co2e": {
       "Electricity": 76.9759,
       "Gas": 190.7993,
       "Transport fuel": 110.5158,
       "Livestock, waste & land": 152.0229,
       "Other fuels": 53.2262,
       "Large industrial sites": 1.4661
      }
     }
    }
   }
  },
  "portsmouth": {
   "name": "Portsmouth",
   "las": [
    "Portsmouth"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 1409.1818,
     "population_thousands": 196.318,
     "per_capita_t_co2e": 7.1781,
     "sectors_kt_co2e": {
      "Agriculture": 1.9903,
      "Commercial": 285.6456,
      "Domestic": 428.833,
      "Industry": 138.4615,
      "LULUCF": 3.1505,
      "Public Sector": 147.7552,
      "Transport": 342.4354,
      "Waste": 60.9103
     },
     "gases_kt_co2e": {
      "CO2": 1305.312,
      "CH4": 93.2008,
      "N2O": 10.669
     },
     "fuels_kt_co2e": {
      "Electricity": 582.863,
      "Gas": 336.7318,
      "Transport fuel": 342.4354,
      "Livestock, waste & land": 65.1976,
      "Other fuels": 79.9813,
      "Large industrial sites": 1.9727
     },
     "gwp20": {
      "total_kt_co2e": 1595.5431,
      "per_capita_t_co2e": 8.1273,
      "sectors_kt_co2e": {
       "Agriculture": 3.3942,
       "Commercial": 302.8106,
       "Domestic": 457.296,
       "Industry": 145.0057,
       "LULUCF": 3.1604,
       "Public Sector": 156.3949,
       "Transport": 347.4292,
       "Waste": 180.0521
      },
      "gases_kt_co2e": {
       "CO2": 1305.312,
       "CH4": 279.6025,
       "N2O": 10.6287
      },
      "fuels_kt_co2e": {
       "Electricity": 618.4751,
       "Gas": 357.5123,
       "Transport fuel": 347.4292,
       "Livestock, waste & land": 185.7313,
       "Other fuels": 84.0919,
       "Large industrial sites": 2.3034
      }
     }
    },
    "2006": {
     "total_kt_co2e": 1381.6693,
     "population_thousands": 195.964,
     "per_capita_t_co2e": 7.0506,
     "sectors_kt_co2e": {
      "Agriculture": 3.5625,
      "Commercial": 285.331,
      "Domestic": 416.2597,
      "Industry": 132.5368,
      "LULUCF": 3.0799,
      "Public Sector": 144.6313,
      "Transport": 335.888,
      "Waste": 60.3801
     },
     "gases_kt_co2e": {
      "CO2": 1279.7084,
      "CH4": 91.12,
      "N2O": 10.841
     },
     "fuels_kt_co2e": {
      "Electricity": 592.3575,
      "Gas": 312.4212,
      "Transport fuel": 335.888,
      "Livestock, waste & land": 66.1857,
      "Other fuels": 73.0305,
      "Large industrial sites": 1.7865
     },
     "gwp20": {
      "total_kt_co2e": 1563.8687,
      "per_capita_t_co2e": 7.9804,
      "sectors_kt_co2e": {
       "Agriculture": 7.7156,
       "Commercial": 300.8619,
       "Domestic": 442.5275,
       "Industry": 138.5548,
       "LULUCF": 3.09,
       "Public Sector": 152.3863,
       "Transport": 340.4514,
       "Waste": 178.2812
      },
      "gases_kt_co2e": {
       "CO2": 1279.7084,
       "CH4": 273.3601,
       "N2O": 10.8001
      },
      "fuels_kt_co2e": {
       "Electricity": 624.4208,
       "Gas": 331.703,
       "Transport fuel": 340.4514,
       "Livestock, waste & land": 188.2299,
       "Other fuels": 76.9149,
       "Large industrial sites": 2.1485
      }
     }
    },
    "2007": {
     "total_kt_co2e": 1315.9587,
     "population_thousands": 194.907,
     "per_capita_t_co2e": 6.7517,
     "sectors_kt_co2e": {
      "Agriculture": 3.758,
      "Commercial": 266.9947,
      "Domestic": 396.7302,
      "Industry": 128.4991,
      "LULUCF": 2.9068,
      "Public Sector": 134.214,
      "Transport": 331.2533,
      "Waste": 51.6026
     },
     "gases_kt_co2e": {
      "CO2": 1225.5063,
      "CH4": 79.8996,
      "N2O": 10.5527
     },
     "fuels_kt_co2e": {
      "Electricity": 563.1227,
      "Gas": 289.5135,
      "Transport fuel": 331.2533,
      "Livestock, waste & land": 57.5399,
      "Other fuels": 71.4033,
      "Large industrial sites": 3.1258
     },
     "gwp20": {
      "total_kt_co2e": 1475.7178,
      "per_capita_t_co2e": 7.5714,
      "sectors_kt_co2e": {
       "Agriculture": 8.4999,
       "Commercial": 280.9262,
       "Domestic": 420.8759,
       "Industry": 133.9238,
       "LULUCF": 2.9175,
       "Public Sector": 141.1593,
       "Transport": 335.6684,
       "Waste": 151.7468
      },
      "gases_kt_co2e": {
       "CO2": 1225.5063,
       "CH4": 239.6987,
       "N2O": 10.5128
      },
      "fuels_kt_co2e": {
       "Electricity": 592.2438,
       "Gas": 307.0292,
       "Transport fuel": 335.6684,
       "Livestock, waste & land": 162.4187,
       "Other fuels": 74.8439,
       "Large industrial sites": 3.5137
      }
     }
    },
    "2008": {
     "total_kt_co2e": 1276.6932,
     "population_thousands": 196.036,
     "per_capita_t_co2e": 6.5125,
     "sectors_kt_co2e": {
      "Agriculture": 2.5153,
      "Commercial": 276.1571,
      "Domestic": 404.0348,
      "Industry": 122.9888,
      "LULUCF": 2.8594,
      "Public Sector": 138.4608,
      "Transport": 312.6596,
      "Waste": 17.0174
     },
     "gases_kt_co2e": {
      "CO2": 1222.3957,
      "CH4": 44.4726,
      "N2O": 9.825
     },
     "fuels_kt_co2e": {
      "Electricity": 577.915,
      "Gas": 298.2271,
      "Transport fuel": 312.6596,
      "Livestock, waste & land": 21.5864,
      "Other fuels": 62.1791,
      "Large industrial sites": 4.1261
     },
     "gwp20": {
      "total_kt_co2e": 1365.6015,
      "per_capita_t_co2e": 6.9661,
      "sectors_kt_co2e": {
       "Agriculture": 4.9591,
       "Commercial": 290.5368,
       "Domestic": 427.7835,
       "Industry": 129.1517,
       "LULUCF": 2.8691,
       "Public Sector": 145.638,
       "Transport": 316.4467,
       "Waste": 48.2166
      },
      "gases_kt_co2e": {
       "CO2": 1222.3957,
       "CH4": 133.4178,
       "N2O": 9.788
      },
      "fuels_kt_co2e": {
       "Electricity": 608.1066,
       "Gas": 315.0539,
       "Transport fuel": 316.4467,
       "Livestock, waste & land": 55.2203,
       "Other fuels": 65.6056,
       "Large industrial sites": 5.1682
      }
     }
    },
    "2009": {
     "total_kt_co2e": 1199.0147,
     "population_thousands": 198.983,
     "per_capita_t_co2e": 6.0257,
     "sectors_kt_co2e": {
      "Agriculture": 2.457,
      "Commercial": 248.4365,
      "Domestic": 365.3443,
      "Industry": 111.6959,
      "LULUCF": 2.709,
      "Public Sector": 124.3697,
      "Transport": 308.1804,
      "Waste": 35.8219
     },
     "gases_kt_co2e": {
      "CO2": 1126.8133,
      "CH4": 62.5908,
      "N2O": 9.6107
     },
     "fuels_kt_co2e": {
      "Electricity": 515.1714,
      "Gas": 275.8634,
      "Transport fuel": 308.1804,
      "Livestock, waste & land": 40.2339,
      "Other fuels": 56.0496,
      "Large industrial sites": 3.5161
     },
     "gwp20": {
      "total_kt_co2e": 1324.1602,
      "per_capita_t_co2e": 6.6546,
      "sectors_kt_co2e": {
       "Agriculture": 4.8849,
       "Commercial": 262.6415,
       "Domestic": 388.3046,
       "Industry": 117.6965,
       "LULUCF": 2.7183,
       "Public Sector": 131.4836,
       "Transport": 312.0897,
       "Waste": 104.3411
      },
      "gases_kt_co2e": {
       "CO2": 1126.8133,
       "CH4": 187.7724,
       "N2O": 9.5744
      },
      "fuels_kt_co2e": {
       "Electricity": 545.1512,
       "Gas": 291.8099,
       "Transport fuel": 312.0897,
       "Livestock, waste & land": 111.1713,
       "Other fuels": 59.5144,
       "Large industrial sites": 4.4236
      }
     }
    },
    "2010": {
     "total_kt_co2e": 1259.4014,
     "population_thousands": 202.7,
     "per_capita_t_co2e": 6.2131,
     "sectors_kt_co2e": {
      "Agriculture": 3.8119,
      "Commercial": 258.274,
      "Domestic": 390.9161,
      "Industry": 125.9876,
      "LULUCF": 2.619,
      "Public Sector": 130.7462,
      "Transport": 305.9236,
      "Waste": 41.123
     },
     "gases_kt_co2e": {
      "CO2": 1180.6178,
      "CH4": 68.7041,
      "N2O": 10.0794
     },
     "fuels_kt_co2e": {
      "Electricity": 529.0424,
      "Gas": 307.7344,
      "Transport fuel": 305.9236,
      "Livestock, waste & land": 46.8088,
      "Other fuels": 67.342,
      "Large industrial sites": 2.5502
     },
     "gwp20": {
      "total_kt_co2e": 1396.7715,
      "per_capita_t_co2e": 6.8908,
      "sectors_kt_co2e": {
       "Agriculture": 8.6534,
       "Commercial": 272.1008,
       "Domestic": 414.6271,
       "Industry": 131.9156,
       "LULUCF": 2.6284,
       "Public Sector": 137.8018,
       "Transport": 309.4193,
       "Waste": 119.6251
      },
      "gases_kt_co2e": {
       "CO2": 1180.6178,
       "CH4": 206.1123,
       "N2O": 10.0414
      },
      "fuels_kt_co2e": {
       "Electricity": 557.4198,
       "Gas": 325.3838,
       "Transport fuel": 309.4193,
       "Livestock, waste & land": 130.1434,
       "Other fuels": 71.2689,
       "Large industrial sites": 3.1362
      }
     }
    },
    "2011": {
     "total_kt_co2e": 1182.6383,
     "population_thousands": 205.433,
     "per_capita_t_co2e": 5.7568,
     "sectors_kt_co2e": {
      "Agriculture": 3.3228,
      "Commercial": 245.1836,
      "Domestic": 341.1802,
      "Industry": 119.4358,
      "LULUCF": 2.4858,
      "Public Sector": 122.3238,
      "Transport": 299.0471,
      "Waste": 49.6592
     },
     "gases_kt_co2e": {
      "CO2": 1096.7556,
      "CH4": 75.5154,
      "N2O": 10.3674
     },
     "fuels_kt_co2e": {
      "Electricity": 515.7955,
      "Gas": 246.0527,
      "Transport fuel": 299.0471,
      "Livestock, waste & land": 54.8164,
      "Other fuels": 64.2023,
      "Large industrial sites": 2.7244
     },
     "gwp20": {
      "total_kt_co2e": 1333.63,
      "per_capita_t_co2e": 6.4918,
      "sectors_kt_co2e": {
       "Agriculture": 7.4576,
       "Commercial": 258.7138,
       "Domestic": 363.0312,
       "Industry": 125.161,
       "LULUCF": 2.4952,
       "Public Sector": 129.1109,
       "Transport": 302.8445,
       "Waste": 144.8158
      },
      "gases_kt_co2e": {
       "CO2": 1096.7556,
       "CH4": 226.5462,
       "N2O": 10.3283
      },
      "fuels_kt_co2e": {
       "Electricity": 543.8531,
       "Gas": 261.632,
       "Transport fuel": 302.8445,
       "Livestock, waste & land": 154.0995,
       "Other fuels": 67.9041,
       "Large industrial sites": 3.2969
      }
     }
    },
    "2012": {
     "total_kt_co2e": 1233.7565,
     "population_thousands": 205.729,
     "per_capita_t_co2e": 5.997,
     "sectors_kt_co2e": {
      "Agriculture": 3.1916,
      "Commercial": 260.4558,
      "Domestic": 367.9152,
      "Industry": 117.7275,
      "LULUCF": 2.4211,
      "Public Sector": 129.111,
      "Transport": 302.4295,
      "Waste": 50.5048
     },
     "gases_kt_co2e": {
      "CO2": 1146.3516,
      "CH4": 75.986,
      "N2O": 11.4188
     },
     "fuels_kt_co2e": {
      "Electricity": 547.7488,
      "Gas": 268.1411,
      "Transport fuel": 302.4295,
      "Livestock, waste & land": 55.3811,
      "Other fuels": 56.7802,
      "Large industrial sites": 3.2756
     },
     "gwp20": {
      "total_kt_co2e": 1385.6851,
      "per_capita_t_co2e": 6.7355,
      "sectors_kt_co2e": {
       "Agriculture": 6.9649,
       "Commercial": 273.2844,
       "Domestic": 391.0351,
       "Industry": 123.2612,
       "LULUCF": 2.4305,
       "Public Sector": 135.6497,
       "Transport": 305.7711,
       "Waste": 147.2882
      },
      "gases_kt_co2e": {
       "CO2": 1146.3516,
       "CH4": 227.9579,
       "N2O": 11.3757
      },
      "fuels_kt_co2e": {
       "Electricity": 573.0306,
       "Gas": 286.8512,
       "Transport fuel": 305.7711,
       "Livestock, waste & land": 155.9303,
       "Other fuels": 60.1792,
       "Large industrial sites": 3.9228
      }
     }
    },
    "2013": {
     "total_kt_co2e": 1166.7851,
     "population_thousands": 205.905,
     "per_capita_t_co2e": 5.6666,
     "sectors_kt_co2e": {
      "Agriculture": 3.0505,
      "Commercial": 244.2396,
      "Domestic": 354.3505,
      "Industry": 121.8504,
      "LULUCF": 2.3347,
      "Public Sector": 122.2543,
      "Transport": 295.5803,
      "Waste": 23.1248
     },
     "gases_kt_co2e": {
      "CO2": 1110.7446,
      "CH4": 44.6199,
      "N2O": 11.4206
     },
     "fuels_kt_co2e": {
      "Electricity": 500.4197,
      "Gas": 275.2226,
      "Transport fuel": 295.5803,
      "Livestock, waste & land": 27.8149,
      "Other fuels": 62.3236,
      "Large industrial sites": 5.424
     },
     "gwp20": {
      "total_kt_co2e": 1255.9818,
      "per_capita_t_co2e": 6.0998,
      "sectors_kt_co2e": {
       "Agriculture": 6.7347,
       "Commercial": 254.527,
       "Domestic": 374.5326,
       "Industry": 126.5047,
       "LULUCF": 2.344,
       "Public Sector": 127.6978,
       "Transport": 298.7795,
       "Waste": 64.8615
      },
      "gases_kt_co2e": {
       "CO2": 1110.7446,
       "CH4": 133.8596,
       "N2O": 11.3775
      },
      "fuels_kt_co2e": {
       "Electricity": 519.5261,
       "Gas": 292.7157,
       "Transport fuel": 298.7795,
       "Livestock, waste & land": 73.2305,
       "Other fuels": 65.8804,
       "Large industrial sites": 5.8495
      }
     }
    },
    "2014": {
     "total_kt_co2e": 1045.9833,
     "population_thousands": 206.2,
     "per_capita_t_co2e": 5.0727,
     "sectors_kt_co2e": {
      "Agriculture": 2.919,
      "Commercial": 205.3849,
      "Domestic": 301.9555,
      "Industry": 109.5507,
      "LULUCF": 2.3347,
      "Public Sector": 103.786,
      "Transport": 294.3316,
      "Waste": 25.7209
     },
     "gases_kt_co2e": {
      "CO2": 988.5202,
      "CH4": 46.0577,
      "N2O": 11.4054
     },
     "fuels_kt_co2e": {
      "Electricity": 419.9229,
      "Gas": 230.7713,
      "Transport fuel": 294.3316,
      "Livestock, waste & land": 30.4329,
      "Other fuels": 67.1964,
      "Large industrial sites": 3.3281
     },
     "gwp20": {
      "total_kt_co2e": 1138.0555,
      "per_capita_t_co2e": 5.5192,
      "sectors_kt_co2e": {
       "Agriculture": 6.6351,
       "Commercial": 215.4084,
       "Domestic": 320.84,
       "Industry": 114.2092,
       "LULUCF": 2.3442,
       "Public Sector": 109.0595,
       "Transport": 297.3818,
       "Waste": 72.1773
      },
      "gases_kt_co2e": {
       "CO2": 988.5202,
       "CH4": 138.1732,
       "N2O": 11.3623
      },
      "fuels_kt_co2e": {
       "Electricity": 439.2306,
       "Gas": 246.2798,
       "Transport fuel": 297.3818,
       "Livestock, waste & land": 80.6017,
       "Other fuels": 70.784,
       "Large industrial sites": 3.7776
      }
     }
    },
    "2015": {
     "total_kt_co2e": 989.5756,
     "population_thousands": 207.873,
     "per_capita_t_co2e": 4.7605,
     "sectors_kt_co2e": {
      "Agriculture": 2.7064,
      "Commercial": 178.3661,
      "Domestic": 287.1825,
      "Industry": 102.5361,
      "LULUCF": 2.2003,
      "Public Sector": 89.5395,
      "Transport": 294.9463,
      "Waste": 32.0984
     },
     "gases_kt_co2e": {
      "CO2": 927.2054,
      "CH4": 50.9227,
      "N2O": 11.4476
     },
     "fuels_kt_co2e": {
      "Electricity": 349.452,
      "Gas": 241.892,
      "Transport fuel": 294.9463,
      "Livestock, waste & land": 36.38,
      "Other fuels": 64.4965,
      "Large industrial sites": 2.4089
     },
     "gwp20": {
      "total_kt_co2e": 1091.3778,
      "per_capita_t_co2e": 5.2502,
      "sectors_kt_co2e": {
       "Agriculture": 5.9132,
       "Commercial": 187.523,
       "Domestic": 305.5248,
       "Industry": 106.6953,
       "LULUCF": 2.2098,
       "Public Sector": 94.2957,
       "Transport": 297.9013,
       "Waste": 91.3147
      },
      "gases_kt_co2e": {
       "CO2": 927.2054,
       "CH4": 152.768,
       "N2O": 11.4044
      },
      "fuels_kt_co2e": {
       "Electricity": 366.5851,
       "Gas": 257.4917,
       "Transport fuel": 297.9013,
       "Livestock, waste & land": 98.799,
       "Other fuels": 68.0458,
       "Large industrial sites": 2.5547
      }
     }
    },
    "2016": {
     "total_kt_co2e": 939.9217,
     "population_thousands": 209.951,
     "per_capita_t_co2e": 4.4769,
     "sectors_kt_co2e": {
      "Agriculture": 2.4478,
      "Commercial": 149.2931,
      "Domestic": 269.3196,
      "Industry": 92.673,
      "LULUCF": 2.1424,
      "Public Sector": 76.2028,
      "Transport": 302.2942,
      "Waste": 45.5488
     },
     "gases_kt_co2e": {
      "CO2": 867.1518,
      "CH4": 61.7006,
      "N2O": 11.0694
     },
     "fuels_kt_co2e": {
      "Electricity": 276.3978,
      "Gas": 249.9275,
      "Transport fuel": 302.2942,
      "Livestock, waste & land": 49.6001,
      "Other fuels": 59.5606,
      "Large industrial sites": 2.1416
     },
     "gwp20": {
      "total_kt_co2e": 1063.2812,
      "per_capita_t_co2e": 5.0644,
      "sectors_kt_co2e": {
       "Agriculture": 5.3439,
       "Commercial": 156.9663,
       "Domestic": 285.6669,
       "Industry": 96.2533,
       "LULUCF": 2.152,
       "Public Sector": 80.1607,
       "Transport": 305.2517,
       "Waste": 131.4864
      },
      "gases_kt_co2e": {
       "CO2": 867.1518,
       "CH4": 185.1017,
       "N2O": 11.0276
      },
      "fuels_kt_co2e": {
       "Electricity": 290.1884,
       "Gas": 264.1249,
       "Transport fuel": 305.2517,
       "Livestock, waste & land": 138.4323,
       "Other fuels": 62.941,
       "Large industrial sites": 2.3429
      }
     }
    },
    "2017": {
     "total_kt_co2e": 892.6405,
     "population_thousands": 210.965,
     "per_capita_t_co2e": 4.2312,
     "sectors_kt_co2e": {
      "Agriculture": 2.363,
      "Commercial": 127.604,
      "Domestic": 254.369,
      "Industry": 76.0542,
      "LULUCF": 2.1629,
      "Public Sector": 71.2421,
      "Transport": 300.3045,
      "Waste": 58.5408
     },
     "gases_kt_co2e": {
      "CO2": 808.361,
      "CH4": 73.2247,
      "N2O": 11.0547
     },
     "fuels_kt_co2e": {
      "Electricity": 233.5995,
      "Gas": 246.2137,
      "Transport fuel": 300.3045,
      "Livestock, waste & land": 62.5334,
      "Other fuels": 47.7688,
      "Large industrial sites": 2.2206
     },
     "gwp20": {
      "total_kt_co2e": 1039.0482,
      "per_capita_t_co2e": 4.9252,
      "sectors_kt_co2e": {
       "Agriculture": 5.0966,
       "Commercial": 134.439,
       "Domestic": 269.5097,
       "Industry": 79.3646,
       "LULUCF": 2.1725,
       "Public Sector": 75.0798,
       "Transport": 303.4546,
       "Waste": 169.9314
      },
      "gases_kt_co2e": {
       "CO2": 808.361,
       "CH4": 219.6742,
       "N2O": 11.0129
      },
      "fuels_kt_co2e": {
       "Electricity": 245.7682,
       "Gas": 259.2924,
       "Transport fuel": 303.4546,
       "Livestock, waste & land": 176.6539,
       "Other fuels": 51.4103,
       "Large industrial sites": 2.4687
      }
     }
    },
    "2018": {
     "total_kt_co2e": 866.5924,
     "population_thousands": 211.215,
     "per_capita_t_co2e": 4.1029,
     "sectors_kt_co2e": {
      "Agriculture": 2.1926,
      "Commercial": 136.6052,
      "Domestic": 246.376,
      "Industry": 74.6255,
      "LULUCF": 2.1475,
      "Public Sector": 66.1101,
      "Transport": 285.7347,
      "Waste": 52.8008
     },
     "gases_kt_co2e": {
      "CO2": 787.9965,
      "CH4": 67.4264,
      "N2O": 11.1694
     },
     "fuels_kt_co2e": {
      "Electricity": 220.2149,
      "Gas": 245.8847,
      "Transport fuel": 285.7347,
      "Livestock, waste & land": 56.6973,
      "Other fuels": 55.4389,
      "Large industrial sites": 2.6219
     },
     "gwp20": {
      "total_kt_co2e": 1001.403,
      "per_capita_t_co2e": 4.7412,
      "sectors_kt_co2e": {
       "Agriculture": 4.803,
       "Commercial": 143.9043,
       "Domestic": 261.236,
       "Industry": 78.0348,
       "LULUCF": 2.1572,
       "Public Sector": 69.516,
       "Transport": 288.9984,
       "Waste": 152.7533
      },
      "gases_kt_co2e": {
       "CO2": 787.9965,
       "CH4": 202.2793,
       "N2O": 11.1273
      },
      "fuels_kt_co2e": {
       "Electricity": 232.0537,
       "Gas": 258.7357,
       "Transport fuel": 288.9984,
       "Livestock, waste & land": 159.2581,
       "Other fuels": 59.548,
       "Large industrial sites": 2.8092
      }
     }
    },
    "2019": {
     "total_kt_co2e": 803.5672,
     "population_thousands": 210.412,
     "per_capita_t_co2e": 3.819,
     "sectors_kt_co2e": {
      "Agriculture": 1.9445,
      "Commercial": 127.0707,
      "Domestic": 234.4509,
      "Industry": 73.6591,
      "LULUCF": 2.2253,
      "Public Sector": 51.7845,
      "Transport": 278.2098,
      "Waste": 34.2224
     },
     "gases_kt_co2e": {
      "CO2": 744.1095,
      "CH4": 48.4604,
      "N2O": 10.9973
     },
     "fuels_kt_co2e": {
      "Electricity": 192.9113,
      "Gas": 240.0766,
      "Transport fuel": 278.2098,
      "Livestock, waste & land": 37.9722,
      "Other fuels": 50.393,
      "Large industrial sites": 4.0043
     },
     "gwp20": {
      "total_kt_co2e": 900.4465,
      "per_capita_t_co2e": 4.2794,
      "sectors_kt_co2e": {
       "Agriculture": 4.157,
       "Commercial": 134.4738,
       "Domestic": 249.3124,
       "Industry": 77.2665,
       "LULUCF": 2.235,
       "Public Sector": 54.6629,
       "Transport": 281.2014,
       "Waste": 97.1375
      },
      "gases_kt_co2e": {
       "CO2": 744.1095,
       "CH4": 145.3813,
       "N2O": 10.9558
      },
      "fuels_kt_co2e": {
       "Electricity": 204.5689,
       "Gas": 252.6368,
       "Transport fuel": 281.2014,
       "Livestock, waste & land": 103.0969,
       "Other fuels": 54.7894,
       "Large industrial sites": 4.1531
      }
     }
    },
    "2020": {
     "total_kt_co2e": 746.5776,
     "population_thousands": 209.142,
     "per_capita_t_co2e": 3.5697,
     "sectors_kt_co2e": {
      "Agriculture": 1.688,
      "Commercial": 118.4078,
      "Domestic": 231.4841,
      "Industry": 88.1407,
      "LULUCF": 2.2964,
      "Public Sector": 40.8823,
      "Transport": 226.8654,
      "Waste": 36.8129
     },
     "gases_kt_co2e": {
      "CO2": 682.7719,
      "CH4": 50.0336,
      "N2O": 13.7722
     },
     "fuels_kt_co2e": {
      "Electricity": 153.1953,
      "Gas": 268.3821,
      "Transport fuel": 226.8654,
      "Livestock, waste & land": 40.4337,
      "Other fuels": 51.5586,
      "Large industrial sites": 6.1426
     },
     "gwp20": {
      "total_kt_co2e": 846.5928,
      "per_capita_t_co2e": 4.0479,
      "sectors_kt_co2e": {
       "Agriculture": 3.6265,
       "Commercial": 125.0329,
       "Domestic": 245.8918,
       "Industry": 92.3607,
       "LULUCF": 2.306,
       "Public Sector": 43.1184,
       "Transport": 229.2439,
       "Waste": 105.0126
      },
      "gases_kt_co2e": {
       "CO2": 682.7719,
       "CH4": 150.1007,
       "N2O": 13.7202
      },
      "fuels_kt_co2e": {
       "Electricity": 162.6678,
       "Gas": 281.6639,
       "Transport fuel": 229.2439,
       "Livestock, waste & land": 110.5711,
       "Other fuels": 56.1241,
       "Large industrial sites": 6.3221
      }
     }
    },
    "2021": {
     "total_kt_co2e": 786.1052,
     "population_thousands": 207.119,
     "per_capita_t_co2e": 3.7954,
     "sectors_kt_co2e": {
      "Agriculture": 1.8788,
      "Commercial": 130.4509,
      "Domestic": 233.9229,
      "Industry": 88.7258,
      "LULUCF": 2.2912,
      "Public Sector": 45.9175,
      "Transport": 240.5317,
      "Waste": 42.3864
     },
     "gases_kt_co2e": {
      "CO2": 717.5211,
      "CH4": 54.7831,
      "N2O": 13.801
     },
     "fuels_kt_co2e": {
      "Electricity": 166.5647,
      "Gas": 276.2598,
      "Transport fuel": 240.5317,
      "Livestock, waste & land": 46.0337,
      "Other fuels": 50.4155,
      "Large industrial sites": 6.2997
     },
     "gwp20": {
      "total_kt_co2e": 895.6193,
      "per_capita_t_co2e": 4.3242,
      "sectors_kt_co2e": {
       "Agriculture": 3.7186,
       "Commercial": 137.2312,
       "Domestic": 247.4474,
       "Industry": 92.5407,
       "LULUCF": 2.301,
       "Public Sector": 48.2671,
       "Transport": 242.5903,
       "Waste": 121.523
      },
      "gases_kt_co2e": {
       "CO2": 717.5211,
       "CH4": 164.3493,
       "N2O": 13.7489
      },
      "fuels_kt_co2e": {
       "Electricity": 176.1067,
       "Gas": 288.4818,
       "Transport fuel": 242.5903,
       "Livestock, waste & land": 127.008,
       "Other fuels": 54.8165,
       "Large industrial sites": 6.6161
      }
     }
    },
    "2022": {
     "total_kt_co2e": 737.1832,
     "population_thousands": 209.599,
     "per_capita_t_co2e": 3.5171,
     "sectors_kt_co2e": {
      "Agriculture": 1.4342,
      "Commercial": 125.0415,
      "Domestic": 202.2764,
      "Industry": 77.8283,
      "LULUCF": 2.3912,
      "Public Sector": 39.5677,
      "Transport": 249.2485,
      "Waste": 39.3954
     },
     "gases_kt_co2e": {
      "CO2": 676.3304,
      "CH4": 50.4483,
      "N2O": 10.4047
     },
     "fuels_kt_co2e": {
      "Electricity": 159.954,
      "Gas": 234.1746,
      "Transport fuel": 249.2485,
      "Livestock, waste & land": 42.7687,
      "Other fuels": 46.7831,
      "Large industrial sites": 4.2544
     },
     "gwp20": {
      "total_kt_co2e": 838.0404,
      "per_capita_t_co2e": 3.9983,
      "sectors_kt_co2e": {
       "Agriculture": 2.692,
       "Commercial": 131.6356,
       "Domestic": 214.5536,
       "Industry": 81.2565,
       "LULUCF": 2.4011,
       "Public Sector": 41.65,
       "Transport": 251.1216,
       "Waste": 112.73
      },
      "gases_kt_co2e": {
       "CO2": 676.3304,
       "CH4": 151.3448,
       "N2O": 10.3654
      },
      "fuels_kt_co2e": {
       "Electricity": 169.0548,
       "Gas": 244.9526,
       "Transport fuel": 251.1216,
       "Livestock, waste & land": 117.3578,
       "Other fuels": 51.0285,
       "Large industrial sites": 4.5252
      }
     }
    },
    "2023": {
     "total_kt_co2e": 668.0235,
     "population_thousands": 213.976,
     "per_capita_t_co2e": 3.122,
     "sectors_kt_co2e": {
      "Agriculture": 2.7407,
      "Commercial": 103.0712,
      "Domestic": 186.3706,
      "Industry": 72.7361,
      "LULUCF": 2.3976,
      "Public Sector": 34.5954,
      "Transport": 240.7408,
      "Waste": 25.3711
     },
     "gases_kt_co2e": {
      "CO2": 621.1542,
      "CH4": 35.9697,
      "N2O": 10.8996
     },
     "fuels_kt_co2e": {
      "Electricity": 136.0313,
      "Gas": 211.8243,
      "Transport fuel": 240.7408,
      "Livestock, waste & land": 29.9499,
      "Other fuels": 45.1654,
      "Large industrial sites": 4.3118
     },
     "gwp20": {
      "total_kt_co2e": 739.9218,
      "per_capita_t_co2e": 3.458,
      "sectors_kt_co2e": {
       "Agriculture": 5.8829,
       "Commercial": 108.6369,
       "Domestic": 197.6243,
       "Industry": 76.147,
       "LULUCF": 2.4075,
       "Public Sector": 36.4341,
       "Transport": 242.5384,
       "Waste": 70.2507
      },
      "gases_kt_co2e": {
       "CO2": 621.1542,
       "CH4": 107.909,
       "N2O": 10.8585
      },
      "fuels_kt_co2e": {
       "Electricity": 144.1263,
       "Gas": 221.4219,
       "Transport fuel": 242.5384,
       "Livestock, waste & land": 77.9673,
       "Other fuels": 49.2645,
       "Large industrial sites": 4.6035
      }
     }
    },
    "2024": {
     "total_kt_co2e": 652.9504,
     "population_thousands": 214.321,
     "per_capita_t_co2e": 3.0466,
     "sectors_kt_co2e": {
      "Agriculture": 2.9323,
      "Commercial": 95.1071,
      "Domestic": 186.6264,
      "Industry": 71.0673,
      "LULUCF": 2.431,
      "Public Sector": 34.5463,
      "Transport": 234.4114,
      "Waste": 25.8286
     },
     "gases_kt_co2e": {
      "CO2": 605.6065,
      "CH4": 36.4121,
      "N2O": 10.9318
     },
     "fuels_kt_co2e": {
      "Electricity": 112.7238,
      "Gas": 224.3155,
      "Transport fuel": 234.4114,
      "Livestock, waste & land": 30.7134,
      "Other fuels": 46.4516,
      "Large industrial sites": 4.3348
     },
     "gwp20": {
      "total_kt_co2e": 725.7333,
      "per_capita_t_co2e": 3.3862,
      "sectors_kt_co2e": {
       "Agriculture": 6.1563,
       "Commercial": 100.5124,
       "Domestic": 197.9329,
       "Industry": 74.2933,
       "LULUCF": 2.4407,
       "Public Sector": 36.4299,
       "Transport": 236.1131,
       "Waste": 71.8547
      },
      "gases_kt_co2e": {
       "CO2": 605.6065,
       "CH4": 109.2362,
       "N2O": 10.8906
      },
      "fuels_kt_co2e": {
       "Electricity": 120.1987,
       "Gas": 234.3079,
       "Transport fuel": 236.1131,
       "Livestock, waste & land": 79.9612,
       "Other fuels": 50.5064,
       "Large industrial sites": 4.646
      }
     }
    }
   }
  },
  "southampton": {
   "name": "Southampton",
   "las": [
    "Southampton"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 1650.6885,
     "population_thousands": 226.655,
     "per_capita_t_co2e": 7.2828,
     "sectors_kt_co2e": {
      "Agriculture": 2.4747,
      "Commercial": 340.7762,
      "Domestic": 502.155,
      "Industry": 147.4775,
      "LULUCF": 3.1688,
      "Public Sector": 149.6739,
      "Transport": 391.1785,
      "Waste": 113.7839
     },
     "gases_kt_co2e": {
      "CO2": 1486.6038,
      "CH4": 137.5773,
      "N2O": 26.5074
     },
     "fuels_kt_co2e": {
      "Electricity": 677.3994,
      "Gas": 392.2265,
      "Transport fuel": 391.1785,
      "Livestock, waste & land": 118.4655,
      "Other fuels": 70.9809,
      "Large industrial sites": 0.4377
     },
     "gwp20": {
      "total_kt_co2e": 1925.7433,
      "per_capita_t_co2e": 8.4964,
      "sectors_kt_co2e": {
       "Agriculture": 4.3308,
       "Commercial": 361.2395,
       "Domestic": 535.2424,
       "Industry": 154.4141,
       "LULUCF": 3.3074,
       "Public Sector": 158.6279,
       "Transport": 396.9148,
       "Waste": 311.6664
      },
      "gases_kt_co2e": {
       "CO2": 1486.6038,
       "CH4": 412.7319,
       "N2O": 26.4074
      },
      "fuels_kt_co2e": {
       "Electricity": 718.7875,
       "Gas": 416.4317,
       "Transport fuel": 396.9148,
       "Livestock, waste & land": 318.3098,
       "Other fuels": 74.8561,
       "Large industrial sites": 0.4433
      }
     }
    },
    "2006": {
     "total_kt_co2e": 1625.7184,
     "population_thousands": 226.698,
     "per_capita_t_co2e": 7.1713,
     "sectors_kt_co2e": {
      "Agriculture": 3.3041,
      "Commercial": 339.8879,
      "Domestic": 491.5271,
      "Industry": 138.9674,
      "LULUCF": 3.0924,
      "Public Sector": 137.3912,
      "Transport": 399.4374,
      "Waste": 112.1109
     },
     "gases_kt_co2e": {
      "CO2": 1465.5569,
      "CH4": 132.9717,
      "N2O": 27.1899
     },
     "fuels_kt_co2e": {
      "Electricity": 684.2387,
      "Gas": 357.1214,
      "Transport fuel": 399.4374,
      "Livestock, waste & land": 117.5722,
      "Other fuels": 65.8278,
      "Large industrial sites": 1.5209
     },
     "gwp20": {
      "total_kt_co2e": 1891.5592,
      "per_capita_t_co2e": 8.344,
      "sectors_kt_co2e": {
       "Agriculture": 6.4593,
       "Commercial": 358.2179,
       "Domestic": 522.163,
       "Industry": 145.067,
       "LULUCF": 3.2298,
       "Public Sector": 145.1062,
       "Transport": 404.796,
       "Waste": 306.52
      },
      "gases_kt_co2e": {
       "CO2": 1465.5569,
       "CH4": 398.9151,
       "N2O": 27.0873
      },
      "fuels_kt_co2e": {
       "Electricity": 721.2754,
       "Gas": 379.162,
       "Transport fuel": 404.796,
       "Livestock, waste & land": 315.2445,
       "Other fuels": 69.5489,
       "Large industrial sites": 1.5325
      }
     }
    },
    "2007": {
     "total_kt_co2e": 1541.973,
     "population_thousands": 227.223,
     "per_capita_t_co2e": 6.7862,
     "sectors_kt_co2e": {
      "Agriculture": 2.2786,
      "Commercial": 313.3716,
      "Domestic": 470.3285,
      "Industry": 133.2781,
      "LULUCF": 2.9727,
      "Public Sector": 128.7294,
      "Transport": 379.3599,
      "Waste": 111.6542
     },
     "gases_kt_co2e": {
      "CO2": 1386.7164,
      "CH4": 128.9861,
      "N2O": 26.2706
     },
     "fuels_kt_co2e": {
      "Electricity": 640.4683,
      "Gas": 339.9831,
      "Transport fuel": 379.3599,
      "Livestock, waste & land": 116.1162,
      "Other fuels": 65.1075,
      "Large industrial sites": 0.938
     },
     "gwp20": {
      "total_kt_co2e": 1799.8463,
      "per_capita_t_co2e": 7.9211,
      "sectors_kt_co2e": {
       "Agriculture": 4.1517,
       "Commercial": 329.5652,
       "Domestic": 498.6632,
       "Industry": 138.8317,
       "LULUCF": 3.1105,
       "Public Sector": 135.7594,
       "Transport": 384.4283,
       "Waste": 305.3363
      },
      "gases_kt_co2e": {
       "CO2": 1386.7164,
       "CH4": 386.9584,
       "N2O": 26.1714
      },
      "fuels_kt_co2e": {
       "Electricity": 673.5893,
       "Gas": 360.5522,
       "Transport fuel": 384.4283,
       "Livestock, waste & land": 311.7831,
       "Other fuels": 68.5493,
       "Large industrial sites": 0.944
      }
     }
    },
    "2008": {
     "total_kt_co2e": 1533.7677,
     "population_thousands": 228.447,
     "per_capita_t_co2e": 6.7139,
     "sectors_kt_co2e": {
      "Agriculture": 2.3284,
      "Commercial": 318.0987,
      "Domestic": 477.8093,
      "Industry": 122.8688,
      "LULUCF": 2.7995,
      "Public Sector": 126.8221,
      "Transport": 351.4042,
      "Waste": 131.6367
     },
     "gases_kt_co2e": {
      "CO2": 1359.8974,
      "CH4": 148.7183,
      "N2O": 25.152
     },
     "fuels_kt_co2e": {
      "Electricity": 652.5361,
      "Gas": 337.1612,
      "Transport fuel": 351.4042,
      "Livestock, waste & land": 135.9207,
      "Other fuels": 55.701,
      "Large industrial sites": 1.0445
     },
     "gwp20": {
      "total_kt_co2e": 1831.1095,
      "per_capita_t_co2e": 8.0155,
      "sectors_kt_co2e": {
       "Agriculture": 4.1907,
       "Commercial": 334.5639,
       "Domestic": 505.7122,
       "Industry": 128.1589,
       "LULUCF": 2.9361,
       "Public Sector": 133.5774,
       "Transport": 355.7023,
       "Waste": 366.268
      },
      "gases_kt_co2e": {
       "CO2": 1359.8974,
       "CH4": 446.1549,
       "N2O": 25.0571
      },
      "fuels_kt_co2e": {
       "Electricity": 686.6261,
       "Gas": 356.1849,
       "Transport fuel": 355.7023,
       "Livestock, waste & land": 372.5245,
       "Other fuels": 59.0152,
       "Large industrial sites": 1.0566
      }
     }
    },
    "2009": {
     "total_kt_co2e": 1343.5892,
     "population_thousands": 230.017,
     "per_capita_t_co2e": 5.8413,
     "sectors_kt_co2e": {
      "Agriculture": 2.115,
      "Commercial": 272.9073,
      "Domestic": 429.3035,
      "Industry": 111.9081,
      "LULUCF": 2.6535,
      "Public Sector": 117.6191,
      "Transport": 344.8061,
      "Waste": 62.2766
     },
     "gases_kt_co2e": {
      "CO2": 1240.527,
      "CH4": 77.9984,
      "N2O": 25.0639
     },
     "fuels_kt_co2e": {
      "Electricity": 560.6842,
      "Gas": 320.291,
      "Transport fuel": 344.8061,
      "Livestock, waste & land": 66.2806,
      "Other fuels": 50.6251,
      "Large industrial sites": 0.9023
     },
     "gwp20": {
      "total_kt_co2e": 1499.4915,
      "per_capita_t_co2e": 6.519,
      "sectors_kt_co2e": {
       "Agriculture": 3.84,
       "Commercial": 288.498,
       "Domestic": 456.203,
       "Industry": 117.1496,
       "LULUCF": 2.7884,
       "Public Sector": 124.3839,
       "Transport": 349.205,
       "Waste": 157.4236
      },
      "gases_kt_co2e": {
       "CO2": 1240.527,
       "CH4": 233.9952,
       "N2O": 24.9693
      },
      "fuels_kt_co2e": {
       "Electricity": 593.3126,
       "Gas": 338.8057,
       "Transport fuel": 349.205,
       "Livestock, waste & land": 163.2619,
       "Other fuels": 53.9896,
       "Large industrial sites": 0.9167
      }
     }
    },
    "2010": {
     "total_kt_co2e": 1367.5728,
     "population_thousands": 233.085,
     "per_capita_t_co2e": 5.8673,
     "sectors_kt_co2e": {
      "Agriculture": 2.2407,
      "Commercial": 267.5161,
      "Domestic": 451.3158,
      "Industry": 117.909,
      "LULUCF": 2.4364,
      "Public Sector": 120.3634,
      "Transport": 334.4859,
      "Waste": 71.3055
     },
     "gases_kt_co2e": {
      "CO2": 1256.4061,
      "CH4": 85.8248,
      "N2O": 25.3417
     },
     "fuels_kt_co2e": {
      "Electricity": 554.0955,
      "Gas": 346.6225,
      "Transport fuel": 334.4859,
      "Livestock, waste & land": 75.2384,
      "Other fuels": 56.3829,
      "Large industrial sites": 0.7474
     },
     "gwp20": {
      "total_kt_co2e": 1539.1265,
      "per_capita_t_co2e": 6.6033,
      "sectors_kt_co2e": {
       "Agriculture": 4.2704,
       "Commercial": 281.743,
       "Domestic": 478.5431,
       "Industry": 123.0211,
       "LULUCF": 2.5728,
       "Public Sector": 127.0169,
       "Transport": 338.3317,
       "Waste": 183.6275
      },
      "gases_kt_co2e": {
       "CO2": 1256.4061,
       "CH4": 257.4744,
       "N2O": 25.2461
      },
      "fuels_kt_co2e": {
       "Electricity": 583.8168,
       "Gas": 366.5023,
       "Transport fuel": 338.3317,
       "Livestock, waste & land": 189.7025,
       "Other fuels": 60.0129,
       "Large industrial sites": 0.7603
      }
     }
    },
    "2011": {
     "total_kt_co2e": 1265.3027,
     "population_thousands": 235.87,
     "per_capita_t_co2e": 5.3644,
     "sectors_kt_co2e": {
      "Agriculture": 2.2442,
      "Commercial": 243.4234,
      "Domestic": 397.8263,
      "Industry": 106.9586,
      "LULUCF": 2.2979,
      "Public Sector": 105.4327,
      "Transport": 329.1341,
      "Waste": 77.9855
     },
     "gases_kt_co2e": {
      "CO2": 1148.9376,
      "CH4": 90.7067,
      "N2O": 25.6584
     },
     "fuels_kt_co2e": {
      "Electricity": 518.4031,
      "Gas": 282.6811,
      "Transport fuel": 329.1341,
      "Livestock, waste & land": 81.8859,
      "Other fuels": 52.4997,
      "Large industrial sites": 0.6988
     },
     "gwp20": {
      "total_kt_co2e": 1446.6192,
      "per_capita_t_co2e": 6.1331,
      "sectors_kt_co2e": {
       "Agriculture": 4.4471,
       "Commercial": 256.7423,
       "Domestic": 423.0971,
       "Industry": 111.7623,
       "LULUCF": 2.4347,
       "Public Sector": 111.5833,
       "Transport": 333.3472,
       "Waste": 203.2052
      },
      "gases_kt_co2e": {
       "CO2": 1148.9376,
       "CH4": 272.12,
       "N2O": 25.5616
      },
      "fuels_kt_co2e": {
       "Electricity": 546.6025,
       "Gas": 300.5796,
       "Transport fuel": 333.3472,
       "Livestock, waste & land": 209.423,
       "Other fuels": 55.9566,
       "Large industrial sites": 0.7104
      }
     }
    },
    "2012": {
     "total_kt_co2e": 1332.5586,
     "population_thousands": 238.097,
     "per_capita_t_co2e": 5.5967,
     "sectors_kt_co2e": {
      "Agriculture": 2.446,
      "Commercial": 267.716,
      "Domestic": 425.3767,
      "Industry": 112.4685,
      "LULUCF": 2.165,
      "Public Sector": 117.1163,
      "Transport": 326.4183,
      "Waste": 78.8518
     },
     "gases_kt_co2e": {
      "CO2": 1212.6236,
      "CH4": 92.2446,
      "N2O": 27.6905
     },
     "fuels_kt_co2e": {
      "Electricity": 558.2055,
      "Gas": 315.1021,
      "Transport fuel": 326.4183,
      "Livestock, waste & land": 82.7432,
      "Other fuels": 48.3103,
      "Large industrial sites": 1.7793
     },
     "gwp20": {
      "total_kt_co2e": 1516.9434,
      "per_capita_t_co2e": 6.3711,
      "sectors_kt_co2e": {
       "Agriculture": 4.8684,
       "Commercial": 280.6514,
       "Domestic": 451.6682,
       "Industry": 117.5043,
       "LULUCF": 2.3009,
       "Public Sector": 123.8827,
       "Transport": 330.0733,
       "Waste": 205.9942
      },
      "gases_kt_co2e": {
       "CO2": 1212.6236,
       "CH4": 276.7338,
       "N2O": 27.586
      },
      "fuels_kt_co2e": {
       "Electricity": 583.97,
       "Gas": 337.0889,
       "Transport fuel": 330.0733,
       "Livestock, waste & land": 212.4216,
       "Other fuels": 51.6027,
       "Large industrial sites": 1.7869
      }
     }
    },
    "2013": {
     "total_kt_co2e": 1226.8531,
     "population_thousands": 239.484,
     "per_capita_t_co2e": 5.1229,
     "sectors_kt_co2e": {
      "Agriculture": 2.4361,
      "Commercial": 231.2969,
      "Domestic": 408.2671,
      "Industry": 101.5484,
      "LULUCF": 2.0471,
      "Public Sector": 100.8976,
      "Transport": 317.5216,
      "Waste": 62.8383
     },
     "gases_kt_co2e": {
      "CO2": 1128.2644,
      "CH4": 71.0851,
      "N2O": 27.5035
     },
     "fuels_kt_co2e": {
      "Electricity": 491.9079,
      "Gas": 299.9903,
      "Transport fuel": 317.5216,
      "Livestock, waste & land": 66.6707,
      "Other fuels": 48.9611,
      "Large industrial sites": 1.8014
     },
     "gwp20": {
      "total_kt_co2e": 1368.9194,
      "per_capita_t_co2e": 5.7161,
      "sectors_kt_co2e": {
       "Agriculture": 4.9397,
       "Commercial": 240.698,
       "Domestic": 431.0659,
       "Industry": 105.4176,
       "LULUCF": 2.18,
       "Public Sector": 106.0607,
       "Transport": 321.0084,
       "Waste": 157.5491
      },
      "gases_kt_co2e": {
       "CO2": 1128.2644,
       "CH4": 213.2554,
       "N2O": 27.3997
      },
      "fuels_kt_co2e": {
       "Electricity": 510.6893,
       "Gas": 319.0577,
       "Transport fuel": 321.0084,
       "Livestock, waste & land": 164.0003,
       "Other fuels": 52.354,
       "Large industrial sites": 1.8099
      }
     }
    },
    "2014": {
     "total_kt_co2e": 1117.2527,
     "population_thousands": 241.23,
     "per_capita_t_co2e": 4.6315,
     "sectors_kt_co2e": {
      "Agriculture": 2.1747,
      "Commercial": 198.7083,
      "Domestic": 347.4588,
      "Industry": 91.0313,
      "LULUCF": 1.965,
      "Public Sector": 88.2546,
      "Transport": 324.1582,
      "Waste": 63.5018
     },
     "gases_kt_co2e": {
      "CO2": 1020.4335,
      "CH4": 70.5536,
      "N2O": 26.2656
     },
     "fuels_kt_co2e": {
      "Electricity": 415.2234,
      "Gas": 257.9559,
      "Transport fuel": 324.1582,
      "Livestock, waste & land": 67.1245,
      "Other fuels": 52.4229,
      "Large industrial sites": 0.3678
     },
     "gwp20": {
      "total_kt_co2e": 1258.2609,
      "per_capita_t_co2e": 5.216,
      "sectors_kt_co2e": {
       "Agriculture": 4.4535,
       "Commercial": 208.1679,
       "Domestic": 368.9333,
       "Industry": 94.8438,
       "LULUCF": 2.0998,
       "Public Sector": 93.2668,
       "Transport": 327.5573,
       "Waste": 158.9385
      },
      "gases_kt_co2e": {
       "CO2": 1020.4335,
       "CH4": 211.6608,
       "N2O": 26.1665
      },
      "fuels_kt_co2e": {
       "Electricity": 434.3151,
       "Gas": 275.2914,
       "Transport fuel": 327.5573,
       "Livestock, waste & land": 164.9581,
       "Other fuels": 55.759,
       "Large industrial sites": 0.3799
      }
     }
    },
    "2015": {
     "total_kt_co2e": 1060.1152,
     "population_thousands": 244.666,
     "per_capita_t_co2e": 4.3329,
     "sectors_kt_co2e": {
      "Agriculture": 2.0891,
      "Commercial": 169.0912,
      "Domestic": 328.1425,
      "Industry": 89.7245,
      "LULUCF": 1.7786,
      "Public Sector": 84.9414,
      "Transport": 318.9223,
      "Waste": 65.4256
     },
     "gases_kt_co2e": {
      "CO2": 962.2429,
      "CH4": 71.3427,
      "N2O": 26.5297
     },
     "fuels_kt_co2e": {
      "Electricity": 346.597,
      "Gas": 275.3738,
      "Transport fuel": 318.9223,
      "Livestock, waste & land": 68.7385,
      "Other fuels": 50.0411,
      "Large industrial sites": 0.4425
     },
     "gwp20": {
      "total_kt_co2e": 1202.7006,
      "per_capita_t_co2e": 4.9157,
      "sectors_kt_co2e": {
       "Agriculture": 4.1936,
       "Commercial": 177.6704,
       "Domestic": 348.9099,
       "Industry": 93.5087,
       "LULUCF": 1.9118,
       "Public Sector": 89.8721,
       "Transport": 322.1736,
       "Waste": 164.4605
      },
      "gases_kt_co2e": {
       "CO2": 962.2429,
       "CH4": 214.028,
       "N2O": 26.4296
      },
      "fuels_kt_co2e": {
       "Electricity": 363.5901,
       "Gas": 293.1329,
       "Transport fuel": 322.1736,
       "Livestock, waste & land": 169.9946,
       "Other fuels": 53.3527,
       "Large industrial sites": 0.4567
      }
     }
    },
    "2016": {
     "total_kt_co2e": 978.0165,
     "population_thousands": 248.662,
     "per_capita_t_co2e": 3.9331,
     "sectors_kt_co2e": {
      "Agriculture": 2.0268,
      "Commercial": 141.3555,
      "Domestic": 305.8219,
      "Industry": 82.4501,
      "LULUCF": 1.8403,
      "Public Sector": 70.6994,
      "Transport": 313.8566,
      "Waste": 59.9659
     },
     "gases_kt_co2e": {
      "CO2": 888.7677,
      "CH4": 63.1716,
      "N2O": 26.0772
     },
     "fuels_kt_co2e": {
      "Electricity": 273.1253,
      "Gas": 279.1026,
      "Transport fuel": 313.8566,
      "Livestock, waste & land": 63.3405,
      "Other fuels": 47.7292,
      "Large industrial sites": 0.8623
     },
     "gwp20": {
      "total_kt_co2e": 1104.2612,
      "per_capita_t_co2e": 4.4408,
      "sectors_kt_co2e": {
       "Agriculture": 4.1364,
       "Commercial": 148.6267,
       "Domestic": 324.3396,
       "Industry": 85.6071,
       "LULUCF": 1.9768,
       "Public Sector": 74.5431,
       "Transport": 317.0034,
       "Waste": 148.0281
      },
      "gases_kt_co2e": {
       "CO2": 888.7677,
       "CH4": 189.5147,
       "N2O": 25.9788
      },
      "fuels_kt_co2e": {
       "Electricity": 286.7526,
       "Gas": 294.9574,
       "Transport fuel": 317.0034,
       "Livestock, waste & land": 153.6347,
       "Other fuels": 51.0258,
       "Large industrial sites": 0.8872
      }
     }
    },
    "2017": {
     "total_kt_co2e": 908.8301,
     "population_thousands": 250.492,
     "per_capita_t_co2e": 3.6282,
     "sectors_kt_co2e": {
      "Agriculture": 1.8864,
      "Commercial": 101.7501,
      "Domestic": 286.1199,
      "Industry": 91.4758,
      "LULUCF": 1.8112,
      "Public Sector": 77.5944,
      "Transport": 306.2134,
      "Waste": 41.9789
     },
     "gases_kt_co2e": {
      "CO2": 839.1518,
      "CH4": 43.3208,
      "N2O": 26.3575
     },
     "fuels_kt_co2e": {
      "Electricity": 241.3758,
      "Gas": 267.481,
      "Transport fuel": 306.2134,
      "Livestock, waste & land": 45.1429,
      "Other fuels": 48.1602,
      "Large industrial sites": 0.4568
     },
     "gwp20": {
      "total_kt_co2e": 995.3723,
      "per_capita_t_co2e": 3.9737,
      "sectors_kt_co2e": {
       "Agriculture": 3.7187,
       "Commercial": 107.3085,
       "Domestic": 303.2543,
       "Industry": 95.0368,
       "LULUCF": 1.9437,
       "Public Sector": 81.7729,
       "Transport": 309.5086,
       "Waste": 92.8288
      },
      "gases_kt_co2e": {
       "CO2": 839.1518,
       "CH4": 129.9624,
       "N2O": 26.258
      },
      "fuels_kt_co2e": {
       "Electricity": 253.9496,
       "Gas": 281.6894,
       "Transport fuel": 309.5086,
       "Livestock, waste & land": 97.9399,
       "Other fuels": 51.8065,
       "Large industrial sites": 0.4782
      }
     }
    },
    "2018": {
     "total_kt_co2e": 886.0826,
     "population_thousands": 250.803,
     "per_capita_t_co2e": 3.533,
     "sectors_kt_co2e": {
      "Agriculture": 1.7384,
      "Commercial": 133.0657,
      "Domestic": 277.5474,
      "Industry": 70.2018,
      "LULUCF": 1.8992,
      "Public Sector": 69.0617,
      "Transport": 295.6043,
      "Waste": 36.9641
     },
     "gases_kt_co2e": {
      "CO2": 821.1015,
      "CH4": 38.2541,
      "N2O": 26.7269
     },
     "fuels_kt_co2e": {
      "Electricity": 224.4766,
      "Gas": 273.2457,
      "Transport fuel": 295.6043,
      "Livestock, waste & land": 40.2128,
      "Other fuels": 52.183,
      "Large industrial sites": 0.3601
     },
     "gwp20": {
      "total_kt_co2e": 962.4901,
      "per_capita_t_co2e": 3.8376,
      "sectors_kt_co2e": {
       "Agriculture": 3.5426,
       "Commercial": 140.2686,
       "Domestic": 294.4134,
       "Industry": 72.806,
       "LULUCF": 2.0329,
       "Public Sector": 72.6619,
       "Transport": 299.0496,
       "Waste": 77.7151
      },
      "gases_kt_co2e": {
       "CO2": 821.1015,
       "CH4": 114.7624,
       "N2O": 26.6261
      },
      "fuels_kt_co2e": {
       "Electricity": 236.5446,
       "Gas": 287.5266,
       "Transport fuel": 299.0496,
       "Livestock, waste & land": 82.8887,
       "Other fuels": 56.0997,
       "Large industrial sites": 0.3807
      }
     }
    },
    "2019": {
     "total_kt_co2e": 838.2857,
     "population_thousands": 249.428,
     "per_capita_t_co2e": 3.3608,
     "sectors_kt_co2e": {
      "Agriculture": 1.6885,
      "Commercial": 115.017,
      "Domestic": 262.3848,
      "Industry": 64.8266,
      "LULUCF": 1.9419,
      "Public Sector": 66.6273,
      "Transport": 280.5241,
      "Waste": 45.2755
     },
     "gases_kt_co2e": {
      "CO2": 765.6064,
      "CH4": 45.8218,
      "N2O": 26.8574
     },
     "fuels_kt_co2e": {
      "Electricity": 193.8762,
      "Gas": 268.8257,
      "Transport fuel": 280.5241,
      "Livestock, waste & land": 48.5198,
      "Other fuels": 46.1323,
      "Large industrial sites": 0.4075
     },
     "gwp20": {
      "total_kt_co2e": 929.8278,
      "per_capita_t_co2e": 3.7278,
      "sectors_kt_co2e": {
       "Agriculture": 3.4155,
       "Commercial": 121.8474,
       "Domestic": 279.1497,
       "Industry": 67.4259,
       "LULUCF": 2.0745,
       "Public Sector": 70.2376,
       "Transport": 283.608,
       "Waste": 102.0692
      },
      "gases_kt_co2e": {
       "CO2": 765.6064,
       "CH4": 137.4654,
       "N2O": 26.756
      },
      "fuels_kt_co2e": {
       "Electricity": 205.5922,
       "Gas": 282.8901,
       "Transport fuel": 283.608,
       "Livestock, waste & land": 107.1593,
       "Other fuels": 50.1505,
       "Large industrial sites": 0.4279
      }
     }
    },
    "2020": {
     "total_kt_co2e": 741.2221,
     "population_thousands": 248.679,
     "per_capita_t_co2e": 2.9806,
     "sectors_kt_co2e": {
      "Agriculture": 1.6138,
      "Commercial": 92.2803,
      "Domestic": 259.5543,
      "Industry": 58.1861,
      "LULUCF": 2.0663,
      "Public Sector": 62.0935,
      "Transport": 224.6674,
      "Waste": 40.7604
     },
     "gases_kt_co2e": {
      "CO2": 675.1977,
      "CH4": 39.3753,
      "N2O": 26.6493
     },
     "fuels_kt_co2e": {
      "Electricity": 162.8233,
      "Gas": 260.9557,
      "Transport fuel": 224.6674,
      "Livestock, waste & land": 44.0325,
      "Other fuels": 48.4018,
      "Large industrial sites": 0.3414
     },
     "gwp20": {
      "total_kt_co2e": 819.8723,
      "per_capita_t_co2e": 3.2969,
      "sectors_kt_co2e": {
       "Agriculture": 3.1951,
       "Commercial": 97.7251,
       "Domestic": 275.878,
       "Industry": 60.3639,
       "LULUCF": 2.1953,
       "Public Sector": 65.3048,
       "Transport": 227.0782,
       "Waste": 88.1319
      },
      "gases_kt_co2e": {
       "CO2": 675.1977,
       "CH4": 118.1259,
       "N2O": 26.5487
      },
      "fuels_kt_co2e": {
       "Electricity": 172.8911,
       "Gas": 273.87,
       "Transport fuel": 227.0782,
       "Livestock, waste & land": 93.0995,
       "Other fuels": 52.5729,
       "Large industrial sites": 0.3604
      }
     }
    },
    "2021": {
     "total_kt_co2e": 794.6868,
     "population_thousands": 247.672,
     "per_capita_t_co2e": 3.2086,
     "sectors_kt_co2e": {
      "Agriculture": 1.0916,
      "Commercial": 107.6871,
      "Domestic": 264.3487,
      "Industry": 66.6191,
      "LULUCF": 2.1141,
      "Public Sector": 67.8713,
      "Transport": 225.2653,
      "Waste": 59.6896
     },
     "gases_kt_co2e": {
      "CO2": 710.4384,
      "CH4": 57.3497,
      "N2O": 26.8987
     },
     "fuels_kt_co2e": {
      "Electricity": 178.5238,
      "Gas": 277.1291,
      "Transport fuel": 225.2653,
      "Livestock, waste & land": 62.5061,
      "Other fuels": 48.7522,
      "Large industrial sites": 2.5102
     },
     "gwp20": {
      "total_kt_co2e": 909.2846,
      "per_capita_t_co2e": 3.6713,
      "sectors_kt_co2e": {
       "Agriculture": 1.869,
       "Commercial": 113.5974,
       "Domestic": 279.7428,
       "Industry": 68.8761,
       "LULUCF": 2.2467,
       "Public Sector": 71.0847,
       "Transport": 227.2568,
       "Waste": 144.6111
      },
      "gases_kt_co2e": {
       "CO2": 710.4384,
       "CH4": 172.049,
       "N2O": 26.7972
      },
      "fuels_kt_co2e": {
       "Electricity": 188.751,
       "Gas": 289.3895,
       "Transport fuel": 227.2568,
       "Livestock, waste & land": 148.3244,
       "Other fuels": 53.0058,
       "Large industrial sites": 2.5572
      }
     }
    },
    "2022": {
     "total_kt_co2e": 749.1553,
     "population_thousands": 252.178,
     "per_capita_t_co2e": 2.9707,
     "sectors_kt_co2e": {
      "Agriculture": 1.0883,
      "Commercial": 106.6548,
      "Domestic": 231.9266,
      "Industry": 58.9443,
      "LULUCF": 2.2659,
      "Public Sector": 63.0108,
      "Transport": 229.2064,
      "Waste": 56.0582
     },
     "gases_kt_co2e": {
      "CO2": 669.8595,
      "CH4": 52.603,
      "N2O": 26.6928
     },
     "fuels_kt_co2e": {
      "Electricity": 171.5438,
      "Gas": 244.0089,
      "Transport fuel": 229.2064,
      "Livestock, waste & land": 58.9901,
      "Other fuels": 42.6428,
      "Large industrial sites": 2.7633
     },
     "gwp20": {
      "total_kt_co2e": 854.2606,
      "per_capita_t_co2e": 3.3875,
      "sectors_kt_co2e": {
       "Agriculture": 1.8198,
       "Commercial": 112.478,
       "Domestic": 246.0691,
       "Industry": 61.0294,
       "LULUCF": 2.4006,
       "Public Sector": 66.0956,
       "Transport": 231.0051,
       "Waste": 133.363
      },
      "gases_kt_co2e": {
       "CO2": 669.8595,
       "CH4": 157.809,
       "N2O": 26.5921
      },
      "fuels_kt_co2e": {
       "Electricity": 181.304,
       "Gas": 255.2396,
       "Transport fuel": 231.0051,
       "Livestock, waste & land": 137.1415,
       "Other fuels": 46.761,
       "Large industrial sites": 2.8095
      }
     }
    },
    "2023": {
     "total_kt_co2e": 704.3454,
     "population_thousands": 257.387,
     "per_capita_t_co2e": 2.7365,
     "sectors_kt_co2e": {
      "Agriculture": 1.1377,
      "Commercial": 94.6522,
      "Domestic": 211.2534,
      "Industry": 57.2255,
      "LULUCF": 2.1858,
      "Public Sector": 56.36,
      "Transport": 228.7539,
      "Waste": 52.7769
     },
     "gases_kt_co2e": {
      "CO2": 629.0625,
      "CH4": 47.8258,
      "N2O": 27.4569
     },
     "fuels_kt_co2e": {
      "Electricity": 149.3437,
      "Gas": 226.5056,
      "Transport fuel": 228.7539,
      "Livestock, waste & land": 55.6191,
      "Other fuels": 42.6058,
      "Large industrial sites": 1.5171
     },
     "gwp20": {
      "total_kt_co2e": 799.8933,
      "per_capita_t_co2e": 3.1077,
      "sectors_kt_co2e": {
       "Agriculture": 1.825,
       "Commercial": 99.9662,
       "Domestic": 224.1879,
       "Industry": 59.3021,
       "LULUCF": 2.3153,
       "Public Sector": 59.1203,
       "Transport": 230.5293,
       "Waste": 122.6472
      },
      "gases_kt_co2e": {
       "CO2": 629.0625,
       "CH4": 143.4775,
       "N2O": 27.3533
      },
      "fuels_kt_co2e": {
       "Electricity": 158.2309,
       "Gas": 236.7683,
       "Transport fuel": 230.5293,
       "Livestock, waste & land": 126.2876,
       "Other fuels": 46.5286,
       "Large industrial sites": 1.5487
      }
     }
    },
    "2024": {
     "total_kt_co2e": 674.5851,
     "population_thousands": 259.424,
     "per_capita_t_co2e": 2.6003,
     "sectors_kt_co2e": {
      "Agriculture": 1.0352,
      "Commercial": 83.8714,
      "Domestic": 210.001,
      "Industry": 50.5036,
      "LULUCF": 2.2239,
      "Public Sector": 56.7736,
      "Transport": 229.9213,
      "Waste": 40.2551
     },
     "gases_kt_co2e": {
      "CO2": 612.7609,
      "CH4": 34.6438,
      "N2O": 27.1804
     },
     "fuels_kt_co2e": {
      "Electricity": 127.4212,
      "Gas": 229.1195,
      "Transport fuel": 229.9213,
      "Livestock, waste & land": 43.1213,
      "Other fuels": 44.3282,
      "Large industrial sites": 0.6737
     },
     "gwp20": {
      "total_kt_co2e": 743.7701,
      "per_capita_t_co2e": 2.867,
      "sectors_kt_co2e": {
       "Agriculture": 1.7301,
       "Commercial": 88.9599,
       "Domestic": 222.9352,
       "Industry": 52.3236,
       "LULUCF": 2.3533,
       "Public Sector": 59.5328,
       "Transport": 231.6558,
       "Waste": 84.2794
      },
      "gases_kt_co2e": {
       "CO2": 612.7609,
       "CH4": 103.9315,
       "N2O": 27.0779
      },
      "fuels_kt_co2e": {
       "Electricity": 135.8706,
       "Gas": 239.3259,
       "Transport fuel": 231.6558,
       "Livestock, waste & land": 87.9553,
       "Other fuels": 48.2688,
       "Large industrial sites": 0.6938
      }
     }
    }
   }
  },
  "hampshire": {
   "name": "Hampshire",
   "las": [
    "Basingstoke and Deane",
    "East Hampshire",
    "Eastleigh",
    "Fareham",
    "Gosport",
    "Hart",
    "Havant",
    "New Forest",
    "Rushmoor",
    "Test Valley",
    "Winchester"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 12401.1906,
     "population_thousands": 1263.075,
     "per_capita_t_co2e": 9.8183,
     "sectors_kt_co2e": {
      "Agriculture": 648.7824,
      "Commercial": 1536.8519,
      "Domestic": 3312.6898,
      "Industry": 2488.4933,
      "LULUCF": -295.3045,
      "Public Sector": 465.6761,
      "Transport": 3640.5118,
      "Waste": 603.4898
     },
     "gases_kt_co2e": {
      "CO2": 10792.6144,
      "CH4": 1246.8304,
      "N2O": 361.7458
     },
     "fuels_kt_co2e": {
      "Electricity": 3408.137,
      "Gas": 2287.5587,
      "Transport fuel": 3640.5118,
      "Livestock, waste & land": 792.0102,
      "Other fuels": 853.3354,
      "Large industrial sites": 1419.6376
     },
     "gwp20": {
      "total_kt_co2e": 14893.4865,
      "per_capita_t_co2e": 11.7915,
      "sectors_kt_co2e": {
       "Agriculture": 1161.6679,
       "Commercial": 1627.899,
       "Domestic": 3527.9042,
       "Industry": 3026.7649,
       "LULUCF": -280.6593,
       "Public Sector": 492.8451,
       "Transport": 3690.7197,
       "Waste": 1646.345
      },
      "gases_kt_co2e": {
       "CO2": 10792.6144,
       "CH4": 3740.4911,
       "N2O": 360.3807
      },
      "fuels_kt_co2e": {
       "Electricity": 3616.3693,
       "Gas": 2428.7293,
       "Transport fuel": 3690.7197,
       "Livestock, waste & land": 2357.4875,
       "Other fuels": 893.1289,
       "Large industrial sites": 1907.0515
      }
     }
    },
    "2006": {
     "total_kt_co2e": 12090.0911,
     "population_thousands": 1272.498,
     "per_capita_t_co2e": 9.5011,
     "sectors_kt_co2e": {
      "Agriculture": 620.6834,
      "Commercial": 1542.2278,
      "Domestic": 3330.9271,
      "Industry": 2260.2689,
      "LULUCF": -305.6927,
      "Public Sector": 431.849,
      "Transport": 3613.471,
      "Waste": 596.3566
     },
     "gases_kt_co2e": {
      "CO2": 10547.9257,
      "CH4": 1193.962,
      "N2O": 348.2032
     },
     "fuels_kt_co2e": {
      "Electricity": 3537.502,
      "Gas": 2129.1489,
      "Transport fuel": 3613.471,
      "Livestock, waste & land": 749.6982,
      "Other fuels": 816.7868,
      "Large industrial sites": 1243.4841
     },
     "gwp20": {
      "total_kt_co2e": 14476.701,
      "per_capita_t_co2e": 11.3766,
      "sectors_kt_co2e": {
       "Agriculture": 1107.0791,
       "Commercial": 1624.9156,
       "Domestic": 3536.2457,
       "Industry": 2759.4867,
       "LULUCF": -291.2248,
       "Public Sector": 455.5448,
       "Transport": 3660.0478,
       "Waste": 1624.6061
      },
      "gases_kt_co2e": {
       "CO2": 10547.9257,
       "CH4": 3581.886,
       "N2O": 346.8893
      },
      "fuels_kt_co2e": {
       "Electricity": 3728.9812,
       "Gas": 2260.5543,
       "Transport fuel": 3660.0478,
       "Livestock, waste & land": 2274.416,
       "Other fuels": 855.163,
       "Large industrial sites": 1697.5388
      }
     }
    },
    "2007": {
     "total_kt_co2e": 12044.1804,
     "population_thousands": 1283.441,
     "per_capita_t_co2e": 9.3843,
     "sectors_kt_co2e": {
      "Agriculture": 627.7291,
      "Commercial": 1502.2194,
      "Domestic": 3190.0446,
      "Industry": 2512.3524,
      "LULUCF": -315.7093,
      "Public Sector": 410.2664,
      "Transport": 3626.6974,
      "Waste": 490.5804
     },
     "gases_kt_co2e": {
      "CO2": 10569.1239,
      "CH4": 1136.1364,
      "N2O": 338.9202
     },
     "fuels_kt_co2e": {
      "Electricity": 3459.4452,
      "Gas": 2012.6435,
      "Transport fuel": 3626.6974,
      "Livestock, waste & land": 637.6475,
      "Other fuels": 811.0798,
      "Large industrial sites": 1496.6671
     },
     "gwp20": {
      "total_kt_co2e": 14315.1743,
      "per_capita_t_co2e": 11.1537,
      "sectors_kt_co2e": {
       "Agriculture": 1127.7469,
       "Commercial": 1579.4976,
       "Domestic": 3382.2497,
       "Industry": 3104.6128,
       "LULUCF": -301.0858,
       "Public Sector": 432.0973,
       "Transport": 3672.3827,
       "Waste": 1317.6731
      },
      "gases_kt_co2e": {
       "CO2": 10569.1239,
       "CH4": 3408.4091,
       "N2O": 337.6413
      },
      "fuels_kt_co2e": {
       "Electricity": 3638.3459,
       "Gas": 2134.4093,
       "Transport fuel": 3672.3827,
       "Livestock, waste & land": 1975.1001,
       "Other fuels": 848.4306,
       "Large industrial sites": 2046.5057
      }
     }
    },
    "2008": {
     "total_kt_co2e": 11751.9636,
     "population_thousands": 1293.565,
     "per_capita_t_co2e": 9.0849,
     "sectors_kt_co2e": {
      "Agriculture": 643.7347,
      "Commercial": 1514.4494,
      "Domestic": 3226.4984,
      "Industry": 2315.3243,
      "LULUCF": -332.6573,
      "Public Sector": 409.412,
      "Transport": 3497.1952,
      "Waste": 478.0069
     },
     "gases_kt_co2e": {
      "CO2": 10357.8592,
      "CH4": 1068.5066,
      "N2O": 325.5978
     },
     "fuels_kt_co2e": {
      "Electricity": 3473.0482,
      "Gas": 2039.9476,
      "Transport fuel": 3497.1952,
      "Livestock, waste & land": 604.2272,
      "Other fuels": 769.3191,
      "Large industrial sites": 1368.2263
     },
     "gwp20": {
      "total_kt_co2e": 13887.7481,
      "per_capita_t_co2e": 10.736,
      "sectors_kt_co2e": {
       "Agriculture": 1125.2905,
       "Commercial": 1592.2776,
       "Domestic": 3414.375,
       "Industry": 2811.662,
       "LULUCF": -318.2988,
       "Public Sector": 430.8478,
       "Transport": 3537.1177,
       "Waste": 1294.4763
      },
      "gases_kt_co2e": {
       "CO2": 10357.8592,
       "CH4": 3205.5197,
       "N2O": 324.3692
      },
      "fuels_kt_co2e": {
       "Electricity": 3654.4876,
       "Gas": 2155.0475,
       "Transport fuel": 3537.1177,
       "Livestock, waste & land": 1912.2478,
       "Other fuels": 805.791,
       "Large industrial sites": 1823.0565
      }
     }
    },
    "2009": {
     "total_kt_co2e": 10955.5647,
     "population_thousands": 1301.706,
     "per_capita_t_co2e": 8.4163,
     "sectors_kt_co2e": {
      "Agriculture": 619.5737,
      "Commercial": 1338.2867,
      "Domestic": 2943.2744,
      "Industry": 2186.5803,
      "LULUCF": -333.992,
      "Public Sector": 362.4436,
      "Transport": 3383.6644,
      "Waste": 455.7336
     },
     "gases_kt_co2e": {
      "CO2": 9575.7233,
      "CH4": 1060.2857,
      "N2O": 319.5559
     },
     "fuels_kt_co2e": {
      "Electricity": 3092.9849,
      "Gas": 1840.4603,
      "Transport fuel": 3383.6644,
      "Livestock, waste & land": 564.9753,
      "Other fuels": 720.4782,
      "Large industrial sites": 1353.0017
     },
     "gwp20": {
      "total_kt_co2e": 13074.9305,
      "per_capita_t_co2e": 10.0445,
      "sectors_kt_co2e": {
       "Agriculture": 1082.6861,
       "Commercial": 1413.8324,
       "Domestic": 3126.2808,
       "Industry": 2741.815,
       "LULUCF": -319.9516,
       "Public Sector": 383.0578,
       "Transport": 3424.5584,
       "Waste": 1222.6516
      },
      "gases_kt_co2e": {
       "CO2": 9575.7233,
       "CH4": 3180.8572,
       "N2O": 318.3501
      },
      "fuels_kt_co2e": {
       "Electricity": 3272.978,
       "Gas": 1946.8495,
       "Transport fuel": 3424.5584,
       "Livestock, waste & land": 1804.626,
       "Other fuels": 758.3892,
       "Large industrial sites": 1867.5293
      }
     }
    },
    "2010": {
     "total_kt_co2e": 10373.6493,
     "population_thousands": 1312.347,
     "per_capita_t_co2e": 7.9047,
     "sectors_kt_co2e": {
      "Agriculture": 615.9856,
      "Commercial": 1372.9909,
      "Domestic": 3152.8566,
      "Industry": 1417.3989,
      "LULUCF": -336.4539,
      "Public Sector": 383.6175,
      "Transport": 3356.0263,
      "Waste": 411.2274
     },
     "gases_kt_co2e": {
      "CO2": 9153.0665,
      "CH4": 900.1915,
      "N2O": 320.3914
     },
     "fuels_kt_co2e": {
      "Electricity": 3158.673,
      "Gas": 2034.2343,
      "Transport fuel": 3356.0263,
      "Livestock, waste & land": 512.5437,
      "Other fuels": 805.169,
      "Large industrial sites": 507.0031
     },
     "gwp20": {
      "total_kt_co2e": 12172.8234,
      "per_capita_t_co2e": 9.2756,
      "sectors_kt_co2e": {
       "Agriculture": 1072.0475,
       "Commercial": 1445.4389,
       "Domestic": 3341.7716,
       "Industry": 1756.2502,
       "LULUCF": -322.0151,
       "Public Sector": 404.544,
       "Transport": 3392.3455,
       "Waste": 1082.4408
      },
      "gases_kt_co2e": {
       "CO2": 9153.0665,
       "CH4": 2700.5745,
       "N2O": 319.1824
      },
      "fuels_kt_co2e": {
       "Electricity": 3328.1018,
       "Gas": 2150.9029,
       "Transport fuel": 3392.3455,
       "Livestock, waste & land": 1649.8435,
       "Other fuels": 846.1826,
       "Large industrial sites": 805.447
      }
     }
    },
    "2011": {
     "total_kt_co2e": 9539.9114,
     "population_thousands": 1322.118,
     "per_capita_t_co2e": 7.2156,
     "sectors_kt_co2e": {
      "Agriculture": 590.2845,
      "Commercial": 1253.6886,
      "Domestic": 2783.61,
      "Industry": 1192.763,
      "LULUCF": -346.3642,
      "Public Sector": 342.5748,
      "Transport": 3298.8907,
      "Waste": 424.464
     },
     "gases_kt_co2e": {
      "CO2": 8336.0986,
      "CH4": 875.0163,
      "N2O": 328.7964
     },
     "fuels_kt_co2e": {
      "Electricity": 2977.2122,
      "Gas": 1681.3089,
      "Transport fuel": 3298.8907,
      "Livestock, waste & land": 511.2304,
      "Other fuels": 716.7868,
      "Large industrial sites": 354.4824
     },
     "gwp20": {
      "total_kt_co2e": 11288.7032,
      "per_capita_t_co2e": 8.5383,
      "sectors_kt_co2e": {
       "Agriculture": 1032.2678,
       "Commercial": 1322.0671,
       "Domestic": 2960.8132,
       "Industry": 1495.0141,
       "LULUCF": -331.8542,
       "Public Sector": 362.1733,
       "Transport": 3338.7453,
       "Waste": 1109.4766
      },
      "gases_kt_co2e": {
       "CO2": 8336.0986,
       "CH4": 2625.049,
       "N2O": 327.5557
      },
      "fuels_kt_co2e": {
       "Electricity": 3139.1628,
       "Gas": 1787.7644,
       "Transport fuel": 3338.7453,
       "Livestock, waste & land": 1648.5567,
       "Other fuels": 756.5163,
       "Large industrial sites": 617.9578
      }
     }
    },
    "2012": {
     "total_kt_co2e": 9848.9064,
     "population_thousands": 1331.572,
     "per_capita_t_co2e": 7.3965,
     "sectors_kt_co2e": {
      "Agriculture": 608.1992,
      "Commercial": 1322.5214,
      "Domestic": 2992.6321,
      "Industry": 1217.2433,
      "LULUCF": -333.4893,
      "Public Sector": 362.7326,
      "Transport": 3259.9402,
      "Waste": 419.1269
     },
     "gases_kt_co2e": {
      "CO2": 8647.3654,
      "CH4": 864.9597,
      "N2O": 336.5814
     },
     "fuels_kt_co2e": {
      "Electricity": 3144.9231,
      "Gas": 1851.6725,
      "Transport fuel": 3259.9402,
      "Livestock, waste & land": 512.0206,
      "Other fuels": 713.3972,
      "Large industrial sites": 366.9528
     },
     "gwp20": {
      "total_kt_co2e": 11577.5557,
      "per_capita_t_co2e": 8.6947,
      "sectors_kt_co2e": {
       "Agriculture": 1044.2344,
       "Commercial": 1386.695,
       "Domestic": 3180.1613,
       "Industry": 1524.2999,
       "LULUCF": -319.0956,
       "Public Sector": 382.9426,
       "Transport": 3294.0685,
       "Waste": 1084.2496
      },
      "gases_kt_co2e": {
       "CO2": 8647.3654,
       "CH4": 2594.879,
       "N2O": 335.3113
      },
      "fuels_kt_co2e": {
       "Electricity": 3290.0801,
       "Gas": 1980.876,
       "Transport fuel": 3294.0685,
       "Livestock, waste & land": 1623.4091,
       "Other fuels": 751.6235,
       "Large industrial sites": 637.4984
      }
     }
    },
    "2013": {
     "total_kt_co2e": 9578.2369,
     "population_thousands": 1339.946,
     "per_capita_t_co2e": 7.1482,
     "sectors_kt_co2e": {
      "Agriculture": 597.7703,
      "Commercial": 1236.0211,
      "Domestic": 2913.345,
      "Industry": 1204.7359,
      "LULUCF": -352.5015,
      "Public Sector": 353.7455,
      "Transport": 3221.2288,
      "Waste": 403.8918
     },
     "gases_kt_co2e": {
      "CO2": 8415.7935,
      "CH4": 833.477,
      "N2O": 328.9665
     },
     "fuels_kt_co2e": {
      "Electricity": 2869.1492,
      "Gas": 1911.2852,
      "Transport fuel": 3221.2288,
      "Livestock, waste & land": 471.5146,
      "Other fuels": 732.9633,
      "Large industrial sites": 372.0959
     },
     "gwp20": {
      "total_kt_co2e": 11243.9496,
      "per_capita_t_co2e": 8.3913,
      "sectors_kt_co2e": {
       "Agriculture": 1023.8253,
       "Commercial": 1287.3053,
       "Domestic": 3080.1809,
       "Industry": 1509.4658,
       "LULUCF": -338.6338,
       "Public Sector": 371.5647,
       "Transport": 3254.2513,
       "Waste": 1055.9901
      },
      "gases_kt_co2e": {
       "CO2": 8415.7935,
       "CH4": 2500.4309,
       "N2O": 327.7251
      },
      "fuels_kt_co2e": {
       "Electricity": 2978.6953,
       "Gas": 2032.767,
       "Transport fuel": 3254.2513,
       "Livestock, waste & land": 1559.7368,
       "Other fuels": 772.682,
       "Large industrial sites": 645.8173
      }
     }
    },
    "2014": {
     "total_kt_co2e": 8611.5606,
     "population_thousands": 1349.948,
     "per_capita_t_co2e": 6.3792,
     "sectors_kt_co2e": {
      "Agriculture": 563.576,
      "Commercial": 1074.4366,
      "Domestic": 2497.6037,
      "Industry": 848.7813,
      "LULUCF": -350.5159,
      "Public Sector": 306.0845,
      "Transport": 3290.8308,
      "Waste": 380.7636
     },
     "gases_kt_co2e": {
      "CO2": 7613.8789,
      "CH4": 671.4108,
      "N2O": 326.2709
     },
     "fuels_kt_co2e": {
      "Electricity": 2446.2453,
      "Gas": 1622.7925,
      "Transport fuel": 3290.8308,
      "Livestock, waste & land": 451.4562,
      "Other fuels": 697.9814,
      "Large industrial sites": 102.2544
     },
     "gwp20": {
      "total_kt_co2e": 9953.151,
      "per_capita_t_co2e": 7.373,
      "sectors_kt_co2e": {
       "Agriculture": 991.5857,
       "Commercial": 1125.914,
       "Domestic": 2654.5431,
       "Industry": 888.7218,
       "LULUCF": -336.2288,
       "Public Sector": 323.0805,
       "Transport": 3323.0469,
       "Waste": 982.4878
      },
      "gases_kt_co2e": {
       "CO2": 7613.8789,
       "CH4": 2014.2323,
       "N2O": 325.0397
      },
      "fuels_kt_co2e": {
       "Electricity": 2558.7218,
       "Gas": 1731.849,
       "Transport fuel": 3323.0469,
       "Livestock, waste & land": 1492.0722,
       "Other fuels": 736.239,
       "Large industrial sites": 111.2219
      }
     }
    },
    "2015": {
     "total_kt_co2e": 8300.5414,
     "population_thousands": 1358.341,
     "per_capita_t_co2e": 6.1108,
     "sectors_kt_co2e": {
      "Agriculture": 585.153,
      "Commercial": 936.4734,
      "Domestic": 2395.7595,
      "Industry": 741.8447,
      "LULUCF": -365.1929,
      "Public Sector": 274.5497,
      "Transport": 3329.7566,
      "Waste": 402.1974
     },
     "gases_kt_co2e": {
      "CO2": 7299.473,
      "CH4": 675.7008,
      "N2O": 325.3676
     },
     "fuels_kt_co2e": {
      "Electricity": 2080.9602,
      "Gas": 1680.2247,
      "Transport fuel": 3329.7566,
      "Livestock, waste & land": 448.4347,
      "Other fuels": 708.6308,
      "Large industrial sites": 52.5344
     },
     "gwp20": {
      "total_kt_co2e": 9650.715,
      "per_capita_t_co2e": 7.1048,
      "sectors_kt_co2e": {
       "Agriculture": 998.7053,
       "Commercial": 983.8377,
       "Domestic": 2549.6357,
       "Industry": 772.0226,
       "LULUCF": -351.2941,
       "Public Sector": 290.061,
       "Transport": 3361.2912,
       "Waste": 1046.4556
      },
      "gases_kt_co2e": {
       "CO2": 7299.473,
       "CH4": 2027.1023,
       "N2O": 324.1398
      },
      "fuels_kt_co2e": {
       "Electricity": 2182.9866,
       "Gas": 1788.5835,
       "Transport fuel": 3361.2912,
       "Livestock, waste & land": 1516.5142,
       "Other fuels": 747.8508,
       "Large industrial sites": 53.4888
      }
     }
    },
    "2016": {
     "total_kt_co2e": 7994.6323,
     "population_thousands": 1368.397,
     "per_capita_t_co2e": 5.8423,
     "sectors_kt_co2e": {
      "Agriculture": 560.5124,
      "Commercial": 776.7921,
      "Domestic": 2277.5821,
      "Industry": 686.0261,
      "LULUCF": -348.4521,
      "Public Sector": 227.689,
      "Transport": 3434.7321,
      "Waste": 379.7506
     },
     "gases_kt_co2e": {
      "CO2": 7044.2459,
      "CH4": 631.8583,
      "N2O": 318.5281
     },
     "fuels_kt_co2e": {
      "Electricity": 1672.3101,
      "Gas": 1717.1254,
      "Transport fuel": 3434.7321,
      "Livestock, waste & land": 427.8585,
      "Other fuels": 682.3331,
      "Large industrial sites": 60.2732
     },
     "gwp20": {
      "total_kt_co2e": 9257.147,
      "per_capita_t_co2e": 6.765,
      "sectors_kt_co2e": {
       "Agriculture": 959.5566,
       "Commercial": 816.4385,
       "Domestic": 2417.2383,
       "Industry": 713.5157,
       "LULUCF": -333.7979,
       "Public Sector": 239.7944,
       "Transport": 3466.5511,
       "Waste": 977.8503
      },
      "gases_kt_co2e": {
       "CO2": 7044.2459,
       "CH4": 1895.575,
       "N2O": 317.3261
      },
      "fuels_kt_co2e": {
       "Electricity": 1755.7483,
       "Gas": 1814.6686,
       "Transport fuel": 3466.5511,
       "Livestock, waste & land": 1436.3959,
       "Other fuels": 721.0857,
       "Large industrial sites": 62.6973
      }
     }
    },
    "2017": {
     "total_kt_co2e": 7748.8545,
     "population_thousands": 1373.783,
     "per_capita_t_co2e": 5.6405,
     "sectors_kt_co2e": {
      "Agriculture": 567.5791,
      "Commercial": 625.3007,
      "Domestic": 2141.1993,
      "Industry": 689.2866,
      "LULUCF": -362.4668,
      "Public Sector": 231.2482,
      "Transport": 3456.9705,
      "Waste": 399.7369
     },
     "gases_kt_co2e": {
      "CO2": 6779.8076,
      "CH4": 641.7692,
      "N2O": 327.2777
     },
     "fuels_kt_co2e": {
      "Electricity": 1472.6953,
      "Gas": 1639.5678,
      "Transport fuel": 3456.9705,
      "Livestock, waste & land": 439.1525,
      "Other fuels": 670.8075,
      "Large industrial sites": 69.6609
     },
     "gwp20": {
      "total_kt_co2e": 9031.158,
      "per_capita_t_co2e": 6.5739,
      "sectors_kt_co2e": {
       "Agriculture": 964.8895,
       "Commercial": 659.0788,
       "Domestic": 2271.6041,
       "Industry": 716.8264,
       "LULUCF": -348.6463,
       "Public Sector": 243.7497,
       "Transport": 3491.491,
       "Waste": 1032.1648
      },
      "gases_kt_co2e": {
       "CO2": 6779.8076,
       "CH4": 1925.3077,
       "N2O": 326.0427
      },
      "fuels_kt_co2e": {
       "Electricity": 1549.4113,
       "Gas": 1726.6609,
       "Transport fuel": 3491.491,
       "Livestock, waste & land": 1479.0765,
       "Other fuels": 712.2191,
       "Large industrial sites": 72.299
      }
     }
    },
    "2018": {
     "total_kt_co2e": 7644.8453,
     "population_thousands": 1378.177,
     "per_capita_t_co2e": 5.5471,
     "sectors_kt_co2e": {
      "Agriculture": 520.3442,
      "Commercial": 755.0311,
      "Domestic": 2105.5354,
      "Industry": 644.9345,
      "LULUCF": -360.053,
      "Public Sector": 212.5973,
      "Transport": 3379.1015,
      "Waste": 387.3543
     },
     "gases_kt_co2e": {
      "CO2": 6691.3774,
      "CH4": 632.4446,
      "N2O": 321.0232
     },
     "fuels_kt_co2e": {
      "Electricity": 1352.3999,
      "Gas": 1747.8513,
      "Transport fuel": 3379.1015,
      "Livestock, waste & land": 422.4176,
      "Other fuels": 674.0939,
      "Large industrial sites": 68.9812
     },
     "gwp20": {
      "total_kt_co2e": 8908.5231,
      "per_capita_t_co2e": 6.464,
      "sectors_kt_co2e": {
       "Agriculture": 917.8076,
       "Commercial": 795.2979,
       "Domestic": 2235.6593,
       "Industry": 671.3571,
       "LULUCF": -345.8929,
       "Public Sector": 223.4784,
       "Transport": 3416.047,
       "Waste": 994.7687
      },
      "gases_kt_co2e": {
       "CO2": 6691.3774,
       "CH4": 1897.3338,
       "N2O": 319.8118
      },
      "fuels_kt_co2e": {
       "Electricity": 1425.1056,
       "Gas": 1839.2015,
       "Transport fuel": 3416.047,
       "Livestock, waste & land": 1438.2731,
       "Other fuels": 718.5837,
       "Large industrial sites": 71.3121
      }
     }
    },
    "2019": {
     "total_kt_co2e": 7180.8418,
     "population_thousands": 1384.378,
     "per_capita_t_co2e": 5.1871,
     "sectors_kt_co2e": {
      "Agriculture": 532.0027,
      "Commercial": 646.6666,
      "Domestic": 2009.7876,
      "Industry": 613.2506,
      "LULUCF": -364.0669,
      "Public Sector": 184.1333,
      "Transport": 3269.2388,
      "Waste": 289.8291
     },
     "gases_kt_co2e": {
      "CO2": 6323.397,
      "CH4": 524.6742,
      "N2O": 332.7705
     },
     "fuels_kt_co2e": {
      "Electricity": 1207.0202,
      "Gas": 1654.1833,
      "Transport fuel": 3269.2388,
      "Livestock, waste & land": 328.5204,
      "Other fuels": 646.1509,
      "Large industrial sites": 75.728
     },
     "gwp20": {
      "total_kt_co2e": 8228.9342,
      "per_capita_t_co2e": 5.9441,
      "sectors_kt_co2e": {
       "Agriculture": 920.2893,
       "Commercial": 684.6673,
       "Domestic": 2139.5113,
       "Industry": 638.7323,
       "LULUCF": -350.1656,
       "Public Sector": 194.0951,
       "Transport": 3302.8941,
       "Waste": 698.9104
      },
      "gases_kt_co2e": {
       "CO2": 6323.397,
       "CH4": 1574.0225,
       "N2O": 331.5148
      },
      "fuels_kt_co2e": {
       "Electricity": 1279.9605,
       "Gas": 1740.7261,
       "Transport fuel": 3302.8941,
       "Livestock, waste & land": 1136.6247,
       "Other fuels": 690.918,
       "Large industrial sites": 77.8109
      }
     }
    },
    "2020": {
     "total_kt_co2e": 6393.2665,
     "population_thousands": 1391.311,
     "per_capita_t_co2e": 4.5951,
     "sectors_kt_co2e": {
      "Agriculture": 507.6941,
      "Commercial": 569.7337,
      "Domestic": 1994.3224,
      "Industry": 559.9739,
      "LULUCF": -369.6099,
      "Public Sector": 177.2279,
      "Transport": 2686.5493,
      "Waste": 267.3751
     },
     "gases_kt_co2e": {
      "CO2": 5600.3235,
      "CH4": 482.6623,
      "N2O": 310.2806
     },
     "fuels_kt_co2e": {
      "Electricity": 1056.4266,
      "Gas": 1654.892,
      "Transport fuel": 2686.5493,
      "Livestock, waste & land": 270.0747,
      "Other fuels": 656.2559,
      "Large industrial sites": 69.068
     },
     "gwp20": {
      "total_kt_co2e": 7357.4202,
      "per_capita_t_co2e": 5.2881,
      "sectors_kt_co2e": {
       "Agriculture": 876.7494,
       "Commercial": 602.5813,
       "Domestic": 2121.5802,
       "Industry": 582.0335,
       "LULUCF": -356.4196,
       "Public Sector": 186.4704,
       "Transport": 2713.5452,
       "Waste": 630.8798
      },
      "gases_kt_co2e": {
       "CO2": 5600.3235,
       "CH4": 1447.9869,
       "N2O": 309.1098
      },
      "fuels_kt_co2e": {
       "Electricity": 1121.7481,
       "Gas": 1736.7904,
       "Transport fuel": 2713.5452,
       "Livestock, waste & land": 1012.5951,
       "Other fuels": 702.5837,
       "Large industrial sites": 70.1578
      }
     }
    },
    "2021": {
     "total_kt_co2e": 6715.4904,
     "population_thousands": 1406.11,
     "per_capita_t_co2e": 4.7759,
     "sectors_kt_co2e": {
      "Agriculture": 508.6705,
      "Commercial": 649.209,
      "Domestic": 2017.6799,
      "Industry": 585.786,
      "LULUCF": -354.6436,
      "Public Sector": 193.0508,
      "Transport": 2841.4412,
      "Waste": 274.2966
     },
     "gases_kt_co2e": {
      "CO2": 5917.5857,
      "CH4": 480.0913,
      "N2O": 317.8133
     },
     "fuels_kt_co2e": {
      "Electricity": 1142.885,
      "Gas": 1709.5156,
      "Transport fuel": 2841.4412,
      "Livestock, waste & land": 295.7718,
      "Other fuels": 659.7334,
      "Large industrial sites": 66.1433
     },
     "gwp20": {
      "total_kt_co2e": 7674.4737,
      "per_capita_t_co2e": 5.4579,
      "sectors_kt_co2e": {
       "Agriculture": 871.9205,
       "Commercial": 684.0706,
       "Domestic": 2138.1499,
       "Industry": 606.8356,
       "LULUCF": -340.682,
       "Public Sector": 202.3814,
       "Transport": 2864.55,
       "Waste": 647.2477
      },
      "gases_kt_co2e": {
       "CO2": 5917.5857,
       "CH4": 1440.274,
       "N2O": 316.614
      },
      "fuels_kt_co2e": {
       "Electricity": 1208.358,
       "Gas": 1785.1461,
       "Transport fuel": 2864.55,
       "Livestock, waste & land": 1043.0275,
       "Other fuels": 705.8824,
       "Large industrial sites": 67.5096
      }
     }
    },
    "2022": {
     "total_kt_co2e": 6257.7287,
     "population_thousands": 1417.953,
     "per_capita_t_co2e": 4.4132,
     "sectors_kt_co2e": {
      "Agriculture": 462.4507,
      "Commercial": 631.9729,
      "Domestic": 1733.8054,
      "Industry": 470.0291,
      "LULUCF": -342.678,
      "Public Sector": 172.1217,
      "Transport": 2853.2385,
      "Waste": 276.7884
     },
     "gases_kt_co2e": {
      "CO2": 5491.2182,
      "CH4": 464.2952,
      "N2O": 302.2153
     },
     "fuels_kt_co2e": {
      "Electricity": 1079.7817,
      "Gas": 1424.8386,
      "Transport fuel": 2853.2385,
      "Livestock, waste & land": 289.9559,
      "Other fuels": 546.6634,
      "Large industrial sites": 63.2505
     },
     "gwp20": {
      "total_kt_co2e": 7185.1787,
      "per_capita_t_co2e": 5.0673,
      "sectors_kt_co2e": {
       "Agriculture": 811.4802,
       "Commercial": 666.2074,
       "Domestic": 1843.1017,
       "Industry": 487.256,
       "LULUCF": -328.2647,
       "Public Sector": 180.7785,
       "Transport": 2873.4865,
       "Waste": 651.1331
      },
      "gases_kt_co2e": {
       "CO2": 5491.2182,
       "CH4": 1392.8856,
       "N2O": 301.0749
      },
      "fuels_kt_co2e": {
       "Electricity": 1141.2174,
       "Gas": 1490.4177,
       "Transport fuel": 2873.4865,
       "Livestock, waste & land": 1025.406,
       "Other fuels": 590.1761,
       "Large industrial sites": 64.475
      }
     }
    },
    "2023": {
     "total_kt_co2e": 5985.9339,
     "population_thousands": 1433.542,
     "per_capita_t_co2e": 4.1756,
     "sectors_kt_co2e": {
      "Agriculture": 468.8067,
      "Commercial": 547.0472,
      "Domestic": 1612.9663,
      "Industry": 426.5982,
      "LULUCF": -359.3292,
      "Public Sector": 153.0661,
      "Transport": 2827.2022,
      "Waste": 309.5764
     },
     "gases_kt_co2e": {
      "CO2": 5210.4769,
      "CH4": 476.5567,
      "N2O": 298.9004
     },
     "fuels_kt_co2e": {
      "Electricity": 919.0458,
      "Gas": 1308.4224,
      "Transport fuel": 2827.2022,
      "Livestock, waste & land": 292.1976,
      "Other fuels": 579.1144,
      "Large industrial sites": 59.9515
     },
     "gwp20": {
      "total_kt_co2e": 6937.9192,
      "per_capita_t_co2e": 4.8397,
      "sectors_kt_co2e": {
       "Agriculture": 797.5807,
       "Commercial": 577.3411,
       "Domestic": 1713.834,
       "Industry": 442.2672,
       "LULUCF": -346.0357,
       "Public Sector": 160.8043,
       "Transport": 2847.1024,
       "Waste": 745.0252
      },
      "gases_kt_co2e": {
       "CO2": 5210.4769,
       "CH4": 1429.67,
       "N2O": 297.7725
      },
      "fuels_kt_co2e": {
       "Electricity": 973.7362,
       "Gas": 1367.7058,
       "Transport fuel": 2847.1024,
       "Livestock, waste & land": 1067.3859,
       "Other fuels": 620.846,
       "Large industrial sites": 61.1431
      }
     }
    },
    "2024": {
     "total_kt_co2e": 5898.693,
     "population_thousands": 1447.214,
     "per_capita_t_co2e": 4.0759,
     "sectors_kt_co2e": {
      "Agriculture": 471.2735,
      "Commercial": 489.8637,
      "Domestic": 1639.1295,
      "Industry": 391.3823,
      "LULUCF": -354.2724,
      "Public Sector": 149.1805,
      "Transport": 2825.3072,
      "Waste": 286.8287
     },
     "gases_kt_co2e": {
      "CO2": 5153.9026,
      "CH4": 449.4698,
      "N2O": 295.3207
     },
     "fuels_kt_co2e": {
      "Electricity": 773.1883,
      "Gas": 1402.159,
      "Transport fuel": 2825.3072,
      "Livestock, waste & land": 263.0766,
      "Other fuels": 578.5853,
      "Large industrial sites": 56.3766
     },
     "gwp20": {
      "total_kt_co2e": 6796.5183,
      "per_capita_t_co2e": 4.6963,
      "sectors_kt_co2e": {
       "Agriculture": 792.9508,
       "Commercial": 518.8793,
       "Domestic": 1741.3575,
       "Industry": 409.1581,
       "LULUCF": -340.9981,
       "Public Sector": 156.7616,
       "Transport": 2844.7629,
       "Waste": 673.6462
      },
      "gases_kt_co2e": {
       "CO2": 5153.9026,
       "CH4": 1348.4095,
       "N2O": 294.2063
      },
      "fuels_kt_co2e": {
       "Electricity": 824.4592,
       "Gas": 1464.6199,
       "Transport fuel": 2844.7629,
       "Livestock, waste & land": 982.2925,
       "Other fuels": 622.8522,
       "Large industrial sites": 57.5316
      }
     }
    }
   }
  },
  "winchester": {
   "name": "Winchester",
   "las": [
    "Winchester"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 1283.6671,
     "population_thousands": 109.947,
     "per_capita_t_co2e": 11.6753,
     "sectors_kt_co2e": {
      "Agriculture": 140.0389,
      "Commercial": 200.5486,
      "Domestic": 308.7179,
      "Industry": 61.1561,
      "LULUCF": -33.9558,
      "Public Sector": 76.745,
      "Transport": 481.8895,
      "Waste": 48.5269
     },
     "gases_kt_co2e": {
      "CO2": 1101.1076,
      "CH4": 123.106,
      "N2O": 59.4535
     },
     "fuels_kt_co2e": {
      "Electricity": 352.4624,
      "Gas": 212.1858,
      "Transport fuel": 481.8895,
      "Livestock, waste & land": 122.3285,
      "Other fuels": 114.8009,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1529.6546,
      "per_capita_t_co2e": 13.9127,
      "sectors_kt_co2e": {
       "Agriculture": 249.5937,
       "Commercial": 212.41,
       "Domestic": 327.802,
       "Industry": 63.5289,
       "LULUCF": -31.5202,
       "Public Sector": 81.2561,
       "Transport": 488.1786,
       "Waste": 138.4055
      },
      "gases_kt_co2e": {
       "CO2": 1101.1076,
       "CH4": 369.318,
       "N2O": 59.2292
      },
      "fuels_kt_co2e": {
       "Electricity": 373.9974,
       "Gas": 225.2802,
       "Transport fuel": 488.1786,
       "Livestock, waste & land": 323.3377,
       "Other fuels": 118.8607,
       "Large industrial sites": 0.0
      }
     }
    },
    "2006": {
     "total_kt_co2e": 1259.2108,
     "population_thousands": 110.628,
     "per_capita_t_co2e": 11.3824,
     "sectors_kt_co2e": {
      "Agriculture": 139.6878,
      "Commercial": 194.686,
      "Domestic": 312.6749,
      "Industry": 59.2888,
      "LULUCF": -34.6868,
      "Public Sector": 61.8086,
      "Transport": 477.9406,
      "Waste": 47.8109
     },
     "gases_kt_co2e": {
      "CO2": 1079.5682,
      "CH4": 120.9524,
      "N2O": 58.6902
     },
     "fuels_kt_co2e": {
      "Electricity": 365.6874,
      "Gas": 182.2189,
      "Transport fuel": 477.9406,
      "Livestock, waste & land": 120.9999,
      "Other fuels": 112.3641,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1500.8942,
      "per_capita_t_co2e": 13.567,
      "sectors_kt_co2e": {
       "Agriculture": 250.5451,
       "Commercial": 205.0545,
       "Domestic": 330.964,
       "Industry": 61.4381,
       "LULUCF": -32.2815,
       "Public Sector": 65.2013,
       "Transport": 483.7944,
       "Waste": 136.1783
      },
      "gases_kt_co2e": {
       "CO2": 1079.5682,
       "CH4": 362.8573,
       "N2O": 58.4687
      },
      "fuels_kt_co2e": {
       "Electricity": 385.4815,
       "Gas": 193.4649,
       "Transport fuel": 483.7944,
       "Livestock, waste & land": 321.8591,
       "Other fuels": 116.2942,
       "Large industrial sites": 0.0
      }
     }
    },
    "2007": {
     "total_kt_co2e": 1234.4102,
     "population_thousands": 111.82,
     "per_capita_t_co2e": 11.0393,
     "sectors_kt_co2e": {
      "Agriculture": 137.003,
      "Commercial": 194.2663,
      "Domestic": 296.9481,
      "Industry": 60.5215,
      "LULUCF": -36.1908,
      "Public Sector": 59.5194,
      "Transport": 482.7947,
      "Waste": 39.548
     },
     "gases_kt_co2e": {
      "CO2": 1068.714,
      "CH4": 108.7061,
      "N2O": 56.9903
     },
     "fuels_kt_co2e": {
      "Electricity": 364.9952,
      "Gas": 170.5943,
      "Transport fuel": 482.7947,
      "Livestock, waste & land": 106.5873,
      "Other fuels": 109.4388,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1451.6075,
      "per_capita_t_co2e": 12.9816,
      "sectors_kt_co2e": {
       "Agriculture": 242.2473,
       "Commercial": 204.192,
       "Domestic": 314.0611,
       "Industry": 62.5522,
       "LULUCF": -33.7682,
       "Public Sector": 62.6892,
       "Transport": 488.5819,
       "Waste": 111.052
      },
      "gases_kt_co2e": {
       "CO2": 1068.714,
       "CH4": 326.1182,
       "N2O": 56.7753
      },
      "fuels_kt_co2e": {
       "Electricity": 383.8705,
       "Gas": 180.9153,
       "Transport fuel": 488.5819,
       "Livestock, waste & land": 284.9891,
       "Other fuels": 113.2507,
       "Large industrial sites": 0.0
      }
     }
    },
    "2008": {
     "total_kt_co2e": 1228.8758,
     "population_thousands": 113.267,
     "per_capita_t_co2e": 10.8494,
     "sectors_kt_co2e": {
      "Agriculture": 142.1826,
      "Commercial": 198.7804,
      "Domestic": 303.777,
      "Industry": 54.4062,
      "LULUCF": -38.9554,
      "Public Sector": 60.3107,
      "Transport": 468.8019,
      "Waste": 39.5724
     },
     "gases_kt_co2e": {
      "CO2": 1063.6597,
      "CH4": 108.0335,
      "N2O": 57.1825
     },
     "fuels_kt_co2e": {
      "Electricity": 372.3098,
      "Gas": 174.5169,
      "Transport fuel": 468.8019,
      "Livestock, waste & land": 104.3555,
      "Other fuels": 108.8916,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1444.727,
      "per_capita_t_co2e": 12.7551,
      "sectors_kt_co2e": {
       "Agriculture": 246.793,
       "Commercial": 208.9571,
       "Domestic": 320.6842,
       "Industry": 56.4419,
       "LULUCF": -36.5809,
       "Public Sector": 63.473,
       "Transport": 473.8861,
       "Waste": 111.0726
      },
      "gases_kt_co2e": {
       "CO2": 1063.6597,
       "CH4": 324.1004,
       "N2O": 56.9667
      },
      "fuels_kt_co2e": {
       "Electricity": 391.7601,
       "Gas": 184.3637,
       "Transport fuel": 473.8861,
       "Livestock, waste & land": 282.0455,
       "Other fuels": 112.6715,
       "Large industrial sites": 0.0
      }
     }
    },
    "2009": {
     "total_kt_co2e": 1146.6956,
     "population_thousands": 114.505,
     "per_capita_t_co2e": 10.0144,
     "sectors_kt_co2e": {
      "Agriculture": 138.3967,
      "Commercial": 183.8573,
      "Domestic": 279.4943,
      "Industry": 50.5292,
      "LULUCF": -38.1224,
      "Public Sector": 55.9365,
      "Transport": 451.5533,
      "Waste": 25.0507
     },
     "gases_kt_co2e": {
      "CO2": 998.6787,
      "CH4": 91.1413,
      "N2O": 56.8755
     },
     "fuels_kt_co2e": {
      "Electricity": 340.8452,
      "Gas": 161.0908,
      "Transport fuel": 451.5533,
      "Livestock, waste & land": 87.8325,
      "Other fuels": 105.3737,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1328.7636,
      "per_capita_t_co2e": 11.6044,
      "sectors_kt_co2e": {
       "Agriculture": 238.4069,
       "Commercial": 194.2342,
       "Domestic": 296.1056,
       "Industry": 52.6489,
       "LULUCF": -35.7977,
       "Public Sector": 59.1222,
       "Transport": 456.8036,
       "Waste": 67.2399
      },
      "gases_kt_co2e": {
       "CO2": 998.6787,
       "CH4": 273.424,
       "N2O": 56.6609
      },
      "fuels_kt_co2e": {
       "Electricity": 360.6803,
       "Gas": 170.4027,
       "Transport fuel": 456.8036,
       "Livestock, waste & land": 231.5209,
       "Other fuels": 109.356,
       "Large industrial sites": 0.0
      }
     }
    },
    "2010": {
     "total_kt_co2e": 1179.2354,
     "population_thousands": 115.789,
     "per_capita_t_co2e": 10.1843,
     "sectors_kt_co2e": {
      "Agriculture": 141.0142,
      "Commercial": 190.2943,
      "Domestic": 301.728,
      "Industry": 55.2705,
      "LULUCF": -38.5773,
      "Public Sector": 59.3348,
      "Transport": 446.9078,
      "Waste": 23.2631
     },
     "gases_kt_co2e": {
      "CO2": 1030.8403,
      "CH4": 89.5857,
      "N2O": 58.8093
     },
     "fuels_kt_co2e": {
      "Electricity": 352.0851,
      "Gas": 177.7275,
      "Transport fuel": 446.9078,
      "Livestock, waste & land": 87.5718,
      "Other fuels": 114.9432,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1358.1848,
      "per_capita_t_co2e": 11.7298,
      "sectors_kt_co2e": {
       "Agriculture": 242.1317,
       "Commercial": 200.3145,
       "Domestic": 318.9259,
       "Industry": 57.3675,
       "LULUCF": -36.2133,
       "Public Sector": 62.574,
       "Transport": 451.5477,
       "Waste": 61.5368
      },
      "gases_kt_co2e": {
       "CO2": 1030.8403,
       "CH4": 268.7572,
       "N2O": 58.5874
      },
      "fuels_kt_co2e": {
       "Electricity": 370.9706,
       "Gas": 187.9206,
       "Transport fuel": 451.5477,
       "Livestock, waste & land": 228.4977,
       "Other fuels": 119.2483,
       "Large industrial sites": 0.0
      }
     }
    },
    "2011": {
     "total_kt_co2e": 1112.3453,
     "population_thousands": 116.82,
     "per_capita_t_co2e": 9.5219,
     "sectors_kt_co2e": {
      "Agriculture": 134.9852,
      "Commercial": 174.9497,
      "Domestic": 266.0683,
      "Industry": 52.1564,
      "LULUCF": -39.75,
      "Public Sector": 52.6677,
      "Transport": 444.0954,
      "Waste": 27.1726
     },
     "gases_kt_co2e": {
      "CO2": 961.877,
      "CH4": 91.0375,
      "N2O": 59.4309
     },
     "fuels_kt_co2e": {
      "Electricity": 331.8697,
      "Gas": 147.2187,
      "Transport fuel": 444.0954,
      "Livestock, waste & land": 89.0112,
      "Other fuels": 100.1504,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1294.196,
      "per_capita_t_co2e": 11.0785,
      "sectors_kt_co2e": {
       "Agriculture": 232.4125,
       "Commercial": 184.4482,
       "Domestic": 282.2432,
       "Industry": 54.2164,
       "LULUCF": -37.3784,
       "Public Sector": 55.6789,
       "Transport": 449.2619,
       "Waste": 73.3133
      },
      "gases_kt_co2e": {
       "CO2": 961.877,
       "CH4": 273.1124,
       "N2O": 59.2067
      },
      "fuels_kt_co2e": {
       "Electricity": 349.9224,
       "Gas": 156.5401,
       "Transport fuel": 449.2619,
       "Livestock, waste & land": 234.1696,
       "Other fuels": 104.3021,
       "Large industrial sites": 0.0
      }
     }
    },
    "2012": {
     "total_kt_co2e": 1149.6777,
     "population_thousands": 117.789,
     "per_capita_t_co2e": 9.7605,
     "sectors_kt_co2e": {
      "Agriculture": 140.4905,
      "Commercial": 187.7053,
      "Domestic": 284.8867,
      "Industry": 53.9474,
      "LULUCF": -38.0208,
      "Public Sector": 57.6322,
      "Transport": 436.0423,
      "Waste": 26.9941
     },
     "gases_kt_co2e": {
      "CO2": 999.1027,
      "CH4": 91.4492,
      "N2O": 59.1257
     },
     "fuels_kt_co2e": {
      "Electricity": 353.5055,
      "Gas": 164.9595,
      "Transport fuel": 436.0423,
      "Livestock, waste & land": 90.1933,
      "Other fuels": 104.977,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1332.3529,
      "per_capita_t_co2e": 11.3114,
      "sectors_kt_co2e": {
       "Agriculture": 239.224,
       "Commercial": 196.7162,
       "Domestic": 301.8876,
       "Industry": 55.8468,
       "LULUCF": -35.6717,
       "Public Sector": 60.8508,
       "Transport": 440.4216,
       "Waste": 73.0776
      },
      "gases_kt_co2e": {
       "CO2": 999.1027,
       "CH4": 274.3476,
       "N2O": 58.9026
      },
      "fuels_kt_co2e": {
       "Electricity": 369.8219,
       "Gas": 176.4699,
       "Transport fuel": 440.4216,
       "Livestock, waste & land": 236.5708,
       "Other fuels": 109.0688,
       "Large industrial sites": 0.0
      }
     }
    },
    "2013": {
     "total_kt_co2e": 1114.2454,
     "population_thousands": 118.736,
     "per_capita_t_co2e": 9.3842,
     "sectors_kt_co2e": {
      "Agriculture": 138.4366,
      "Commercial": 173.3966,
      "Domestic": 278.4453,
      "Industry": 52.6492,
      "LULUCF": -40.6382,
      "Public Sector": 55.4491,
      "Transport": 433.8872,
      "Waste": 22.6196
     },
     "gases_kt_co2e": {
      "CO2": 970.9615,
      "CH4": 84.3095,
      "N2O": 58.9744
     },
     "fuels_kt_co2e": {
      "Electricity": 321.5012,
      "Gas": 169.754,
      "Transport fuel": 433.8872,
      "Livestock, waste & land": 82.0636,
      "Other fuels": 107.0394,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1282.642,
      "per_capita_t_co2e": 10.8025,
      "sectors_kt_co2e": {
       "Agriculture": 236.7397,
       "Commercial": 180.4654,
       "Domestic": 293.6474,
       "Industry": 54.192,
       "LULUCF": -38.3716,
       "Public Sector": 58.2362,
       "Transport": 438.1566,
       "Waste": 59.5763
      },
      "gases_kt_co2e": {
       "CO2": 970.9615,
       "CH4": 252.9286,
       "N2O": 58.7519
      },
      "fuels_kt_co2e": {
       "Electricity": 333.7763,
       "Gas": 180.5437,
       "Transport fuel": 438.1566,
       "Livestock, waste & land": 218.8792,
       "Other fuels": 111.2861,
       "Large industrial sites": 0.0
      }
     }
    },
    "2014": {
     "total_kt_co2e": 1047.4847,
     "population_thousands": 119.937,
     "per_capita_t_co2e": 8.7336,
     "sectors_kt_co2e": {
      "Agriculture": 131.3492,
      "Commercial": 148.8762,
      "Domestic": 239.6127,
      "Industry": 47.0813,
      "LULUCF": -40.4798,
      "Public Sector": 48.9251,
      "Transport": 445.963,
      "Waste": 26.157
     },
     "gases_kt_co2e": {
      "CO2": 900.4376,
      "CH4": 88.3743,
      "N2O": 58.6729
     },
     "fuels_kt_co2e": {
      "Electricity": 269.7289,
      "Gas": 147.8103,
      "Transport fuel": 445.963,
      "Livestock, waste & land": 86.5861,
      "Other fuels": 97.3963,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1224.0121,
      "per_capita_t_co2e": 10.2055,
      "sectors_kt_co2e": {
       "Agriculture": 232.0246,
       "Commercial": 155.9516,
       "Domestic": 254.0131,
       "Industry": 48.6635,
       "LULUCF": -38.1595,
       "Public Sector": 51.6629,
       "Transport": 450.1542,
       "Waste": 69.7017
      },
      "gases_kt_co2e": {
       "CO2": 900.4376,
       "CH4": 265.123,
       "N2O": 58.4514
      },
      "fuels_kt_co2e": {
       "Electricity": 282.1309,
       "Gas": 157.7436,
       "Transport fuel": 450.1542,
       "Livestock, waste & land": 232.4976,
       "Other fuels": 101.4856,
       "Large industrial sites": 0.0
      }
     }
    },
    "2015": {
     "total_kt_co2e": 1015.6678,
     "population_thousands": 121.44,
     "per_capita_t_co2e": 8.3635,
     "sectors_kt_co2e": {
      "Agriculture": 137.7249,
      "Commercial": 124.5499,
      "Domestic": 229.6994,
      "Industry": 43.0157,
      "LULUCF": -42.5301,
      "Public Sector": 42.3521,
      "Transport": 451.4979,
      "Waste": 29.358
     },
     "gases_kt_co2e": {
      "CO2": 866.9186,
      "CH4": 90.0585,
      "N2O": 58.6908
     },
     "fuels_kt_co2e": {
      "Electricity": 224.7471,
      "Gas": 150.0519,
      "Transport fuel": 451.4979,
      "Livestock, waste & land": 86.6316,
      "Other fuels": 102.7394,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1195.5632,
      "per_capita_t_co2e": 9.8449,
      "sectors_kt_co2e": {
       "Agriculture": 236.8552,
       "Commercial": 130.7977,
       "Domestic": 243.8349,
       "Industry": 44.475,
       "LULUCF": -40.2558,
       "Public Sector": 44.7568,
       "Transport": 455.6054,
       "Waste": 79.494
      },
      "gases_kt_co2e": {
       "CO2": 866.9186,
       "CH4": 270.1754,
       "N2O": 58.4693
      },
      "fuels_kt_co2e": {
       "Electricity": 235.7661,
       "Gas": 159.7289,
       "Transport fuel": 455.6054,
       "Livestock, waste & land": 237.4994,
       "Other fuels": 106.9635,
       "Large industrial sites": 0.0
      }
     }
    },
    "2016": {
     "total_kt_co2e": 976.4016,
     "population_thousands": 122.844,
     "per_capita_t_co2e": 7.9483,
     "sectors_kt_co2e": {
      "Agriculture": 131.2507,
      "Commercial": 103.8217,
      "Domestic": 218.8065,
      "Industry": 37.9305,
      "LULUCF": -39.6455,
      "Public Sector": 35.3656,
      "Transport": 464.9823,
      "Waste": 23.8898
     },
     "gases_kt_co2e": {
      "CO2": 839.109,
      "CH4": 81.5556,
      "N2O": 55.737
     },
     "fuels_kt_co2e": {
      "Electricity": 178.6671,
      "Gas": 154.9435,
      "Transport fuel": 464.9823,
      "Livestock, waste & land": 79.7186,
      "Other fuels": 98.0901,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1139.3025,
      "per_capita_t_co2e": 9.2744,
      "sectors_kt_co2e": {
       "Agriculture": 226.9539,
       "Commercial": 109.1042,
       "Domestic": 231.7391,
       "Industry": 39.1308,
       "LULUCF": -37.2759,
       "Public Sector": 37.2553,
       "Transport": 469.1274,
       "Waste": 63.2677
      },
      "gases_kt_co2e": {
       "CO2": 839.109,
       "CH4": 244.6668,
       "N2O": 55.5267
      },
      "fuels_kt_co2e": {
       "Electricity": 187.5816,
       "Gas": 163.7453,
       "Transport fuel": 469.1274,
       "Livestock, waste & land": 216.5689,
       "Other fuels": 102.2793,
       "Large industrial sites": 0.0
      }
     }
    },
    "2017": {
     "total_kt_co2e": 957.3709,
     "population_thousands": 123.771,
     "per_capita_t_co2e": 7.735,
     "sectors_kt_co2e": {
      "Agriculture": 132.6786,
      "Commercial": 84.1519,
      "Domestic": 205.7639,
      "Industry": 41.2278,
      "LULUCF": -41.4499,
      "Public Sector": 36.5991,
      "Transport": 471.5923,
      "Waste": 26.8072
     },
     "gases_kt_co2e": {
      "CO2": 816.6535,
      "CH4": 83.5694,
      "N2O": 57.1479
     },
     "fuels_kt_co2e": {
      "Electricity": 156.9624,
      "Gas": 149.9077,
      "Transport fuel": 471.5923,
      "Livestock, waste & land": 81.705,
      "Other fuels": 97.2034,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1124.2939,
      "per_capita_t_co2e": 9.0837,
      "sectors_kt_co2e": {
       "Agriculture": 228.1573,
       "Commercial": 88.7018,
       "Domestic": 217.9438,
       "Industry": 42.5357,
       "LULUCF": -39.1919,
       "Public Sector": 38.5707,
       "Transport": 476.1453,
       "Waste": 71.4312
      },
      "gases_kt_co2e": {
       "CO2": 816.6535,
       "CH4": 250.7081,
       "N2O": 56.9323
      },
      "fuels_kt_co2e": {
       "Electricity": 165.139,
       "Gas": 157.8708,
       "Transport fuel": 476.1453,
       "Livestock, waste & land": 223.3813,
       "Other fuels": 101.7575,
       "Large industrial sites": 0.0
      }
     }
    },
    "2018": {
     "total_kt_co2e": 942.0956,
     "population_thousands": 123.877,
     "per_capita_t_co2e": 7.6051,
     "sectors_kt_co2e": {
      "Agriculture": 119.3643,
      "Commercial": 94.2821,
      "Domestic": 202.5181,
      "Industry": 36.091,
      "LULUCF": -41.237,
      "Public Sector": 39.3841,
      "Transport": 466.0598,
      "Waste": 25.6332
     },
     "gases_kt_co2e": {
      "CO2": 805.8011,
      "CH4": 80.9211,
      "N2O": 55.3735
     },
     "fuels_kt_co2e": {
      "Electricity": 144.0939,
      "Gas": 159.4894,
      "Transport fuel": 466.0598,
      "Livestock, waste & land": 76.9114,
      "Other fuels": 95.5412,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1103.7288,
      "per_capita_t_co2e": 8.9099,
      "sectors_kt_co2e": {
       "Agriculture": 211.2506,
       "Commercial": 99.3268,
       "Domestic": 214.635,
       "Industry": 37.2235,
       "LULUCF": -38.9236,
       "Public Sector": 41.4028,
       "Transport": 471.0103,
       "Waste": 67.8034
      },
      "gases_kt_co2e": {
       "CO2": 805.8011,
       "CH4": 242.7632,
       "N2O": 55.1645
      },
      "fuels_kt_co2e": {
       "Electricity": 151.8405,
       "Gas": 167.8251,
       "Transport fuel": 471.0103,
       "Livestock, waste & land": 212.7167,
       "Other fuels": 100.3361,
       "Large industrial sites": 0.0
      }
     }
    },
    "2019": {
     "total_kt_co2e": 901.183,
     "population_thousands": 124.407,
     "per_capita_t_co2e": 7.2438,
     "sectors_kt_co2e": {
      "Agriculture": 125.2433,
      "Commercial": 78.2481,
      "Domestic": 193.4555,
      "Industry": 38.5755,
      "LULUCF": -41.7999,
      "Public Sector": 30.5711,
      "Transport": 448.3846,
      "Waste": 28.5048
     },
     "gases_kt_co2e": {
      "CO2": 758.0065,
      "CH4": 84.152,
      "N2O": 59.0245
     },
     "fuels_kt_co2e": {
      "Electricity": 127.6389,
      "Gas": 146.1727,
      "Transport fuel": 448.3846,
      "Livestock, waste & land": 84.5422,
      "Other fuels": 94.4445,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1069.2642,
      "per_capita_t_co2e": 8.5949,
      "sectors_kt_co2e": {
       "Agriculture": 219.1481,
       "Commercial": 82.9047,
       "Domestic": 205.5796,
       "Industry": 39.8447,
       "LULUCF": -39.5371,
       "Public Sector": 32.2101,
       "Transport": 452.8722,
       "Waste": 76.2419
      },
      "gases_kt_co2e": {
       "CO2": 758.0065,
       "CH4": 252.456,
       "N2O": 58.8017
      },
      "fuels_kt_co2e": {
       "Electricity": 135.3522,
       "Gas": 153.8201,
       "Transport fuel": 452.8722,
       "Livestock, waste & land": 227.9124,
       "Other fuels": 99.3073,
       "Large industrial sites": 0.0
      }
     }
    },
    "2020": {
     "total_kt_co2e": 792.7965,
     "population_thousands": 125.754,
     "per_capita_t_co2e": 6.3043,
     "sectors_kt_co2e": {
      "Agriculture": 120.5523,
      "Commercial": 67.1367,
      "Domestic": 193.7122,
      "Industry": 34.4398,
      "LULUCF": -42.1103,
      "Public Sector": 29.6142,
      "Transport": 367.7598,
      "Waste": 21.6918
     },
     "gases_kt_co2e": {
      "CO2": 663.3625,
      "CH4": 75.7725,
      "N2O": 53.6613
     },
     "fuels_kt_co2e": {
      "Electricity": 109.8637,
      "Gas": 147.1559,
      "Transport fuel": 367.7598,
      "Livestock, waste & land": 71.6927,
      "Other fuels": 96.3243,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 944.1388,
      "per_capita_t_co2e": 7.5078,
      "sectors_kt_co2e": {
       "Agriculture": 213.6456,
       "Commercial": 71.0658,
       "Domestic": 205.752,
       "Industry": 35.5448,
       "LULUCF": -39.9454,
       "Public Sector": 31.1421,
       "Transport": 371.3637,
       "Waste": 55.5702
      },
      "gases_kt_co2e": {
       "CO2": 663.3625,
       "CH4": 227.3176,
       "N2O": 53.4588
      },
      "fuels_kt_co2e": {
       "Electricity": 116.6569,
       "Gas": 154.4386,
       "Transport fuel": 371.3637,
       "Livestock, waste & land": 200.2969,
       "Other fuels": 101.3829,
       "Large industrial sites": 0.0
      }
     }
    },
    "2021": {
     "total_kt_co2e": 833.6394,
     "population_thousands": 127.921,
     "per_capita_t_co2e": 6.5168,
     "sectors_kt_co2e": {
      "Agriculture": 121.9077,
      "Commercial": 76.4471,
      "Domestic": 197.4689,
      "Industry": 36.7373,
      "LULUCF": -40.1914,
      "Public Sector": 32.4021,
      "Transport": 389.3905,
      "Waste": 19.4772
     },
     "gases_kt_co2e": {
      "CO2": 705.8068,
      "CH4": 71.9661,
      "N2O": 55.8665
     },
     "fuels_kt_co2e": {
      "Electricity": 120.614,
      "Gas": 153.3528,
      "Transport fuel": 389.3905,
      "Livestock, waste & land": 72.6709,
      "Other fuels": 97.6112,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 977.3607,
      "per_capita_t_co2e": 7.6403,
      "sectors_kt_co2e": {
       "Agriculture": 212.8145,
       "Commercial": 80.6287,
       "Domestic": 208.9947,
       "Industry": 37.7634,
       "LULUCF": -37.9239,
       "Public Sector": 33.9534,
       "Transport": 392.4605,
       "Waste": 48.6694
      },
      "gases_kt_co2e": {
       "CO2": 705.8068,
       "CH4": 215.8982,
       "N2O": 55.6557
      },
      "fuels_kt_co2e": {
       "Electricity": 127.5237,
       "Gas": 160.1372,
       "Transport fuel": 392.4605,
       "Livestock, waste & land": 194.5502,
       "Other fuels": 102.6891,
       "Large industrial sites": 0.0
      }
     }
    },
    "2022": {
     "total_kt_co2e": 800.6225,
     "population_thousands": 130.607,
     "per_capita_t_co2e": 6.13,
     "sectors_kt_co2e": {
      "Agriculture": 112.2524,
      "Commercial": 74.8421,
      "Domestic": 170.7465,
      "Industry": 35.407,
      "LULUCF": -38.8114,
      "Public Sector": 30.3621,
      "Transport": 394.5154,
      "Waste": 21.3084
     },
     "gases_kt_co2e": {
      "CO2": 676.0715,
      "CH4": 72.2602,
      "N2O": 52.2907
     },
     "fuels_kt_co2e": {
      "Electricity": 117.0664,
      "Gas": 134.1376,
      "Transport fuel": 394.5154,
      "Livestock, waste & land": 71.865,
      "Other fuels": 83.0381,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 944.9456,
      "per_capita_t_co2e": 7.235,
      "sectors_kt_co2e": {
       "Agriculture": 201.6398,
       "Commercial": 78.9516,
       "Domestic": 181.254,
       "Industry": 36.4563,
       "LULUCF": -36.4854,
       "Public Sector": 31.8705,
       "Transport": 397.2138,
       "Waste": 54.045
      },
      "gases_kt_co2e": {
       "CO2": 676.0715,
       "CH4": 216.7807,
       "N2O": 52.0934
      },
      "fuels_kt_co2e": {
       "Electricity": 123.727,
       "Gas": 140.3114,
       "Transport fuel": 397.2138,
       "Livestock, waste & land": 195.9315,
       "Other fuels": 87.7618,
       "Large industrial sites": 0.0
      }
     }
    },
    "2023": {
     "total_kt_co2e": 772.2599,
     "population_thousands": 133.253,
     "per_capita_t_co2e": 5.7954,
     "sectors_kt_co2e": {
      "Agriculture": 115.6274,
      "Commercial": 65.9813,
      "Domestic": 160.1069,
      "Industry": 33.4857,
      "LULUCF": -41.3872,
      "Public Sector": 27.5763,
      "Transport": 388.6188,
      "Waste": 22.2507
     },
     "gases_kt_co2e": {
      "CO2": 649.0487,
      "CH4": 70.3103,
      "N2O": 52.901
     },
     "fuels_kt_co2e": {
      "Electricity": 101.1327,
      "Gas": 125.933,
      "Transport fuel": 388.6188,
      "Livestock, waste & land": 68.9125,
      "Other fuels": 87.6629,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 912.681,
      "per_capita_t_co2e": 6.8492,
      "sectors_kt_co2e": {
       "Agriculture": 201.1128,
       "Commercial": 69.6903,
       "Domestic": 169.8044,
       "Industry": 34.517,
       "LULUCF": -39.206,
       "Public Sector": 28.949,
       "Transport": 391.2574,
       "Waste": 56.5561
      },
      "gases_kt_co2e": {
       "CO2": 649.0487,
       "CH4": 210.9309,
       "N2O": 52.7014
      },
      "fuels_kt_co2e": {
       "Electricity": 107.1508,
       "Gas": 131.639,
       "Transport fuel": 391.2574,
       "Livestock, waste & land": 190.4884,
       "Other fuels": 92.1453,
       "Large industrial sites": 0.0
      }
     }
    },
    "2024": {
     "total_kt_co2e": 781.1434,
     "population_thousands": 135.632,
     "per_capita_t_co2e": 5.7593,
     "sectors_kt_co2e": {
      "Agriculture": 117.8559,
      "Commercial": 63.2887,
      "Domestic": 164.5395,
      "Industry": 32.7589,
      "LULUCF": -40.9046,
      "Public Sector": 28.8759,
      "Transport": 393.8058,
      "Waste": 20.9233
     },
     "gases_kt_co2e": {
      "CO2": 659.6975,
      "CH4": 69.886,
      "N2O": 51.5598
     },
     "fuels_kt_co2e": {
      "Electricity": 85.7963,
      "Gas": 139.894,
      "Transport fuel": 393.8058,
      "Livestock, waste & land": 66.8328,
      "Other fuels": 94.8146,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 920.7208,
      "per_capita_t_co2e": 6.7884,
      "sectors_kt_co2e": {
       "Agriculture": 205.0275,
       "Commercial": 67.0943,
       "Domestic": 174.4882,
       "Industry": 33.7254,
       "LULUCF": -38.7288,
       "Public Sector": 30.2801,
       "Transport": 396.4337,
       "Waste": 52.4004
      },
      "gases_kt_co2e": {
       "CO2": 659.6975,
       "CH4": 209.6581,
       "N2O": 51.3652
      },
      "fuels_kt_co2e": {
       "Electricity": 91.4855,
       "Gas": 146.1257,
       "Transport fuel": 396.4337,
       "Livestock, waste & land": 187.2149,
       "Other fuels": 99.461,
       "Large industrial sites": 0.0
      }
     }
    }
   }
  },
  "east-hampshire": {
   "name": "East Hampshire",
   "las": [
    "East Hampshire"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 969.5224,
     "population_thousands": 110.482,
     "per_capita_t_co2e": 8.7754,
     "sectors_kt_co2e": {
      "Agriculture": 100.8276,
      "Commercial": 101.7246,
      "Domestic": 321.2213,
      "Industry": 70.1674,
      "LULUCF": -61.3824,
      "Public Sector": 45.2973,
      "Transport": 342.2532,
      "Waste": 49.4134
     },
     "gases_kt_co2e": {
      "CO2": 818.8153,
      "CH4": 107.3056,
      "N2O": 43.4015
     },
     "fuels_kt_co2e": {
      "Electricity": 275.1027,
      "Gas": 190.6329,
      "Transport fuel": 342.2532,
      "Livestock, waste & land": 67.8875,
      "Other fuels": 93.29,
      "Large industrial sites": 0.356
     },
     "gwp20": {
      "total_kt_co2e": 1183.9697,
      "per_capita_t_co2e": 10.7164,
      "sectors_kt_co2e": {
       "Agriculture": 190.0721,
       "Commercial": 107.7105,
       "Domestic": 341.5455,
       "Industry": 72.9588,
       "LULUCF": -61.1285,
       "Public Sector": 47.9652,
       "Transport": 347.0869,
       "Waste": 137.7592
      },
      "gases_kt_co2e": {
       "CO2": 818.8153,
       "CH4": 321.9167,
       "N2O": 43.2377
      },
      "fuels_kt_co2e": {
       "Electricity": 291.9111,
       "Gas": 202.3973,
       "Transport fuel": 347.0869,
       "Livestock, waste & land": 245.1725,
       "Other fuels": 97.046,
       "Large industrial sites": 0.356
      }
     }
    },
    "2006": {
     "total_kt_co2e": 947.7366,
     "population_thousands": 111.131,
     "per_capita_t_co2e": 8.5281,
     "sectors_kt_co2e": {
      "Agriculture": 93.1793,
      "Commercial": 102.9536,
      "Domestic": 322.4844,
      "Industry": 66.5264,
      "LULUCF": -62.9376,
      "Public Sector": 44.256,
      "Transport": 332.4622,
      "Waste": 48.8123
     },
     "gases_kt_co2e": {
      "CO2": 806.6846,
      "CH4": 100.2876,
      "N2O": 40.7644
     },
     "fuels_kt_co2e": {
      "Electricity": 281.5116,
      "Gas": 186.5115,
      "Transport fuel": 332.4622,
      "Livestock, waste & land": 58.1417,
      "Other fuels": 88.7537,
      "Large industrial sites": 0.356
     },
     "gwp20": {
      "total_kt_co2e": 1148.1579,
      "per_capita_t_co2e": 10.3316,
      "sectors_kt_co2e": {
       "Agriculture": 172.0603,
       "Commercial": 108.4393,
       "Domestic": 341.8101,
       "Industry": 69.0813,
       "LULUCF": -62.7208,
       "Public Sector": 46.7263,
       "Transport": 336.9042,
       "Waste": 135.8572
      },
      "gases_kt_co2e": {
       "CO2": 806.6846,
       "CH4": 300.8627,
       "N2O": 40.6106
      },
      "fuels_kt_co2e": {
       "Electricity": 296.7495,
       "Gas": 198.0225,
       "Transport fuel": 336.9042,
       "Livestock, waste & land": 223.7648,
       "Other fuels": 92.3609,
       "Large industrial sites": 0.356
      }
     }
    },
    "2007": {
     "total_kt_co2e": 926.0319,
     "population_thousands": 112.296,
     "per_capita_t_co2e": 8.2463,
     "sectors_kt_co2e": {
      "Agriculture": 96.7921,
      "Commercial": 99.9778,
      "Domestic": 310.0804,
      "Industry": 65.2637,
      "LULUCF": -64.165,
      "Public Sector": 42.3955,
      "Transport": 335.7005,
      "Waste": 39.9869
     },
     "gases_kt_co2e": {
      "CO2": 792.0567,
      "CH4": 94.6322,
      "N2O": 39.3431
     },
     "fuels_kt_co2e": {
      "Electricity": 273.3597,
      "Gas": 179.782,
      "Transport fuel": 335.7005,
      "Livestock, waste & land": 50.8706,
      "Other fuels": 85.9631,
      "Large industrial sites": 0.356
     },
     "gwp20": {
      "total_kt_co2e": 1115.148,
      "per_capita_t_co2e": 9.9304,
      "sectors_kt_co2e": {
       "Agriculture": 183.5229,
       "Commercial": 105.0906,
       "Domestic": 328.3247,
       "Industry": 67.7364,
       "LULUCF": -63.932,
       "Public Sector": 44.6921,
       "Transport": 340.073,
       "Waste": 109.6403
      },
      "gases_kt_co2e": {
       "CO2": 792.0567,
       "CH4": 283.8965,
       "N2O": 39.1946
      },
      "fuels_kt_co2e": {
       "Electricity": 287.4961,
       "Gas": 190.6589,
       "Transport fuel": 340.073,
       "Livestock, waste & land": 206.9768,
       "Other fuels": 89.5872,
       "Large industrial sites": 0.356
      }
     }
    },
    "2008": {
     "total_kt_co2e": 920.4497,
     "population_thousands": 113.172,
     "per_capita_t_co2e": 8.1332,
     "sectors_kt_co2e": {
      "Agriculture": 98.7963,
      "Commercial": 102.1097,
      "Domestic": 315.0436,
      "Industry": 63.0213,
      "LULUCF": -66.7529,
      "Public Sector": 42.9935,
      "Transport": 325.7384,
      "Waste": 39.4998
     },
     "gases_kt_co2e": {
      "CO2": 788.8944,
      "CH4": 92.021,
      "N2O": 39.5343
     },
     "fuels_kt_co2e": {
      "Electricity": 276.1439,
      "Gas": 184.7348,
      "Transport fuel": 325.7384,
      "Livestock, waste & land": 46.7924,
      "Other fuels": 86.6841,
      "Large industrial sites": 0.356
     },
     "gwp20": {
      "total_kt_co2e": 1104.3424,
      "per_capita_t_co2e": 9.7581,
      "sectors_kt_co2e": {
       "Agriculture": 181.3927,
       "Commercial": 107.3357,
       "Domestic": 332.9484,
       "Industry": 65.6074,
       "LULUCF": -66.5665,
       "Public Sector": 45.2706,
       "Transport": 329.5898,
       "Waste": 108.7643
      },
      "gases_kt_co2e": {
       "CO2": 788.8944,
       "CH4": 276.0629,
       "N2O": 39.3851
      },
      "fuels_kt_co2e": {
       "Electricity": 290.5702,
       "Gas": 195.1581,
       "Transport fuel": 329.5898,
       "Livestock, waste & land": 198.3114,
       "Other fuels": 90.357,
       "Large industrial sites": 0.356
      }
     }
    },
    "2009": {
     "total_kt_co2e": 839.6692,
     "population_thousands": 114.261,
     "per_capita_t_co2e": 7.3487,
     "sectors_kt_co2e": {
      "Agriculture": 92.7983,
      "Commercial": 93.6736,
      "Domestic": 288.1104,
      "Industry": 56.8542,
      "LULUCF": -66.6447,
      "Public Sector": 38.7181,
      "Transport": 313.5192,
      "Waste": 22.6401
     },
     "gases_kt_co2e": {
      "CO2": 730.4663,
      "CH4": 71.2638,
      "N2O": 37.9393
     },
     "fuels_kt_co2e": {
      "Electricity": 252.5334,
      "Gas": 166.2756,
      "Transport fuel": 313.5192,
      "Livestock, waste & land": 24.8978,
      "Other fuels": 82.0826,
      "Large industrial sites": 0.3608
     },
     "gwp20": {
      "total_kt_co2e": 982.0539,
      "per_capita_t_co2e": 8.5948,
      "sectors_kt_co2e": {
       "Agriculture": 168.8224,
       "Commercial": 98.9442,
       "Domestic": 305.5891,
       "Industry": 59.5117,
       "LULUCF": -66.5153,
       "Public Sector": 40.9309,
       "Transport": 317.3961,
       "Waste": 57.3748
      },
      "gases_kt_co2e": {
       "CO2": 730.4663,
       "CH4": 213.7914,
       "N2O": 37.7962
      },
      "fuels_kt_co2e": {
       "Electricity": 267.2293,
       "Gas": 175.8873,
       "Transport fuel": 317.3961,
       "Livestock, waste & land": 135.2388,
       "Other fuels": 85.9415,
       "Large industrial sites": 0.3609
      }
     }
    },
    "2010": {
     "total_kt_co2e": 865.3114,
     "population_thousands": 115.35,
     "per_capita_t_co2e": 7.5016,
     "sectors_kt_co2e": {
      "Agriculture": 91.8751,
      "Commercial": 92.5495,
      "Domestic": 310.3018,
      "Industry": 61.1995,
      "LULUCF": -66.8115,
      "Public Sector": 40.2726,
      "Transport": 311.7063,
      "Waste": 24.2181
     },
     "gases_kt_co2e": {
      "CO2": 755.5657,
      "CH4": 71.4692,
      "N2O": 38.2765
     },
     "fuels_kt_co2e": {
      "Electricity": 253.6179,
      "Gas": 183.2505,
      "Transport fuel": 311.7063,
      "Livestock, waste & land": 25.2931,
      "Other fuels": 91.4415,
      "Large industrial sites": 0.0022
     },
     "gwp20": {
      "total_kt_co2e": 1008.1052,
      "per_capita_t_co2e": 8.7395,
      "sectors_kt_co2e": {
       "Agriculture": 166.449,
       "Commercial": 97.4122,
       "Domestic": 328.3979,
       "Industry": 63.764,
       "LULUCF": -66.6322,
       "Public Sector": 42.4854,
       "Transport": 315.1525,
       "Waste": 61.0764
      },
      "gases_kt_co2e": {
       "CO2": 755.5657,
       "CH4": 214.4075,
       "N2O": 38.1321
      },
      "fuels_kt_co2e": {
       "Electricity": 267.2217,
       "Gas": 193.7603,
       "Transport fuel": 315.1525,
       "Livestock, waste & land": 136.3595,
       "Other fuels": 95.6089,
       "Large industrial sites": 0.0022
      }
     }
    },
    "2011": {
     "total_kt_co2e": 805.208,
     "population_thousands": 116.01,
     "per_capita_t_co2e": 6.9408,
     "sectors_kt_co2e": {
      "Agriculture": 86.5154,
      "Commercial": 85.2381,
      "Domestic": 274.755,
      "Industry": 59.2026,
      "LULUCF": -68.1779,
      "Public Sector": 35.9575,
      "Transport": 307.4502,
      "Waste": 24.2671
     },
     "gases_kt_co2e": {
      "CO2": 698.3772,
      "CH4": 68.2257,
      "N2O": 38.6049
     },
     "fuels_kt_co2e": {
      "Electricity": 240.1771,
      "Gas": 153.2919,
      "Transport fuel": 307.4502,
      "Livestock, waste & land": 21.5813,
      "Other fuels": 82.7048,
      "Large industrial sites": 0.0024
     },
     "gwp20": {
      "total_kt_co2e": 941.5135,
      "per_capita_t_co2e": 8.1158,
      "sectors_kt_co2e": {
       "Agriculture": 156.154,
       "Commercial": 89.873,
       "Domestic": 291.8127,
       "Industry": 61.7548,
       "LULUCF": -67.9876,
       "Public Sector": 38.0399,
       "Transport": 311.2165,
       "Waste": 60.6502
      },
      "gases_kt_co2e": {
       "CO2": 698.3772,
       "CH4": 204.677,
       "N2O": 38.4593
      },
      "fuels_kt_co2e": {
       "Electricity": 253.2419,
       "Gas": 162.998,
       "Transport fuel": 311.2165,
       "Livestock, waste & land": 127.2859,
       "Other fuels": 86.7687,
       "Large industrial sites": 0.0024
      }
     }
    },
    "2012": {
     "total_kt_co2e": 840.3212,
     "population_thousands": 116.541,
     "per_capita_t_co2e": 7.2105,
     "sectors_kt_co2e": {
      "Agriculture": 87.0937,
      "Commercial": 91.4055,
      "Domestic": 294.9494,
      "Industry": 57.9627,
      "LULUCF": -65.8134,
      "Public Sector": 38.8927,
      "Transport": 310.5162,
      "Waste": 25.3144
     },
     "gases_kt_co2e": {
      "CO2": 734.6723,
      "CH4": 66.8106,
      "N2O": 38.8382
     },
     "fuels_kt_co2e": {
      "Electricity": 256.1429,
      "Gas": 169.5892,
      "Transport fuel": 310.5162,
      "Livestock, waste & land": 21.9005,
      "Other fuels": 81.979,
      "Large industrial sites": 0.1932
     },
     "gwp20": {
      "total_kt_co2e": 973.7957,
      "per_capita_t_co2e": 8.3558,
      "sectors_kt_co2e": {
       "Agriculture": 151.9255,
       "Commercial": 95.8323,
       "Domestic": 312.9692,
       "Industry": 60.321,
       "LULUCF": -65.65,
       "Public Sector": 41.1187,
       "Transport": 313.8108,
       "Waste": 63.4682
      },
      "gases_kt_co2e": {
       "CO2": 734.6723,
       "CH4": 200.4317,
       "N2O": 38.6916
      },
      "fuels_kt_co2e": {
       "Electricity": 267.9655,
       "Gas": 181.4226,
       "Transport fuel": 313.8108,
       "Livestock, waste & land": 124.5332,
       "Other fuels": 85.8695,
       "Large industrial sites": 0.1941
      }
     }
    },
    "2013": {
     "total_kt_co2e": 818.2893,
     "population_thousands": 117.343,
     "per_capita_t_co2e": 6.9735,
     "sectors_kt_co2e": {
      "Agriculture": 85.7025,
      "Commercial": 84.4798,
      "Domestic": 287.7044,
      "Industry": 56.4225,
      "LULUCF": -68.5999,
      "Public Sector": 37.4685,
      "Transport": 313.0788,
      "Waste": 22.0327
     },
     "gases_kt_co2e": {
      "CO2": 718.4289,
      "CH4": 61.8954,
      "N2O": 37.9651
     },
     "fuels_kt_co2e": {
      "Electricity": 232.3472,
      "Gas": 173.9099,
      "Transport fuel": 313.0788,
      "Livestock, waste & land": 14.9448,
      "Other fuels": 84.0054,
      "Large industrial sites": 0.0032
     },
     "gwp20": {
      "total_kt_co2e": 941.9369,
      "per_capita_t_co2e": 8.0272,
      "sectors_kt_co2e": {
       "Agriculture": 151.1298,
       "Commercial": 87.9669,
       "Domestic": 303.7737,
       "Industry": 58.3536,
       "LULUCF": -68.5281,
       "Public Sector": 39.404,
       "Transport": 316.3118,
       "Waste": 53.5252
      },
      "gases_kt_co2e": {
       "CO2": 718.4289,
       "CH4": 185.6861,
       "N2O": 37.8218
      },
      "fuels_kt_co2e": {
       "Electricity": 241.2184,
       "Gas": 184.9637,
       "Transport fuel": 316.3118,
       "Livestock, waste & land": 111.4569,
       "Other fuels": 87.9828,
       "Large industrial sites": 0.0032
      }
     }
    },
    "2014": {
     "total_kt_co2e": 755.7087,
     "population_thousands": 118.015,
     "per_capita_t_co2e": 6.4035,
     "sectors_kt_co2e": {
      "Agriculture": 81.7467,
      "Commercial": 70.5519,
      "Domestic": 247.6132,
      "Industry": 48.7992,
      "LULUCF": -68.4439,
      "Public Sector": 29.0797,
      "Transport": 321.8622,
      "Waste": 24.4997
     },
     "gases_kt_co2e": {
      "CO2": 653.3257,
      "CH4": 63.557,
      "N2O": 38.8261
     },
     "fuels_kt_co2e": {
      "Electricity": 196.6098,
      "Gas": 141.7002,
      "Transport fuel": 321.8622,
      "Livestock, waste & land": 18.5199,
      "Other fuels": 77.0166,
      "Large industrial sites": 0.0001
     },
     "gwp20": {
      "total_kt_co2e": 882.6763,
      "per_capita_t_co2e": 7.4794,
      "sectors_kt_co2e": {
       "Agriculture": 147.2028,
       "Commercial": 73.873,
       "Domestic": 262.7964,
       "Industry": 50.6158,
       "LULUCF": -68.2945,
       "Public Sector": 30.7009,
       "Transport": 325.0316,
       "Waste": 60.7503
      },
      "gases_kt_co2e": {
       "CO2": 653.3257,
       "CH4": 190.6709,
       "N2O": 38.6796
      },
      "fuels_kt_co2e": {
       "Electricity": 205.6498,
       "Gas": 151.2229,
       "Transport fuel": 325.0316,
       "Livestock, waste & land": 119.9601,
       "Other fuels": 80.8118,
       "Large industrial sites": 0.0001
      }
     }
    },
    "2015": {
     "total_kt_co2e": 737.7975,
     "population_thousands": 118.76,
     "per_capita_t_co2e": 6.2125,
     "sectors_kt_co2e": {
      "Agriculture": 84.308,
      "Commercial": 59.3285,
      "Domestic": 238.5415,
      "Industry": 41.074,
      "LULUCF": -70.398,
      "Public Sector": 24.6297,
      "Transport": 326.639,
      "Waste": 33.6748
     },
     "gases_kt_co2e": {
      "CO2": 628.9561,
      "CH4": 69.6463,
      "N2O": 39.1952
     },
     "fuels_kt_co2e": {
      "Electricity": 165.7173,
      "Gas": 144.9055,
      "Transport fuel": 326.639,
      "Livestock, waste & land": 23.4333,
      "Other fuels": 77.1025,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 876.9422,
      "per_capita_t_co2e": 7.3842,
      "sectors_kt_co2e": {
       "Agriculture": 144.9336,
       "Commercial": 62.2631,
       "Domestic": 253.506,
       "Industry": 42.6649,
       "LULUCF": -70.2953,
       "Public Sector": 26.0169,
       "Transport": 329.7503,
       "Waste": 88.1027
      },
      "gases_kt_co2e": {
       "CO2": 628.9561,
       "CH4": 208.939,
       "N2O": 39.0473
      },
      "fuels_kt_co2e": {
       "Electricity": 173.8422,
       "Gas": 154.2505,
       "Transport fuel": 329.7503,
       "Livestock, waste & land": 138.1347,
       "Other fuels": 80.9646,
       "Large industrial sites": 0.0
      }
     }
    },
    "2016": {
     "total_kt_co2e": 716.4794,
     "population_thousands": 118.817,
     "per_capita_t_co2e": 6.0301,
     "sectors_kt_co2e": {
      "Agriculture": 78.9908,
      "Commercial": 49.707,
      "Domestic": 226.1161,
      "Industry": 37.4442,
      "LULUCF": -67.4737,
      "Public Sector": 18.4651,
      "Transport": 340.8698,
      "Waste": 32.3601
     },
     "gases_kt_co2e": {
      "CO2": 614.5196,
      "CH4": 65.5329,
      "N2O": 36.427
     },
     "fuels_kt_co2e": {
      "Electricity": 130.7512,
      "Gas": 148.3408,
      "Transport fuel": 340.8698,
      "Livestock, waste & land": 20.8499,
      "Other fuels": 75.6679,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 847.4078,
      "per_capita_t_co2e": 7.132,
      "sectors_kt_co2e": {
       "Agriculture": 136.4748,
       "Commercial": 52.2286,
       "Domestic": 239.7092,
       "Industry": 38.7309,
       "LULUCF": -67.2411,
       "Public Sector": 19.4401,
       "Transport": 344.0404,
       "Waste": 84.0249
      },
      "gases_kt_co2e": {
       "CO2": 614.5196,
       "CH4": 196.5986,
       "N2O": 36.2896
      },
      "fuels_kt_co2e": {
       "Electricity": 137.2749,
       "Gas": 156.7675,
       "Transport fuel": 344.0404,
       "Livestock, waste & land": 129.8163,
       "Other fuels": 79.5087,
       "Large industrial sites": 0.0
      }
     }
    },
    "2017": {
     "total_kt_co2e": 693.1771,
     "population_thousands": 119.451,
     "per_capita_t_co2e": 5.803,
     "sectors_kt_co2e": {
      "Agriculture": 81.0148,
      "Commercial": 43.9237,
      "Domestic": 213.4778,
      "Industry": 38.7693,
      "LULUCF": -69.6272,
      "Public Sector": 17.3619,
      "Transport": 341.1384,
      "Waste": 27.1184
     },
     "gases_kt_co2e": {
      "CO2": 594.956,
      "CH4": 60.3166,
      "N2O": 37.9045
     },
     "fuels_kt_co2e": {
      "Electricity": 116.598,
      "Gas": 144.8789,
      "Transport fuel": 341.1384,
      "Livestock, waste & land": 15.3439,
      "Other fuels": 75.2179,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 813.6672,
      "per_capita_t_co2e": 6.8117,
      "sectors_kt_co2e": {
       "Agriculture": 138.9963,
       "Commercial": 46.2857,
       "Domestic": 226.2901,
       "Industry": 40.0813,
       "LULUCF": -69.5239,
       "Public Sector": 18.3034,
       "Transport": 344.5602,
       "Waste": 68.6741
      },
      "gases_kt_co2e": {
       "CO2": 594.956,
       "CH4": 180.9497,
       "N2O": 37.7615
      },
      "fuels_kt_co2e": {
       "Electricity": 122.6719,
       "Gas": 152.5748,
       "Transport fuel": 344.5602,
       "Livestock, waste & land": 114.5238,
       "Other fuels": 79.3365,
       "Large industrial sites": 0.0
      }
     }
    },
    "2018": {
     "total_kt_co2e": 674.0007,
     "population_thousands": 120.647,
     "per_capita_t_co2e": 5.5866,
     "sectors_kt_co2e": {
      "Agriculture": 72.4863,
      "Commercial": 47.6672,
      "Domestic": 211.1756,
      "Industry": 37.117,
      "LULUCF": -69.2744,
      "Public Sector": 17.7415,
      "Transport": 332.5336,
      "Waste": 24.5539
     },
     "gases_kt_co2e": {
      "CO2": 580.8095,
      "CH4": 56.9921,
      "N2O": 36.1992
     },
     "fuels_kt_co2e": {
      "Electricity": 106.8555,
      "Gas": 149.2711,
      "Transport fuel": 332.5336,
      "Livestock, waste & land": 10.4136,
      "Other fuels": 74.927,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 787.8483,
      "per_capita_t_co2e": 6.5302,
      "sectors_kt_co2e": {
       "Agriculture": 127.4945,
       "Commercial": 50.1906,
       "Domestic": 223.9841,
       "Industry": 38.4144,
       "LULUCF": -69.1155,
       "Public Sector": 18.656,
       "Transport": 336.1903,
       "Waste": 62.0339
      },
      "gases_kt_co2e": {
       "CO2": 580.8095,
       "CH4": 170.9763,
       "N2O": 36.0626
      },
      "fuels_kt_co2e": {
       "Electricity": 112.6,
       "Gas": 157.0726,
       "Transport fuel": 336.1903,
       "Livestock, waste & land": 102.6669,
       "Other fuels": 79.3186,
       "Large industrial sites": 0.0
      }
     }
    },
    "2019": {
     "total_kt_co2e": 635.8531,
     "population_thousands": 122.154,
     "per_capita_t_co2e": 5.2053,
     "sectors_kt_co2e": {
      "Agriculture": 74.2173,
      "Commercial": 40.2179,
      "Domestic": 201.7397,
      "Industry": 34.2255,
      "LULUCF": -69.6548,
      "Public Sector": 15.7726,
      "Transport": 321.7547,
      "Waste": 17.5802
     },
     "gases_kt_co2e": {
      "CO2": 549.2326,
      "CH4": 48.7802,
      "N2O": 37.8404
     },
     "fuels_kt_co2e": {
      "Electricity": 96.0431,
      "Gas": 141.8794,
      "Transport fuel": 321.7547,
      "Livestock, waste & land": 4.0935,
      "Other fuels": 72.0824,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 733.2706,
      "per_capita_t_co2e": 6.0028,
      "sectors_kt_co2e": {
       "Agriculture": 127.4594,
       "Commercial": 42.5831,
       "Domestic": 214.5403,
       "Industry": 35.5831,
       "LULUCF": -69.5239,
       "Public Sector": 16.6277,
       "Transport": 325.122,
       "Waste": 40.8789
      },
      "gases_kt_co2e": {
       "CO2": 549.2326,
       "CH4": 146.3405,
       "N2O": 37.6976
      },
      "fuels_kt_co2e": {
       "Electricity": 101.8471,
       "Gas": 149.3021,
       "Transport fuel": 325.122,
       "Livestock, waste & land": 80.375,
       "Other fuels": 76.6245,
       "Large industrial sites": 0.0
      }
     }
    },
    "2020": {
     "total_kt_co2e": 559.5326,
     "population_thousands": 123.725,
     "per_capita_t_co2e": 4.5224,
     "sectors_kt_co2e": {
      "Agriculture": 70.8936,
      "Commercial": 34.5896,
      "Domestic": 200.0447,
      "Industry": 29.2105,
      "LULUCF": -70.5693,
      "Public Sector": 14.453,
      "Transport": 265.972,
      "Waste": 14.9385
     },
     "gases_kt_co2e": {
      "CO2": 480.545,
      "CH4": 43.6066,
      "N2O": 35.381
     },
     "fuels_kt_co2e": {
      "Electricity": 85.4909,
      "Gas": 140.9207,
      "Transport fuel": 265.972,
      "Livestock, waste & land": -3.6019,
      "Other fuels": 70.7508,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 646.6123,
      "per_capita_t_co2e": 5.2262,
      "sectors_kt_co2e": {
       "Agriculture": 120.2291,
       "Commercial": 36.591,
       "Domestic": 212.6806,
       "Industry": 30.4598,
       "LULUCF": -70.5508,
       "Public Sector": 15.2127,
       "Transport": 268.7029,
       "Waste": 33.287
      },
      "gases_kt_co2e": {
       "CO2": 480.545,
       "CH4": 130.8199,
       "N2O": 35.2475
      },
      "fuels_kt_co2e": {
       "Electricity": 90.777,
       "Gas": 147.8947,
       "Transport fuel": 268.7029,
       "Livestock, waste & land": 63.7142,
       "Other fuels": 75.5234,
       "Large industrial sites": 0.0
      }
     }
    },
    "2021": {
     "total_kt_co2e": 589.6234,
     "population_thousands": 126.192,
     "per_capita_t_co2e": 4.6724,
     "sectors_kt_co2e": {
      "Agriculture": 72.9072,
      "Commercial": 37.8231,
      "Domestic": 202.6837,
      "Industry": 30.5535,
      "LULUCF": -68.1095,
      "Public Sector": 15.9586,
      "Transport": 280.965,
      "Waste": 16.8418
     },
     "gases_kt_co2e": {
      "CO2": 507.1488,
      "CH4": 44.8255,
      "N2O": 37.6492
     },
     "fuels_kt_co2e": {
      "Electricity": 91.9757,
      "Gas": 145.0911,
      "Transport fuel": 280.965,
      "Livestock, waste & land": 2.891,
      "Other fuels": 68.7007,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 679.1325,
      "per_capita_t_co2e": 5.3817,
      "sectors_kt_co2e": {
       "Agriculture": 122.5414,
       "Commercial": 39.8799,
       "Domestic": 214.6769,
       "Industry": 31.811,
       "LULUCF": -67.9634,
       "Public Sector": 16.7339,
       "Transport": 283.3032,
       "Waste": 38.1496
      },
      "gases_kt_co2e": {
       "CO2": 507.1488,
       "CH4": 134.4766,
       "N2O": 37.5071
      },
      "fuels_kt_co2e": {
       "Electricity": 97.2448,
       "Gas": 151.5101,
       "Transport fuel": 283.3032,
       "Livestock, waste & land": 73.6198,
       "Other fuels": 73.4546,
       "Large industrial sites": 0.0
      }
     }
    },
    "2022": {
     "total_kt_co2e": 553.1347,
     "population_thousands": 127.387,
     "per_capita_t_co2e": 4.3422,
     "sectors_kt_co2e": {
      "Agriculture": 68.2859,
      "Commercial": 34.6634,
      "Domestic": 173.7041,
      "Industry": 30.7801,
      "LULUCF": -66.241,
      "Public Sector": 14.3769,
      "Transport": 277.7778,
      "Waste": 19.7875
     },
     "gases_kt_co2e": {
      "CO2": 469.8735,
      "CH4": 47.1269,
      "N2O": 36.1344
     },
     "fuels_kt_co2e": {
      "Electricity": 86.1874,
      "Gas": 122.7858,
      "Transport fuel": 277.7778,
      "Livestock, waste & land": 6.6236,
      "Other fuels": 59.7601,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 647.2521,
      "per_capita_t_co2e": 5.081,
      "sectors_kt_co2e": {
       "Agriculture": 119.0268,
       "Commercial": 36.5502,
       "Domestic": 184.5122,
       "Industry": 32.0908,
       "LULUCF": -66.0221,
       "Public Sector": 15.102,
       "Transport": 279.816,
       "Waste": 46.1762
      },
      "gases_kt_co2e": {
       "CO2": 469.8735,
       "CH4": 141.3806,
       "N2O": 35.998
      },
      "fuels_kt_co2e": {
       "Electricity": 91.0911,
       "Gas": 128.437,
       "Transport fuel": 279.816,
       "Livestock, waste & land": 83.6748,
       "Other fuels": 64.2332,
       "Large industrial sites": 0.0
      }
     }
    },
    "2023": {
     "total_kt_co2e": 537.4217,
     "population_thousands": 128.945,
     "per_capita_t_co2e": 4.1678,
     "sectors_kt_co2e": {
      "Agriculture": 67.2817,
      "Commercial": 29.7048,
      "Domestic": 162.287,
      "Industry": 27.247,
      "LULUCF": -68.9344,
      "Public Sector": 13.2555,
      "Transport": 279.6588,
      "Waste": 26.9213
     },
     "gases_kt_co2e": {
      "CO2": 451.9324,
      "CH4": 50.8391,
      "N2O": 34.6502
     },
     "fuels_kt_co2e": {
      "Electricity": 73.1749,
      "Gas": 115.8329,
      "Transport fuel": 279.6588,
      "Livestock, waste & land": 6.9792,
      "Other fuels": 61.7759,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 638.9691,
      "per_capita_t_co2e": 4.9554,
      "sectors_kt_co2e": {
       "Agriculture": 112.7311,
       "Commercial": 31.3509,
       "Domestic": 172.2713,
       "Industry": 28.6692,
       "LULUCF": -68.8989,
       "Public Sector": 13.9281,
       "Transport": 281.7053,
       "Waste": 67.2121
      },
      "gases_kt_co2e": {
       "CO2": 451.9324,
       "CH4": 152.5173,
       "N2O": 34.5195
      },
      "fuels_kt_co2e": {
       "Electricity": 77.5294,
       "Gas": 121.0811,
       "Transport fuel": 281.7053,
       "Livestock, waste & land": 92.4534,
       "Other fuels": 66.2,
       "Large industrial sites": 0.0
      }
     }
    },
    "2024": {
     "total_kt_co2e": 534.5546,
     "population_thousands": 129.975,
     "per_capita_t_co2e": 4.1127,
     "sectors_kt_co2e": {
      "Agriculture": 67.7066,
      "Commercial": 30.5487,
      "Domestic": 166.1971,
      "Industry": 23.2919,
      "LULUCF": -68.1302,
      "Public Sector": 12.0068,
      "Transport": 277.0285,
      "Waste": 25.9052
     },
     "gases_kt_co2e": {
      "CO2": 451.5183,
      "CH4": 49.5742,
      "N2O": 33.4622
     },
     "fuels_kt_co2e": {
      "Electricity": 61.1087,
      "Gas": 125.4461,
      "Transport fuel": 277.0285,
      "Livestock, waste & land": 4.644,
      "Other fuels": 66.3274,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 633.5769,
      "per_capita_t_co2e": 4.8746,
      "sectors_kt_co2e": {
       "Agriculture": 112.5169,
       "Commercial": 32.2936,
       "Domestic": 176.4231,
       "Industry": 24.7723,
       "LULUCF": -68.0797,
       "Public Sector": 12.6271,
       "Transport": 279.1509,
       "Waste": 63.8727
      },
      "gases_kt_co2e": {
       "CO2": 451.5183,
       "CH4": 148.7227,
       "N2O": 33.3359
      },
      "fuels_kt_co2e": {
       "Electricity": 65.1609,
       "Gas": 131.0342,
       "Transport fuel": 279.1509,
       "Livestock, waste & land": 87.1228,
       "Other fuels": 71.108,
       "Large industrial sites": 0.0
      }
     }
    }
   }
  },
  "new-forest": {
   "name": "New Forest",
   "las": [
    "New Forest"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 2901.6512,
     "population_thousands": 172.423,
     "per_capita_t_co2e": 16.8287,
     "sectors_kt_co2e": {
      "Agriculture": 107.6379,
      "Commercial": 170.8495,
      "Domestic": 478.3529,
      "Industry": 1625.6123,
      "LULUCF": -122.7617,
      "Public Sector": 48.8057,
      "Transport": 516.457,
      "Waste": 76.6976
     },
     "gases_kt_co2e": {
      "CO2": 2452.8348,
      "CH4": 394.8704,
      "N2O": 53.9461
     },
     "fuels_kt_co2e": {
      "Electricity": 466.8654,
      "Gas": 355.921,
      "Transport fuel": 516.457,
      "Livestock, waste & land": 31.2058,
      "Other fuels": 119.2552,
      "Large industrial sites": 1411.9469
     },
     "gwp20": {
      "total_kt_co2e": 3691.1886,
      "per_capita_t_co2e": 21.4078,
      "sectors_kt_co2e": {
       "Agriculture": 208.4735,
       "Commercial": 180.999,
       "Domestic": 509.6939,
       "Industry": 2124.532,
       "LULUCF": -121.3693,
       "Public Sector": 51.6467,
       "Transport": 523.7487,
       "Waste": 213.4641
      },
      "gases_kt_co2e": {
       "CO2": 2452.8348,
       "CH4": 1184.6112,
       "N2O": 53.7425
      },
      "fuels_kt_co2e": {
       "Electricity": 495.3902,
       "Gas": 377.8857,
       "Transport fuel": 523.7487,
       "Livestock, waste & land": 268.9689,
       "Other fuels": 126.0469,
       "Large industrial sites": 1899.1482
      }
     }
    },
    "2006": {
     "total_kt_co2e": 2645.9145,
     "population_thousands": 173.269,
     "per_capita_t_co2e": 15.2706,
     "sectors_kt_co2e": {
      "Agriculture": 99.4441,
      "Commercial": 147.5244,
      "Domestic": 473.7204,
      "Industry": 1420.3524,
      "LULUCF": -127.2307,
      "Public Sector": 38.0865,
      "Transport": 518.6554,
      "Waste": 75.362
     },
     "gases_kt_co2e": {
      "CO2": 2224.1532,
      "CH4": 369.6576,
      "N2O": 52.1037
     },
     "fuels_kt_co2e": {
      "Electricity": 463.7598,
      "Gas": 295.3189,
      "Transport fuel": 518.6554,
      "Livestock, waste & land": 20.324,
      "Other fuels": 110.0393,
      "Large industrial sites": 1237.8171
     },
     "gwp20": {
      "total_kt_co2e": 3385.0333,
      "per_capita_t_co2e": 19.5363,
      "sectors_kt_co2e": {
       "Agriculture": 193.6917,
       "Commercial": 155.4604,
       "Domestic": 503.2284,
       "Industry": 1883.5691,
       "LULUCF": -125.8543,
       "Public Sector": 40.1284,
       "Transport": 525.4591,
       "Waste": 209.3505
      },
      "gases_kt_co2e": {
       "CO2": 2224.1532,
       "CH4": 1108.9729,
       "N2O": 51.9071
      },
      "fuels_kt_co2e": {
       "Electricity": 488.8624,
       "Gas": 313.5452,
       "Transport fuel": 525.4591,
       "Livestock, waste & land": 248.9571,
       "Other fuels": 116.5391,
       "Large industrial sites": 1691.6703
      }
     }
    },
    "2007": {
     "total_kt_co2e": 2863.7401,
     "population_thousands": 174.048,
     "per_capita_t_co2e": 16.4537,
     "sectors_kt_co2e": {
      "Agriculture": 97.911,
      "Commercial": 145.4947,
      "Domestic": 452.2999,
      "Industry": 1681.8193,
      "LULUCF": -129.7922,
      "Public Sector": 37.5646,
      "Transport": 516.9498,
      "Waste": 61.493
     },
     "gases_kt_co2e": {
      "CO2": 2409.1286,
      "CH4": 402.3938,
      "N2O": 52.2178
     },
     "fuels_kt_co2e": {
      "Electricity": 454.8819,
      "Gas": 282.1967,
      "Transport fuel": 516.9498,
      "Livestock, waste & land": 3.3436,
      "Other fuels": 114.4228,
      "Large industrial sites": 1491.9454
     },
     "gwp20": {
      "total_kt_co2e": 3668.3306,
      "per_capita_t_co2e": 21.0765,
      "sectors_kt_co2e": {
       "Agriculture": 192.4629,
       "Commercial": 153.0235,
       "Domestic": 479.8294,
       "Industry": 2240.4678,
       "LULUCF": -128.3363,
       "Public Sector": 39.5216,
       "Transport": 523.5553,
       "Waste": 167.8064
      },
      "gases_kt_co2e": {
       "CO2": 2409.1286,
       "CH4": 1207.1814,
       "N2O": 52.0208
      },
      "fuels_kt_co2e": {
       "Electricity": 478.4055,
       "Gas": 299.2697,
       "Transport fuel": 523.5553,
       "Livestock, waste & land": 204.7253,
       "Other fuels": 120.8124,
       "Large industrial sites": 2041.5624
      }
     }
    },
    "2008": {
     "total_kt_co2e": 2707.697,
     "population_thousands": 174.548,
     "per_capita_t_co2e": 15.5126,
     "sectors_kt_co2e": {
      "Agriculture": 96.2923,
      "Commercial": 142.2763,
      "Domestic": 458.0108,
      "Industry": 1542.2306,
      "LULUCF": -134.4292,
      "Public Sector": 34.7714,
      "Transport": 507.6409,
      "Waste": 60.9039
     },
     "gases_kt_co2e": {
      "CO2": 2312.6058,
      "CH4": 350.8997,
      "N2O": 44.1915
     },
     "fuels_kt_co2e": {
      "Electricity": 459.0419,
      "Gas": 273.2966,
      "Transport fuel": 507.6409,
      "Livestock, waste & land": -5.0366,
      "Other fuels": 109.3246,
      "Large industrial sites": 1363.4297
     },
     "gwp20": {
      "total_kt_co2e": 3409.3298,
      "per_capita_t_co2e": 19.5323,
      "sectors_kt_co2e": {
       "Agriculture": 186.1343,
       "Commercial": 149.5839,
       "Domestic": 484.9458,
       "Industry": 2005.0386,
       "LULUCF": -133.0103,
       "Public Sector": 36.5546,
       "Transport": 513.516,
       "Waste": 166.5669
      },
      "gases_kt_co2e": {
       "CO2": 2312.6058,
       "CH4": 1052.6992,
       "N2O": 44.0247
      },
      "fuels_kt_co2e": {
       "Electricity": 483.0232,
       "Gas": 288.7169,
       "Transport fuel": 513.516,
       "Livestock, waste & land": 190.9771,
       "Other fuels": 115.3513,
       "Large industrial sites": 1817.7452
      }
     }
    },
    "2009": {
     "total_kt_co2e": 2571.7005,
     "population_thousands": 175.432,
     "per_capita_t_co2e": 14.6592,
     "sectors_kt_co2e": {
      "Agriculture": 95.0049,
      "Commercial": 123.4725,
      "Domestic": 417.3192,
      "Industry": 1501.8031,
      "LULUCF": -136.4388,
      "Public Sector": 29.4879,
      "Transport": 484.2984,
      "Waste": 56.7533
     },
     "gases_kt_co2e": {
      "CO2": 2150.7251,
      "CH4": 377.1987,
      "N2O": 43.7769
     },
     "fuels_kt_co2e": {
      "Electricity": 409.7661,
      "Gas": 239.6954,
      "Transport fuel": 484.2984,
      "Livestock, waste & land": -9.7985,
      "Other fuels": 99.1066,
      "Large industrial sites": 1348.6327
     },
     "gwp20": {
      "total_kt_co2e": 3325.9328,
      "per_capita_t_co2e": 18.9585,
      "sectors_kt_co2e": {
       "Agriculture": 187.7666,
       "Commercial": 130.4159,
       "Domestic": 443.5284,
       "Industry": 2024.2545,
       "LULUCF": -135.0825,
       "Public Sector": 31.1517,
       "Transport": 490.1599,
       "Waste": 153.7383
      },
      "gases_kt_co2e": {
       "CO2": 2150.7251,
       "CH4": 1131.596,
       "N2O": 43.6117
      },
      "fuels_kt_co2e": {
       "Electricity": 433.612,
       "Gas": 253.5512,
       "Transport fuel": 490.1599,
       "Livestock, waste & land": 180.4327,
       "Other fuels": 105.5123,
       "Large industrial sites": 1862.6647
      }
     }
    },
    "2010": {
     "total_kt_co2e": 1766.7235,
     "population_thousands": 176.323,
     "per_capita_t_co2e": 10.0198,
     "sectors_kt_co2e": {
      "Agriculture": 93.6744,
      "Commercial": 127.8719,
      "Domestic": 445.3801,
      "Industry": 668.2119,
      "LULUCF": -137.6799,
      "Public Sector": 31.2305,
      "Transport": 482.4926,
      "Waste": 55.542
     },
     "gases_kt_co2e": {
      "CO2": 1458.1788,
      "CH4": 266.6825,
      "N2O": 41.8622
     },
     "fuels_kt_co2e": {
      "Electricity": 418.6183,
      "Gas": 265.9127,
      "Transport fuel": 482.4926,
      "Livestock, waste & land": -13.7553,
      "Other fuels": 110.2193,
      "Large industrial sites": 503.2359
     },
     "gwp20": {
      "total_kt_co2e": 2299.9306,
      "per_capita_t_co2e": 13.0438,
      "sectors_kt_co2e": {
       "Agriculture": 184.3914,
       "Commercial": 134.6049,
       "Domestic": 472.3519,
       "Industry": 974.5249,
       "LULUCF": -136.1769,
       "Public Sector": 32.9076,
       "Transport": 487.7178,
       "Waste": 149.609
      },
      "gases_kt_co2e": {
       "CO2": 1458.1788,
       "CH4": 800.0475,
       "N2O": 41.7042
      },
      "fuels_kt_co2e": {
       "Electricity": 441.0727,
       "Gas": 281.1634,
       "Transport fuel": 487.7178,
       "Livestock, waste & land": 171.6333,
       "Other fuels": 116.9698,
       "Large industrial sites": 801.3734
      }
     }
    },
    "2011": {
     "total_kt_co2e": 1527.3841,
     "population_thousands": 176.789,
     "per_capita_t_co2e": 8.6396,
     "sectors_kt_co2e": {
      "Agriculture": 89.1506,
      "Commercial": 120.8273,
      "Domestic": 390.0836,
      "Industry": 503.1662,
      "LULUCF": -141.0856,
      "Public Sector": 29.1383,
      "Transport": 475.4546,
      "Waste": 60.6491
     },
     "gases_kt_co2e": {
      "CO2": 1233.7842,
      "CH4": 251.5344,
      "N2O": 42.0657
     },
     "fuels_kt_co2e": {
      "Electricity": 401.9012,
      "Gas": 219.0617,
      "Transport fuel": 475.4546,
      "Livestock, waste & land": -13.7713,
      "Other fuels": 93.6584,
      "Large industrial sites": 351.0796
     },
     "gwp20": {
      "total_kt_co2e": 2030.2943,
      "per_capita_t_co2e": 11.4843,
      "sectors_kt_co2e": {
       "Agriculture": 175.8788,
       "Commercial": 127.4154,
       "Domestic": 415.2151,
       "Industry": 774.6227,
       "LULUCF": -139.5079,
       "Public Sector": 30.7581,
       "Transport": 481.2051,
       "Waste": 164.707
      },
      "gases_kt_co2e": {
       "CO2": 1233.7842,
       "CH4": 754.6031,
       "N2O": 41.9069
      },
      "fuels_kt_co2e": {
       "Electricity": 423.7633,
       "Gas": 232.9319,
       "Transport fuel": 481.2051,
       "Livestock, waste & land": 177.7531,
       "Other fuels": 100.3875,
       "Large industrial sites": 614.2532
      }
     }
    },
    "2012": {
     "total_kt_co2e": 1558.312,
     "population_thousands": 177.03,
     "per_capita_t_co2e": 8.8025,
     "sectors_kt_co2e": {
      "Agriculture": 89.9413,
      "Commercial": 123.6782,
      "Domestic": 419.8654,
      "Industry": 511.4443,
      "LULUCF": -136.8377,
      "Public Sector": 30.0529,
      "Transport": 456.2234,
      "Waste": 63.9442
     },
     "gases_kt_co2e": {
      "CO2": 1259.5131,
      "CH4": 257.0681,
      "N2O": 41.7309
     },
     "fuels_kt_co2e": {
      "Electricity": 415.9823,
      "Gas": 241.9011,
      "Transport fuel": 456.2234,
      "Livestock, waste & land": -7.905,
      "Other fuels": 88.8905,
      "Large industrial sites": 363.2198
     },
     "gwp20": {
      "total_kt_co2e": 2072.2906,
      "per_capita_t_co2e": 11.7059,
      "sectors_kt_co2e": {
       "Agriculture": 174.8882,
       "Commercial": 129.703,
       "Domestic": 446.5041,
       "Industry": 789.0337,
       "LULUCF": -135.2561,
       "Public Sector": 31.6226,
       "Transport": 461.0082,
       "Waste": 174.7869
      },
      "gases_kt_co2e": {
       "CO2": 1259.5131,
       "CH4": 771.2042,
       "N2O": 41.5734
      },
      "fuels_kt_co2e": {
       "Electricity": 435.1823,
       "Gas": 258.7802,
       "Transport fuel": 461.0082,
       "Livestock, waste & land": 188.6318,
       "Other fuels": 95.2613,
       "Large industrial sites": 633.4268
      }
     }
    },
    "2013": {
     "total_kt_co2e": 1519.0833,
     "population_thousands": 177.362,
     "per_capita_t_co2e": 8.5649,
     "sectors_kt_co2e": {
      "Agriculture": 84.4066,
      "Commercial": 121.571,
      "Domestic": 407.5542,
      "Industry": 516.8618,
      "LULUCF": -143.3641,
      "Public Sector": 30.872,
      "Transport": 448.4749,
      "Waste": 52.7069
     },
     "gases_kt_co2e": {
      "CO2": 1237.8709,
      "CH4": 240.3709,
      "N2O": 40.8417
     },
     "fuels_kt_co2e": {
      "Electricity": 382.6381,
      "Gas": 258.6382,
      "Transport fuel": 448.4749,
      "Livestock, waste & land": -31.0539,
      "Other fuels": 91.4606,
      "Large industrial sites": 368.9256
     },
     "gwp20": {
      "total_kt_co2e": 1999.6712,
      "per_capita_t_co2e": 11.2745,
      "sectors_kt_co2e": {
       "Agriculture": 160.6517,
       "Commercial": 126.7194,
       "Domestic": 431.2462,
       "Industry": 796.7561,
       "LULUCF": -141.9531,
       "Public Sector": 32.3457,
       "Transport": 453.0853,
       "Waste": 140.8199
      },
      "gases_kt_co2e": {
       "CO2": 1237.8709,
       "CH4": 721.1126,
       "N2O": 40.6876
      },
      "fuels_kt_co2e": {
       "Electricity": 397.2475,
       "Gas": 275.0773,
       "Transport fuel": 453.0853,
       "Livestock, waste & land": 133.9191,
       "Other fuels": 97.9198,
       "Large industrial sites": 642.4223
      }
     }
    },
    "2014": {
     "total_kt_co2e": 1179.4546,
     "population_thousands": 177.875,
     "per_capita_t_co2e": 6.6308,
     "sectors_kt_co2e": {
      "Agriculture": 81.4173,
      "Commercial": 107.5496,
      "Domestic": 349.3023,
      "Industry": 231.6127,
      "LULUCF": -142.4739,
      "Public Sector": 27.2793,
      "Transport": 469.7769,
      "Waste": 54.9904
     },
     "gases_kt_co2e": {
      "CO2": 1031.5506,
      "CH4": 109.9707,
      "N2O": 37.9333
     },
     "fuels_kt_co2e": {
      "Electricity": 331.3185,
      "Gas": 218.1969,
      "Transport fuel": 469.7769,
      "Livestock, waste & land": -26.6756,
      "Other fuels": 88.2909,
      "Large industrial sites": 98.5469
     },
     "gwp20": {
      "total_kt_co2e": 1399.2529,
      "per_capita_t_co2e": 7.8665,
      "sectors_kt_co2e": {
       "Agriculture": 158.7171,
       "Commercial": 112.7588,
       "Domestic": 371.5819,
       "Industry": 246.6752,
       "LULUCF": -140.8552,
       "Public Sector": 28.7299,
       "Transport": 474.3728,
       "Waste": 147.2724
      },
      "gases_kt_co2e": {
       "CO2": 1031.5506,
       "CH4": 329.9121,
       "N2O": 37.7901
      },
      "fuels_kt_co2e": {
       "Electricity": 346.5523,
       "Gas": 232.8603,
       "Transport fuel": 474.3728,
       "Livestock, waste & land": 143.7904,
       "Other fuels": 94.3983,
       "Large industrial sites": 107.2787
      }
     }
    },
    "2015": {
     "total_kt_co2e": 1098.4438,
     "population_thousands": 177.813,
     "per_capita_t_co2e": 6.1775,
     "sectors_kt_co2e": {
      "Agriculture": 83.5968,
      "Commercial": 96.4747,
      "Domestic": 333.5637,
      "Industry": 170.8126,
      "LULUCF": -147.0813,
      "Public Sector": 24.4205,
      "Transport": 475.6833,
      "Waste": 60.9735
     },
     "gases_kt_co2e": {
      "CO2": 949.6323,
      "CH4": 111.4077,
      "N2O": 37.4039
     },
     "fuels_kt_co2e": {
      "Electricity": 279.4686,
      "Gas": 229.0119,
      "Transport fuel": 475.6833,
      "Livestock, waste & land": -25.6684,
      "Other fuels": 90.7903,
      "Large industrial sites": 49.158
     },
     "gwp20": {
      "total_kt_co2e": 1321.1182,
      "per_capita_t_co2e": 7.4298,
      "sectors_kt_co2e": {
       "Agriculture": 161.3292,
       "Commercial": 101.3523,
       "Domestic": 355.3338,
       "Industry": 177.7423,
       "LULUCF": -145.6105,
       "Public Sector": 25.7644,
       "Transport": 480.1861,
       "Waste": 165.0206
      },
      "gases_kt_co2e": {
       "CO2": 949.6323,
       "CH4": 334.2232,
       "N2O": 37.2627
      },
      "fuels_kt_co2e": {
       "Electricity": 293.1706,
       "Gas": 243.781,
       "Transport fuel": 480.1861,
       "Livestock, waste & land": 156.8198,
       "Other fuels": 97.1366,
       "Large industrial sites": 50.024
      }
     }
    },
    "2016": {
     "total_kt_co2e": 1047.8838,
     "population_thousands": 177.855,
     "per_capita_t_co2e": 5.8918,
     "sectors_kt_co2e": {
      "Agriculture": 80.0933,
      "Commercial": 74.1386,
      "Domestic": 316.4526,
      "Industry": 161.2219,
      "LULUCF": -143.4682,
      "Public Sector": 19.9722,
      "Transport": 491.9787,
      "Waste": 47.4947
     },
     "gases_kt_co2e": {
      "CO2": 913.1503,
      "CH4": 95.1743,
      "N2O": 39.5592
     },
     "fuels_kt_co2e": {
      "Electricity": 222.2998,
      "Gas": 229.1445,
      "Transport fuel": 491.9787,
      "Livestock, waste & land": -37.0867,
      "Other fuels": 87.0449,
      "Large industrial sites": 54.5026
     },
     "gwp20": {
      "total_kt_co2e": 1238.0828,
      "per_capita_t_co2e": 6.9612,
      "sectors_kt_co2e": {
       "Agriculture": 155.0755,
       "Commercial": 77.8863,
       "Domestic": 336.2001,
       "Industry": 168.6884,
       "LULUCF": -141.7507,
       "Public Sector": 21.0219,
       "Transport": 496.5288,
       "Waste": 124.4325
      },
      "gases_kt_co2e": {
       "CO2": 913.1503,
       "CH4": 285.5228,
       "N2O": 39.4099
      },
      "fuels_kt_co2e": {
       "Electricity": 233.3913,
       "Gas": 242.1612,
       "Transport fuel": 496.5288,
       "Livestock, waste & land": 115.8822,
       "Other fuels": 93.3469,
       "Large industrial sites": 56.7725
      }
     }
    },
    "2017": {
     "total_kt_co2e": 1027.4993,
     "population_thousands": 177.616,
     "per_capita_t_co2e": 5.7849,
     "sectors_kt_co2e": {
      "Agriculture": 79.7939,
      "Commercial": 61.0277,
      "Domestic": 297.1266,
      "Industry": 171.436,
      "LULUCF": -148.4707,
      "Public Sector": 19.8278,
      "Transport": 493.5336,
      "Waste": 53.2244
     },
     "gases_kt_co2e": {
      "CO2": 887.8938,
      "CH4": 100.3992,
      "N2O": 39.2062
     },
     "fuels_kt_co2e": {
      "Electricity": 197.008,
      "Gas": 222.0429,
      "Transport fuel": 493.5336,
      "Livestock, waste & land": -36.3897,
      "Other fuels": 91.9339,
      "Large industrial sites": 59.3705
     },
     "gwp20": {
      "total_kt_co2e": 1228.1498,
      "per_capita_t_co2e": 6.9146,
      "sectors_kt_co2e": {
       "Agriculture": 155.558,
       "Commercial": 64.3094,
       "Domestic": 315.5922,
       "Industry": 179.1163,
       "LULUCF": -146.9988,
       "Public Sector": 20.9055,
       "Transport": 498.4521,
       "Waste": 141.2151
      },
      "gases_kt_co2e": {
       "CO2": 887.8938,
       "CH4": 301.1976,
       "N2O": 39.0583
      },
      "fuels_kt_co2e": {
       "Electricity": 207.2706,
       "Gas": 233.8378,
       "Transport fuel": 498.4521,
       "Livestock, waste & land": 128.1235,
       "Other fuels": 98.7064,
       "Large industrial sites": 61.7594
      }
     }
    },
    "2018": {
     "total_kt_co2e": 1016.0829,
     "population_thousands": 177.525,
     "per_capita_t_co2e": 5.7236,
     "sectors_kt_co2e": {
      "Agriculture": 77.1905,
      "Commercial": 71.9342,
      "Domestic": 291.0637,
      "Industry": 166.2327,
      "LULUCF": -147.4789,
      "Public Sector": 18.0598,
      "Transport": 485.4837,
      "Waste": 53.5972
     },
     "gases_kt_co2e": {
      "CO2": 875.0144,
      "CH4": 102.208,
      "N2O": 38.8604
     },
     "fuels_kt_co2e": {
      "Electricity": 183.0883,
      "Gas": 226.3482,
      "Transport fuel": 485.4837,
      "Livestock, waste & land": -34.2008,
      "Other fuels": 93.9392,
      "Large industrial sites": 61.4242
     },
     "gwp20": {
      "total_kt_co2e": 1220.3522,
      "per_capita_t_co2e": 6.8743,
      "sectors_kt_co2e": {
       "Agriculture": 154.9842,
       "Commercial": 75.6935,
       "Domestic": 309.4964,
       "Industry": 173.5958,
       "LULUCF": -145.901,
       "Public Sector": 18.9784,
       "Transport": 490.7762,
       "Waste": 142.7287
      },
      "gases_kt_co2e": {
       "CO2": 875.0144,
       "CH4": 306.6241,
       "N2O": 38.7138
      },
      "fuels_kt_co2e": {
       "Electricity": 192.9312,
       "Gas": 238.1781,
       "Transport fuel": 490.7762,
       "Livestock, waste & land": 133.5926,
       "Other fuels": 101.3089,
       "Large industrial sites": 63.5652
      }
     }
    },
    "2019": {
     "total_kt_co2e": 935.6291,
     "population_thousands": 177.111,
     "per_capita_t_co2e": 5.2827,
     "sectors_kt_co2e": {
      "Agriculture": 77.3941,
      "Commercial": 60.6826,
      "Domestic": 276.3231,
      "Industry": 160.0261,
      "LULUCF": -148.7769,
      "Public Sector": 17.3051,
      "Transport": 461.6124,
      "Waste": 31.0626
     },
     "gases_kt_co2e": {
      "CO2": 818.3502,
      "CH4": 77.9456,
      "N2O": 39.3333
     },
     "fuels_kt_co2e": {
      "Electricity": 162.8871,
      "Gas": 215.4678,
      "Transport fuel": 461.6124,
      "Livestock, waste & land": -58.1324,
      "Other fuels": 84.5519,
      "Large industrial sites": 69.2423
     },
     "gwp20": {
      "total_kt_co2e": 1091.3717,
      "per_capita_t_co2e": 6.1621,
      "sectors_kt_co2e": {
       "Agriculture": 153.4137,
       "Commercial": 64.21,
       "Domestic": 294.5238,
       "Industry": 166.822,
       "LULUCF": -147.2521,
       "Public Sector": 18.2421,
       "Transport": 466.3453,
       "Waste": 75.0669
      },
      "gases_kt_co2e": {
       "CO2": 818.3502,
       "CH4": 233.8367,
       "N2O": 39.1849
      },
      "fuels_kt_co2e": {
       "Electricity": 172.7304,
       "Gas": 226.7405,
       "Transport fuel": 466.3453,
       "Livestock, waste & land": 62.7198,
       "Other fuels": 91.6494,
       "Large industrial sites": 71.1863
      }
     }
    },
    "2020": {
     "total_kt_co2e": 845.4183,
     "population_thousands": 175.937,
     "per_capita_t_co2e": 4.8052,
     "sectors_kt_co2e": {
      "Agriculture": 74.2177,
      "Commercial": 53.9833,
      "Domestic": 273.3426,
      "Industry": 154.3743,
      "LULUCF": -151.5594,
      "Public Sector": 16.6904,
      "Transport": 390.7947,
      "Waste": 33.5747
     },
     "gases_kt_co2e": {
      "CO2": 730.4478,
      "CH4": 77.1522,
      "N2O": 37.8183
     },
     "fuels_kt_co2e": {
      "Electricity": 143.6656,
      "Gas": 215.8614,
      "Transport fuel": 390.7947,
      "Livestock, waste & land": -61.6003,
      "Other fuels": 94.1886,
      "Large industrial sites": 62.5084
     },
     "gwp20": {
      "total_kt_co2e": 999.5799,
      "per_capita_t_co2e": 5.6815,
      "sectors_kt_co2e": {
       "Agriculture": 147.0618,
       "Commercial": 57.0357,
       "Domestic": 291.1615,
       "Industry": 159.8409,
       "LULUCF": -150.2505,
       "Public Sector": 17.5646,
       "Transport": 394.6998,
       "Waste": 82.4661
      },
      "gases_kt_co2e": {
       "CO2": 730.4478,
       "CH4": 231.4565,
       "N2O": 37.6756
      },
      "fuels_kt_co2e": {
       "Electricity": 152.5487,
       "Gas": 226.544,
       "Transport fuel": 394.6998,
       "Livestock, waste & land": 60.766,
       "Other fuels": 101.5821,
       "Large industrial sites": 63.4392
      }
     }
    },
    "2021": {
     "total_kt_co2e": 878.4048,
     "population_thousands": 176.217,
     "per_capita_t_co2e": 4.9848,
     "sectors_kt_co2e": {
      "Agriculture": 73.8396,
      "Commercial": 61.6652,
      "Domestic": 274.1867,
      "Industry": 158.1412,
      "LULUCF": -146.8047,
      "Public Sector": 18.451,
      "Transport": 408.2954,
      "Waste": 30.6304
     },
     "gases_kt_co2e": {
      "CO2": 767.6938,
      "CH4": 73.1815,
      "N2O": 37.5295
     },
     "fuels_kt_co2e": {
      "Electricity": 155.4464,
      "Gas": 221.3848,
      "Transport fuel": 408.2954,
      "Livestock, waste & land": -59.8777,
      "Other fuels": 92.6682,
      "Large industrial sites": 60.4878
     },
     "gwp20": {
      "total_kt_co2e": 1024.6262,
      "per_capita_t_co2e": 5.8146,
      "sectors_kt_co2e": {
       "Agriculture": 146.3975,
       "Commercial": 64.947,
       "Domestic": 290.9807,
       "Industry": 163.3157,
       "LULUCF": -145.2511,
       "Public Sector": 19.3508,
       "Transport": 411.5889,
       "Waste": 73.2967
      },
      "gases_kt_co2e": {
       "CO2": 767.6938,
       "CH4": 219.5445,
       "N2O": 37.3879
      },
      "fuels_kt_co2e": {
       "Electricity": 164.3515,
       "Gas": 231.179,
       "Transport fuel": 411.5889,
       "Livestock, waste & land": 56.2611,
       "Other fuels": 99.6231,
       "Large industrial sites": 61.6224
      }
     }
    },
    "2022": {
     "total_kt_co2e": 798.8012,
     "population_thousands": 175.937,
     "per_capita_t_co2e": 4.5403,
     "sectors_kt_co2e": {
      "Agriculture": 67.0652,
      "Commercial": 79.0143,
      "Domestic": 234.4811,
      "Industry": 116.7706,
      "LULUCF": -142.8502,
      "Public Sector": 16.5873,
      "Transport": 401.8841,
      "Waste": 25.8488
     },
     "gases_kt_co2e": {
      "CO2": 698.1374,
      "CH4": 65.6213,
      "N2O": 35.0424
     },
     "fuels_kt_co2e": {
      "Electricity": 145.657,
      "Gas": 185.2438,
      "Transport fuel": 401.8841,
      "Livestock, waste & land": -63.722,
      "Other fuels": 71.2866,
      "Large industrial sites": 58.4516
     },
     "gwp20": {
      "total_kt_co2e": 929.9114,
      "per_capita_t_co2e": 5.2855,
      "sectors_kt_co2e": {
       "Agriculture": 137.0144,
       "Commercial": 83.3335,
       "Domestic": 249.5763,
       "Industry": 120.2057,
       "LULUCF": -141.1575,
       "Public Sector": 17.4337,
       "Transport": 404.7005,
       "Waste": 58.8048
      },
      "gases_kt_co2e": {
       "CO2": 698.1374,
       "CH4": 196.8639,
       "N2O": 34.9102
      },
      "fuels_kt_co2e": {
       "Electricity": 153.9443,
       "Gas": 193.7697,
       "Transport fuel": 404.7005,
       "Livestock, waste & land": 40.3597,
       "Other fuels": 77.641,
       "Large industrial sites": 59.4962
      }
     }
    },
    "2023": {
     "total_kt_co2e": 765.4591,
     "population_thousands": 175.724,
     "per_capita_t_co2e": 4.356,
     "sectors_kt_co2e": {
      "Agriculture": 64.2194,
      "Commercial": 67.58,
      "Domestic": 217.5255,
      "Industry": 122.6778,
      "LULUCF": -147.1797,
      "Public Sector": 15.3915,
      "Transport": 395.4757,
      "Waste": 29.7689
     },
     "gases_kt_co2e": {
      "CO2": 667.8411,
      "CH4": 63.9512,
      "N2O": 33.6668
     },
     "fuels_kt_co2e": {
      "Electricity": 122.6553,
      "Gas": 174.4214,
      "Transport fuel": 395.4757,
      "Livestock, waste & land": -69.6735,
      "Other fuels": 87.1206,
      "Large industrial sites": 55.4597
     },
     "gwp20": {
      "total_kt_co2e": 893.2346,
      "per_capita_t_co2e": 5.0832,
      "sectors_kt_co2e": {
       "Agriculture": 125.8641,
       "Commercial": 71.3583,
       "Domestic": 231.4152,
       "Industry": 125.9048,
       "LULUCF": -145.8394,
       "Public Sector": 16.1797,
       "Transport": 398.2194,
       "Waste": 70.1325
      },
      "gases_kt_co2e": {
       "CO2": 667.8411,
       "CH4": 191.8537,
       "N2O": 33.5398
      },
      "fuels_kt_co2e": {
       "Electricity": 129.9543,
       "Gas": 182.3241,
       "Transport fuel": 398.2194,
       "Livestock, waste & land": 33.1673,
       "Other fuels": 93.1232,
       "Large industrial sites": 56.4463
      }
     }
    },
    "2024": {
     "total_kt_co2e": 731.9187,
     "population_thousands": 176.116,
     "per_capita_t_co2e": 4.1559,
     "sectors_kt_co2e": {
      "Agriculture": 62.469,
      "Commercial": 56.7638,
      "Domestic": 218.864,
      "Industry": 99.8554,
      "LULUCF": -145.2271,
      "Public Sector": 14.4366,
      "Transport": 397.7428,
      "Waste": 27.0142
     },
     "gases_kt_co2e": {
      "CO2": 639.6316,
      "CH4": 59.1408,
      "N2O": 33.1464
     },
     "fuels_kt_co2e": {
      "Electricity": 100.1917,
      "Gas": 181.9775,
      "Transport fuel": 397.7428,
      "Livestock, waste & land": -72.8828,
      "Other fuels": 72.9095,
      "Large industrial sites": 51.98
     },
     "gwp20": {
      "total_kt_co2e": 850.0751,
      "per_capita_t_co2e": 4.8268,
      "sectors_kt_co2e": {
       "Agriculture": 120.697,
       "Commercial": 60.1773,
       "Domestic": 232.8901,
       "Industry": 103.0864,
       "LULUCF": -143.9007,
       "Public Sector": 15.1906,
       "Transport": 400.42,
       "Waste": 61.5144
      },
      "gases_kt_co2e": {
       "CO2": 639.6316,
       "CH4": 177.4223,
       "N2O": 33.0213
      },
      "fuels_kt_co2e": {
       "Electricity": 106.8355,
       "Gas": 190.084,
       "Transport fuel": 400.42,
       "Livestock, waste & land": 20.6194,
       "Other fuels": 79.1802,
       "Large industrial sites": 52.936
      }
     }
    }
   }
  },
  "test-valley": {
   "name": "Test Valley",
   "las": [
    "Test Valley"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 1193.5186,
     "population_thousands": 112.811,
     "per_capita_t_co2e": 10.5798,
     "sectors_kt_co2e": {
      "Agriculture": 123.2093,
      "Commercial": 128.9056,
      "Domestic": 309.827,
      "Industry": 94.1176,
      "LULUCF": -11.4884,
      "Public Sector": 43.289,
      "Transport": 455.2813,
      "Waste": 50.3772
     },
     "gases_kt_co2e": {
      "CO2": 1021.6053,
      "CH4": 113.8001,
      "N2O": 58.1133
     },
     "fuels_kt_co2e": {
      "Electricity": 314.2529,
      "Gas": 157.6717,
      "Transport fuel": 455.2813,
      "Livestock, waste & land": 134.4741,
      "Other fuels": 127.2798,
      "Large industrial sites": 4.5589
     },
     "gwp20": {
      "total_kt_co2e": 1420.8995,
      "per_capita_t_co2e": 12.5954,
      "sectors_kt_co2e": {
       "Agriculture": 212.6218,
       "Commercial": 136.4692,
       "Domestic": 328.3853,
       "Industry": 98.0847,
       "LULUCF": -4.2975,
       "Public Sector": 45.7971,
       "Transport": 461.4138,
       "Waste": 142.4251
      },
      "gases_kt_co2e": {
       "CO2": 1021.6053,
       "CH4": 341.4002,
       "N2O": 57.894
      },
      "fuels_kt_co2e": {
       "Electricity": 333.4533,
       "Gas": 167.402,
       "Transport fuel": 461.4138,
       "Livestock, waste & land": 322.5027,
       "Other fuels": 131.554,
       "Large industrial sites": 4.5737
      }
     }
    },
    "2006": {
     "total_kt_co2e": 1199.605,
     "population_thousands": 113.53,
     "per_capita_t_co2e": 10.5664,
     "sectors_kt_co2e": {
      "Agriculture": 114.7406,
      "Commercial": 137.0602,
      "Domestic": 314.5574,
      "Industry": 95.3121,
      "LULUCF": -12.3958,
      "Public Sector": 45.5983,
      "Transport": 454.7778,
      "Waste": 49.9544
     },
     "gases_kt_co2e": {
      "CO2": 1038.5934,
      "CH4": 107.3838,
      "N2O": 53.628
     },
     "fuels_kt_co2e": {
      "Electricity": 329.247,
      "Gas": 162.4428,
      "Transport fuel": 454.7778,
      "Livestock, waste & land": 124.5241,
      "Other fuels": 125.6001,
      "Large industrial sites": 3.0133
     },
     "gwp20": {
      "total_kt_co2e": 1414.1704,
      "per_capita_t_co2e": 12.4564,
      "sectors_kt_co2e": {
       "Agriculture": 193.9164,
       "Commercial": 144.3375,
       "Domestic": 332.2896,
       "Industry": 99.2205,
       "LULUCF": -5.2375,
       "Public Sector": 48.1098,
       "Transport": 460.4786,
       "Waste": 141.0555
      },
      "gases_kt_co2e": {
       "CO2": 1038.5934,
       "CH4": 322.1514,
       "N2O": 53.4256
      },
      "fuels_kt_co2e": {
       "Electricity": 347.0686,
       "Gas": 172.4683,
       "Transport fuel": 460.4786,
       "Livestock, waste & land": 301.3698,
       "Other fuels": 129.7607,
       "Large industrial sites": 3.0243
      }
     }
    },
    "2007": {
     "total_kt_co2e": 1178.6143,
     "population_thousands": 114.433,
     "per_capita_t_co2e": 10.2996,
     "sectors_kt_co2e": {
      "Agriculture": 121.6735,
      "Commercial": 133.3988,
      "Domestic": 300.0592,
      "Industry": 92.5576,
      "LULUCF": -14.1432,
      "Public Sector": 39.7313,
      "Transport": 463.8118,
      "Waste": 41.5253
     },
     "gases_kt_co2e": {
      "CO2": 1021.8415,
      "CH4": 102.5518,
      "N2O": 54.221
     },
     "fuels_kt_co2e": {
      "Electricity": 328.2365,
      "Gas": 142.6731,
      "Transport fuel": 463.8118,
      "Livestock, waste & land": 119.7787,
      "Other fuels": 121.2903,
      "Large industrial sites": 2.8241
     },
     "gwp20": {
      "total_kt_co2e": 1383.5135,
      "per_capita_t_co2e": 12.0902,
      "sectors_kt_co2e": {
       "Agriculture": 210.9913,
       "Commercial": 140.1672,
       "Domestic": 316.7403,
       "Industry": 96.094,
       "LULUCF": -6.9715,
       "Public Sector": 41.8288,
       "Transport": 469.4783,
       "Waste": 115.1851
      },
      "gases_kt_co2e": {
       "CO2": 1021.8415,
       "CH4": 307.6555,
       "N2O": 54.0164
      },
      "fuels_kt_co2e": {
       "Electricity": 345.2108,
       "Gas": 151.3049,
       "Transport fuel": 469.4783,
       "Livestock, waste & land": 289.3411,
       "Other fuels": 125.3454,
       "Large industrial sites": 2.8329
      }
     }
    },
    "2008": {
     "total_kt_co2e": 1140.884,
     "population_thousands": 115.101,
     "per_capita_t_co2e": 9.912,
     "sectors_kt_co2e": {
      "Agriculture": 125.2471,
      "Commercial": 129.8602,
      "Domestic": 301.6089,
      "Industry": 82.555,
      "LULUCF": -16.511,
      "Public Sector": 39.5831,
      "Transport": 437.2009,
      "Waste": 41.3398
     },
     "gases_kt_co2e": {
      "CO2": 986.372,
      "CH4": 99.4432,
      "N2O": 55.0687
     },
     "fuels_kt_co2e": {
      "Electricity": 318.5822,
      "Gas": 146.606,
      "Transport fuel": 437.2009,
      "Livestock, waste & land": 116.806,
      "Other fuels": 119.5044,
      "Large industrial sites": 2.1844
     },
     "gwp20": {
      "total_kt_co2e": 1339.5625,
      "per_capita_t_co2e": 11.6381,
      "sectors_kt_co2e": {
       "Agriculture": 210.6181,
       "Commercial": 136.4689,
       "Domestic": 317.8544,
       "Industry": 85.9349,
       "LULUCF": -9.388,
       "Public Sector": 41.6504,
       "Transport": 442.0445,
       "Waste": 114.3793
      },
      "gases_kt_co2e": {
       "CO2": 986.372,
       "CH4": 298.3296,
       "N2O": 54.8609
      },
      "fuels_kt_co2e": {
       "Electricity": 335.2256,
       "Gas": 154.878,
       "Transport fuel": 442.0445,
       "Livestock, waste & land": 281.7446,
       "Other fuels": 123.4824,
       "Large industrial sites": 2.1874
      }
     }
    },
    "2009": {
     "total_kt_co2e": 1087.362,
     "population_thousands": 115.251,
     "per_capita_t_co2e": 9.4347,
     "sectors_kt_co2e": {
      "Agriculture": 122.1103,
      "Commercial": 117.1232,
      "Domestic": 278.8941,
      "Industry": 75.5868,
      "LULUCF": -16.0669,
      "Public Sector": 38.549,
      "Transport": 427.8915,
      "Waste": 43.274
     },
     "gases_kt_co2e": {
      "CO2": 933.1313,
      "CH4": 99.6884,
      "N2O": 54.5424
     },
     "fuels_kt_co2e": {
      "Electricity": 283.2874,
      "Gas": 142.5742,
      "Transport fuel": 427.8915,
      "Livestock, waste & land": 116.8577,
      "Other fuels": 114.9381,
      "Large industrial sites": 1.813
     },
     "gwp20": {
      "total_kt_co2e": 1286.5329,
      "per_capita_t_co2e": 11.1629,
      "sectors_kt_co2e": {
       "Agriculture": 204.2992,
       "Commercial": 123.6919,
       "Domestic": 294.9395,
       "Industry": 79.0437,
       "LULUCF": -8.9966,
       "Public Sector": 40.742,
       "Transport": 432.9178,
       "Waste": 119.8954
      },
      "gases_kt_co2e": {
       "CO2": 933.1313,
       "CH4": 299.0651,
       "N2O": 54.3365
      },
      "fuels_kt_co2e": {
       "Electricity": 299.7731,
       "Gas": 150.8158,
       "Transport fuel": 432.9178,
       "Livestock, waste & land": 282.1147,
       "Other fuels": 119.0959,
       "Large industrial sites": 1.8157
      }
     }
    },
    "2010": {
     "total_kt_co2e": 1112.8169,
     "population_thousands": 115.814,
     "per_capita_t_co2e": 9.6087,
     "sectors_kt_co2e": {
      "Agriculture": 118.5583,
      "Commercial": 122.7827,
      "Domestic": 300.8912,
      "Industry": 83.7867,
      "LULUCF": -15.865,
      "Public Sector": 41.6345,
      "Transport": 425.4564,
      "Waste": 35.5721
     },
     "gases_kt_co2e": {
      "CO2": 970.0639,
      "CH4": 89.8897,
      "N2O": 52.8633
     },
     "fuels_kt_co2e": {
      "Electricity": 293.8808,
      "Gas": 158.2068,
      "Transport fuel": 425.4564,
      "Livestock, waste & land": 105.2689,
      "Other fuels": 128.4119,
      "Large industrial sites": 1.5919
     },
     "gwp20": {
      "total_kt_co2e": 1292.3966,
      "per_capita_t_co2e": 11.1592,
      "sectors_kt_co2e": {
       "Agriculture": 197.0509,
       "Commercial": 129.2188,
       "Domestic": 317.3955,
       "Industry": 87.3109,
       "LULUCF": -8.7577,
       "Public Sector": 43.911,
       "Transport": 429.9305,
       "Waste": 96.3367
      },
      "gases_kt_co2e": {
       "CO2": 970.0639,
       "CH4": 269.669,
       "N2O": 52.6638
      },
      "fuels_kt_co2e": {
       "Electricity": 309.6444,
       "Gas": 167.2803,
       "Transport fuel": 429.9305,
       "Livestock, waste & land": 251.0152,
       "Other fuels": 132.9314,
       "Large industrial sites": 1.5949
      }
     }
    },
    "2011": {
     "total_kt_co2e": 1045.3752,
     "population_thousands": 116.698,
     "per_capita_t_co2e": 8.958,
     "sectors_kt_co2e": {
      "Agriculture": 113.5358,
      "Commercial": 116.0071,
      "Domestic": 266.9499,
      "Industry": 79.3944,
      "LULUCF": -17.4792,
      "Public Sector": 37.8653,
      "Transport": 416.8593,
      "Waste": 32.2426
     },
     "gases_kt_co2e": {
      "CO2": 907.2134,
      "CH4": 84.5572,
      "N2O": 53.6045
     },
     "fuels_kt_co2e": {
      "Electricity": 283.1968,
      "Gas": 132.9906,
      "Transport fuel": 416.8593,
      "Livestock, waste & land": 99.387,
      "Other fuels": 110.9042,
      "Large industrial sites": 2.0371
     },
     "gwp20": {
      "total_kt_co2e": 1214.2872,
      "per_capita_t_co2e": 10.4054,
      "sectors_kt_co2e": {
       "Agriculture": 188.9765,
       "Commercial": 122.296,
       "Domestic": 282.5729,
       "Industry": 82.8562,
       "LULUCF": -10.3664,
       "Public Sector": 40.0425,
       "Transport": 421.7722,
       "Waste": 86.1373
      },
      "gases_kt_co2e": {
       "CO2": 907.2134,
       "CH4": 253.6716,
       "N2O": 53.4022
      },
      "fuels_kt_co2e": {
       "Electricity": 298.6018,
       "Gas": 141.4111,
       "Transport fuel": 421.7722,
       "Livestock, waste & land": 235.2427,
       "Other fuels": 115.2195,
       "Large industrial sites": 2.0399
      }
     }
    },
    "2012": {
     "total_kt_co2e": 1101.7871,
     "population_thousands": 117.462,
     "per_capita_t_co2e": 9.3799,
     "sectors_kt_co2e": {
      "Agriculture": 117.5594,
      "Commercial": 133.0724,
      "Domestic": 284.2078,
      "Industry": 85.8909,
      "LULUCF": -15.6599,
      "Public Sector": 42.8939,
      "Transport": 419.644,
      "Waste": 34.1786
     },
     "gases_kt_co2e": {
      "CO2": 962.1737,
      "CH4": 85.567,
      "N2O": 54.0464
     },
     "fuels_kt_co2e": {
      "Electricity": 315.6233,
      "Gas": 148.5475,
      "Transport fuel": 419.644,
      "Livestock, waste & land": 101.5519,
      "Other fuels": 114.4012,
      "Large industrial sites": 2.0192
     },
     "gwp20": {
      "total_kt_co2e": 1272.7173,
      "per_capita_t_co2e": 10.8351,
      "sectors_kt_co2e": {
       "Agriculture": 190.8007,
       "Commercial": 139.454,
       "Domestic": 300.3682,
       "Industry": 89.4474,
       "LULUCF": -8.5722,
       "Public Sector": 45.3116,
       "Transport": 423.9062,
       "Waste": 92.0014
      },
      "gases_kt_co2e": {
       "CO2": 962.1737,
       "CH4": 256.701,
       "N2O": 53.8425
      },
      "fuels_kt_co2e": {
       "Electricity": 330.1912,
       "Gas": 158.9126,
       "Transport fuel": 423.9062,
       "Livestock, waste & land": 239.0915,
       "Other fuels": 118.5939,
       "Large industrial sites": 2.0218
      }
     }
    },
    "2013": {
     "total_kt_co2e": 1083.1994,
     "population_thousands": 119.068,
     "per_capita_t_co2e": 9.0973,
     "sectors_kt_co2e": {
      "Agriculture": 122.4448,
      "Commercial": 125.9106,
      "Domestic": 278.6825,
      "Industry": 83.4766,
      "LULUCF": -17.9104,
      "Public Sector": 42.189,
      "Transport": 415.069,
      "Waste": 33.3373
     },
     "gases_kt_co2e": {
      "CO2": 940.2177,
      "CH4": 85.0238,
      "N2O": 57.9579
     },
     "fuels_kt_co2e": {
      "Electricity": 291.6477,
      "Gas": 153.8194,
      "Transport fuel": 415.069,
      "Livestock, waste & land": 104.0335,
      "Other fuels": 116.787,
      "Large industrial sites": 1.8428
     },
     "gwp20": {
      "total_kt_co2e": 1253.0283,
      "per_capita_t_co2e": 10.5236,
      "sectors_kt_co2e": {
       "Agriculture": 200.5912,
       "Commercial": 131.0357,
       "Domestic": 293.1274,
       "Industry": 86.4839,
       "LULUCF": -10.88,
       "Public Sector": 44.3327,
       "Transport": 419.2037,
       "Waste": 89.1337
      },
      "gases_kt_co2e": {
       "CO2": 940.2177,
       "CH4": 255.0713,
       "N2O": 57.7392
      },
      "fuels_kt_co2e": {
       "Electricity": 302.783,
       "Gas": 163.5962,
       "Transport fuel": 419.2037,
       "Livestock, waste & land": 244.4472,
       "Other fuels": 121.1528,
       "Large industrial sites": 1.8454
      }
     }
    },
    "2014": {
     "total_kt_co2e": 1008.7805,
     "population_thousands": 120.478,
     "per_capita_t_co2e": 8.3732,
     "sectors_kt_co2e": {
      "Agriculture": 111.3769,
      "Commercial": 108.5579,
      "Domestic": 241.3866,
      "Industry": 74.2701,
      "LULUCF": -17.5612,
      "Public Sector": 36.3692,
      "Transport": 419.1396,
      "Waste": 35.2414
     },
     "gases_kt_co2e": {
      "CO2": 868.5252,
      "CH4": 85.4698,
      "N2O": 54.7855
     },
     "fuels_kt_co2e": {
      "Electricity": 247.2166,
      "Gas": 131.3485,
      "Transport fuel": 419.1396,
      "Livestock, waste & land": 102.4022,
      "Other fuels": 106.6191,
      "Large industrial sites": 2.0545
     },
     "gwp20": {
      "total_kt_co2e": 1179.5135,
      "per_capita_t_co2e": 9.7903,
      "sectors_kt_co2e": {
       "Agriculture": 188.0775,
       "Commercial": 113.6862,
       "Domestic": 255.1202,
       "Industry": 77.2323,
       "LULUCF": -10.5347,
       "Public Sector": 38.4051,
       "Transport": 423.1244,
       "Waste": 94.4025
      },
      "gases_kt_co2e": {
       "CO2": 868.5252,
       "CH4": 256.4095,
       "N2O": 54.5788
      },
      "fuels_kt_co2e": {
       "Electricity": 258.5835,
       "Gas": 140.1756,
       "Transport fuel": 423.1244,
       "Livestock, waste & land": 244.8029,
       "Other fuels": 110.7703,
       "Large industrial sites": 2.0569
      }
     }
    },
    "2015": {
     "total_kt_co2e": 989.4534,
     "population_thousands": 122.256,
     "per_capita_t_co2e": 8.0933,
     "sectors_kt_co2e": {
      "Agriculture": 116.7728,
      "Commercial": 91.8438,
      "Domestic": 231.0063,
      "Industry": 69.6321,
      "LULUCF": -20.099,
      "Public Sector": 33.1975,
      "Transport": 427.2359,
      "Waste": 39.864
     },
     "gases_kt_co2e": {
      "CO2": 846.5547,
      "CH4": 87.9422,
      "N2O": 54.9566
     },
     "fuels_kt_co2e": {
      "Electricity": 207.0703,
      "Gas": 137.2368,
      "Transport fuel": 427.2359,
      "Livestock, waste & land": 102.7425,
      "Other fuels": 113.1443,
      "Large industrial sites": 2.0238
     },
     "gwp20": {
      "total_kt_co2e": 1165.1307,
      "per_capita_t_co2e": 9.5303,
      "sectors_kt_co2e": {
       "Agriculture": 190.5128,
       "Commercial": 96.4532,
       "Domestic": 244.4929,
       "Industry": 72.4089,
       "LULUCF": -13.1347,
       "Public Sector": 35.0944,
       "Transport": 431.1595,
       "Waste": 108.1437
      },
      "gases_kt_co2e": {
       "CO2": 846.5547,
       "CH4": 263.8266,
       "N2O": 54.7492
      },
      "fuels_kt_co2e": {
       "Electricity": 217.2226,
       "Gas": 146.0873,
       "Transport fuel": 431.1595,
       "Livestock, waste & land": 251.1901,
       "Other fuels": 117.4446,
       "Large industrial sites": 2.0265
      }
     }
    },
    "2016": {
     "total_kt_co2e": 974.5438,
     "population_thousands": 124.155,
     "per_capita_t_co2e": 7.8494,
     "sectors_kt_co2e": {
      "Agriculture": 111.3541,
      "Commercial": 78.2485,
      "Domestic": 221.6153,
      "Industry": 67.6156,
      "LULUCF": -17.3029,
      "Public Sector": 29.0866,
      "Transport": 442.8598,
      "Waste": 41.0668
     },
     "gases_kt_co2e": {
      "CO2": 835.2291,
      "CH4": 86.7879,
      "N2O": 52.5268
     },
     "fuels_kt_co2e": {
      "Electricity": 168.3411,
      "Gas": 148.1793,
      "Transport fuel": 442.8598,
      "Livestock, waste & land": 103.161,
      "Other fuels": 110.261,
      "Large industrial sites": 1.7416
     },
     "gwp20": {
      "total_kt_co2e": 1147.9213,
      "per_capita_t_co2e": 9.2459,
      "sectors_kt_co2e": {
       "Agriculture": 182.4891,
       "Commercial": 82.2382,
       "Domestic": 234.0932,
       "Industry": 70.2296,
       "LULUCF": -10.2586,
       "Public Sector": 30.6435,
       "Transport": 446.8374,
       "Waste": 111.6489
      },
      "gases_kt_co2e": {
       "CO2": 835.2291,
       "CH4": 260.3637,
       "N2O": 52.3285
      },
      "fuels_kt_co2e": {
       "Electricity": 176.7403,
       "Gas": 156.5968,
       "Transport fuel": 446.8374,
       "Livestock, waste & land": 251.4415,
       "Other fuels": 114.5593,
       "Large industrial sites": 1.746
      }
     }
    },
    "2017": {
     "total_kt_co2e": 942.2323,
     "population_thousands": 125.25,
     "per_capita_t_co2e": 7.5228,
     "sectors_kt_co2e": {
      "Agriculture": 113.7541,
      "Commercial": 61.7818,
      "Domestic": 208.1141,
      "Industry": 66.2871,
      "LULUCF": -18.9872,
      "Public Sector": 23.6698,
      "Transport": 451.6813,
      "Waste": 35.9313
     },
     "gases_kt_co2e": {
      "CO2": 806.6917,
      "CH4": 80.8434,
      "N2O": 54.6973
     },
     "fuels_kt_co2e": {
      "Electricity": 150.1633,
      "Gas": 133.7273,
      "Transport fuel": 451.6813,
      "Livestock, waste & land": 98.2412,
      "Other fuels": 106.5775,
      "Large industrial sites": 1.8418
     },
     "gwp20": {
      "total_kt_co2e": 1103.7128,
      "per_capita_t_co2e": 8.8121,
      "sectors_kt_co2e": {
       "Agriculture": 185.2011,
       "Commercial": 65.1166,
       "Domestic": 219.9026,
       "Industry": 68.8648,
       "LULUCF": -12.0706,
       "Public Sector": 24.945,
       "Transport": 456.0701,
       "Waste": 95.6832
      },
      "gases_kt_co2e": {
       "CO2": 806.6917,
       "CH4": 242.5303,
       "N2O": 54.4909
      },
      "fuels_kt_co2e": {
       "Electricity": 157.9856,
       "Gas": 140.8308,
       "Transport fuel": 456.0701,
       "Livestock, waste & land": 235.8016,
       "Other fuels": 111.1785,
       "Large industrial sites": 1.8462
      }
     }
    },
    "2018": {
     "total_kt_co2e": 943.6972,
     "population_thousands": 126.474,
     "per_capita_t_co2e": 7.4616,
     "sectors_kt_co2e": {
      "Agriculture": 105.3203,
      "Commercial": 95.272,
      "Domestic": 205.93,
      "Industry": 54.941,
      "LULUCF": -19.1002,
      "Public Sector": 21.3533,
      "Transport": 447.5682,
      "Waste": 32.4126
     },
     "gases_kt_co2e": {
      "CO2": 810.7846,
      "CH4": 78.6425,
      "N2O": 54.27
     },
     "fuels_kt_co2e": {
      "Electricity": 136.2035,
      "Gas": 160.8273,
      "Transport fuel": 447.5682,
      "Livestock, waste & land": 94.5629,
      "Other fuels": 103.4031,
      "Large industrial sites": 1.1321
     },
     "gwp20": {
      "total_kt_co2e": 1100.7774,
      "per_capita_t_co2e": 8.7036,
      "sectors_kt_co2e": {
       "Agriculture": 178.2565,
       "Commercial": 100.3333,
       "Domestic": 217.8037,
       "Industry": 57.0994,
       "LULUCF": -12.1649,
       "Public Sector": 22.4423,
       "Transport": 452.3438,
       "Waste": 84.6633
      },
      "gases_kt_co2e": {
       "CO2": 810.7846,
       "CH4": 235.9276,
       "N2O": 54.0652
      },
      "fuels_kt_co2e": {
       "Electricity": 143.5259,
       "Gas": 169.2329,
       "Transport fuel": 452.3438,
       "Livestock, waste & land": 226.2057,
       "Other fuels": 108.3326,
       "Large industrial sites": 1.1365
      }
     }
    },
    "2019": {
     "total_kt_co2e": 903.9263,
     "population_thousands": 127.652,
     "per_capita_t_co2e": 7.0812,
     "sectors_kt_co2e": {
      "Agriculture": 105.7884,
      "Commercial": 78.5635,
      "Domestic": 196.7016,
      "Industry": 54.4165,
      "LULUCF": -20.0017,
      "Public Sector": 19.7762,
      "Transport": 440.0974,
      "Waste": 28.5844
     },
     "gases_kt_co2e": {
      "CO2": 776.0011,
      "CH4": 72.3865,
      "N2O": 55.5386
     },
     "fuels_kt_co2e": {
      "Electricity": 120.6068,
      "Gas": 148.815,
      "Transport fuel": 440.0974,
      "Livestock, waste & land": 88.9292,
      "Other fuels": 103.5188,
      "Large industrial sites": 1.9591
     },
     "gwp20": {
      "total_kt_co2e": 1048.4898,
      "per_capita_t_co2e": 8.2137,
      "sectors_kt_co2e": {
       "Agriculture": 175.4556,
       "Commercial": 83.0917,
       "Domestic": 208.4675,
       "Industry": 56.6625,
       "LULUCF": -13.1148,
       "Public Sector": 20.8436,
       "Transport": 444.505,
       "Waste": 72.5787
      },
      "gases_kt_co2e": {
       "CO2": 776.0011,
       "CH4": 217.1596,
       "N2O": 55.329
      },
      "fuels_kt_co2e": {
       "Electricity": 127.895,
       "Gas": 156.6006,
       "Transport fuel": 444.505,
       "Livestock, waste & land": 208.9512,
       "Other fuels": 108.5775,
       "Large industrial sites": 1.9604
      }
     }
    },
    "2020": {
     "total_kt_co2e": 797.4536,
     "population_thousands": 128.858,
     "per_capita_t_co2e": 6.1886,
     "sectors_kt_co2e": {
      "Agriculture": 101.7782,
      "Commercial": 61.6103,
      "Domestic": 196.3648,
      "Industry": 53.8728,
      "LULUCF": -20.3918,
      "Public Sector": 20.9231,
      "Transport": 359.2445,
      "Waste": 24.0517
     },
     "gases_kt_co2e": {
      "CO2": 679.9294,
      "CH4": 65.1466,
      "N2O": 52.3777
     },
     "fuels_kt_co2e": {
      "Electricity": 106.048,
      "Gas": 146.234,
      "Transport fuel": 359.2445,
      "Livestock, waste & land": 79.2913,
      "Other fuels": 104.7785,
      "Large industrial sites": 1.8574
     },
     "gwp20": {
      "total_kt_co2e": 927.5491,
      "per_capita_t_co2e": 7.1982,
      "sectors_kt_co2e": {
       "Agriculture": 167.8684,
       "Commercial": 65.1205,
       "Domestic": 208.1118,
       "Industry": 56.1184,
       "LULUCF": -13.5981,
       "Public Sector": 22.0051,
       "Transport": 362.7605,
       "Waste": 59.1625
      },
      "gases_kt_co2e": {
       "CO2": 679.9294,
       "CH4": 195.4397,
       "N2O": 52.18
      },
      "fuels_kt_co2e": {
       "Electricity": 112.6053,
       "Gas": 153.4709,
       "Transport fuel": 362.7605,
       "Livestock, waste & land": 186.7689,
       "Other fuels": 110.0849,
       "Large industrial sites": 1.8586
      }
     }
    },
    "2021": {
     "total_kt_co2e": 840.241,
     "population_thousands": 131.158,
     "per_capita_t_co2e": 6.4063,
     "sectors_kt_co2e": {
      "Agriculture": 101.7591,
      "Commercial": 71.9215,
      "Domestic": 197.1403,
      "Industry": 59.2518,
      "LULUCF": -18.4446,
      "Public Sector": 22.4769,
      "Transport": 378.9073,
      "Waste": 27.2287
     },
     "gases_kt_co2e": {
      "CO2": 720.0839,
      "CH4": 66.4467,
      "N2O": 53.7105
     },
     "fuels_kt_co2e": {
      "Electricity": 115.6475,
      "Gas": 155.1983,
      "Transport fuel": 378.9073,
      "Livestock, waste & land": 84.5053,
      "Other fuels": 104.0838,
      "Large industrial sites": 1.8988
     },
     "gwp20": {
      "total_kt_co2e": 972.9316,
      "per_capita_t_co2e": 7.418,
      "sectors_kt_co2e": {
       "Agriculture": 164.796,
       "Commercial": 75.7112,
       "Domestic": 208.3118,
       "Industry": 61.529,
       "LULUCF": -11.5645,
       "Public Sector": 23.5542,
       "Transport": 381.8867,
       "Waste": 68.7072
      },
      "gases_kt_co2e": {
       "CO2": 720.0839,
       "CH4": 199.34,
       "N2O": 53.5078
      },
      "fuels_kt_co2e": {
       "Electricity": 122.2726,
       "Gas": 162.0644,
       "Transport fuel": 381.8867,
       "Livestock, waste & land": 195.4156,
       "Other fuels": 109.3924,
       "Large industrial sites": 1.8999
      }
     }
    },
    "2022": {
     "total_kt_co2e": 787.9797,
     "population_thousands": 132.948,
     "per_capita_t_co2e": 5.927,
     "sectors_kt_co2e": {
      "Agriculture": 93.6609,
      "Commercial": 63.6862,
      "Domestic": 167.9502,
      "Industry": 52.8896,
      "LULUCF": -16.9995,
      "Public Sector": 19.6581,
      "Transport": 384.9057,
      "Waste": 22.2285
     },
     "gases_kt_co2e": {
      "CO2": 678.4954,
      "CH4": 58.5088,
      "N2O": 50.9755
     },
     "fuels_kt_co2e": {
      "Electricity": 109.8024,
      "Gas": 129.2893,
      "Transport fuel": 384.9057,
      "Livestock, waste & land": 77.3303,
      "Other fuels": 85.6198,
      "Large industrial sites": 1.0323
     },
     "gwp20": {
      "total_kt_co2e": 904.805,
      "per_capita_t_co2e": 6.8057,
      "sectors_kt_co2e": {
       "Agriculture": 152.9766,
       "Commercial": 67.094,
       "Domestic": 178.024,
       "Industry": 55.1444,
       "LULUCF": -10.0585,
       "Public Sector": 20.64,
       "Transport": 387.5251,
       "Waste": 53.4594
      },
      "gases_kt_co2e": {
       "CO2": 678.4954,
       "CH4": 175.5265,
       "N2O": 50.7832
      },
      "fuels_kt_co2e": {
       "Electricity": 116.0498,
       "Gas": 135.2399,
       "Transport fuel": 387.5251,
       "Livestock, waste & land": 174.3956,
       "Other fuels": 90.5585,
       "Large industrial sites": 1.0362
      }
     }
    },
    "2023": {
     "total_kt_co2e": 757.3825,
     "population_thousands": 134.336,
     "per_capita_t_co2e": 5.638,
     "sectors_kt_co2e": {
      "Agriculture": 96.1072,
      "Commercial": 52.6257,
      "Domestic": 158.1469,
      "Industry": 46.8877,
      "LULUCF": -19.4797,
      "Public Sector": 15.6588,
      "Transport": 376.4762,
      "Waste": 30.9597
     },
     "gases_kt_co2e": {
      "CO2": 642.2619,
      "CH4": 65.7509,
      "N2O": 49.3697
     },
     "fuels_kt_co2e": {
      "Electricity": 93.7967,
      "Gas": 111.3103,
      "Transport fuel": 376.4762,
      "Livestock, waste & land": 81.7434,
      "Other fuels": 92.9242,
      "Large industrial sites": 1.1316
     },
     "gwp20": {
      "total_kt_co2e": 888.698,
      "per_capita_t_co2e": 6.6155,
      "sectors_kt_co2e": {
       "Agriculture": 154.6393,
       "Commercial": 55.5218,
       "Domestic": 167.4923,
       "Industry": 48.9933,
       "LULUCF": -12.6824,
       "Public Sector": 16.454,
       "Transport": 379.0132,
       "Waste": 79.2665
      },
      "gases_kt_co2e": {
       "CO2": 642.2619,
       "CH4": 197.2528,
       "N2O": 49.1834
      },
      "fuels_kt_co2e": {
       "Electricity": 99.3783,
       "Gas": 116.3537,
       "Transport fuel": 379.0132,
       "Livestock, waste & land": 194.9605,
       "Other fuels": 97.857,
       "Large industrial sites": 1.1353
      }
     }
    },
    "2024": {
     "total_kt_co2e": 746.9293,
     "population_thousands": 135.201,
     "per_capita_t_co2e": 5.5246,
     "sectors_kt_co2e": {
      "Agriculture": 96.0613,
      "Commercial": 47.4732,
      "Domestic": 161.7235,
      "Industry": 39.8141,
      "LULUCF": -18.9469,
      "Public Sector": 15.8986,
      "Transport": 380.4113,
      "Waste": 24.4942
     },
     "gases_kt_co2e": {
      "CO2": 639.8834,
      "CH4": 58.2752,
      "N2O": 48.7707
     },
     "fuels_kt_co2e": {
      "Electricity": 78.62,
      "Gas": 118.962,
      "Transport fuel": 380.4113,
      "Livestock, waste & land": 73.5017,
      "Other fuels": 94.3804,
      "Large industrial sites": 1.0538
     },
     "gwp20": {
      "total_kt_co2e": 863.2956,
      "per_capita_t_co2e": 6.3853,
      "sectors_kt_co2e": {
       "Agriculture": 152.4744,
       "Commercial": 50.2225,
       "Domestic": 171.1674,
       "Industry": 42.2173,
       "LULUCF": -12.1541,
       "Public Sector": 16.7055,
       "Transport": 382.8854,
       "Waste": 59.7772
      },
      "gases_kt_co2e": {
       "CO2": 639.8834,
       "CH4": 174.8255,
       "N2O": 48.5867
      },
      "fuels_kt_co2e": {
       "Electricity": 83.8334,
       "Gas": 124.2614,
       "Transport fuel": 382.8854,
       "Livestock, waste & land": 171.609,
       "Other fuels": 99.649,
       "Large industrial sites": 1.0574
      }
     }
    }
   }
  },
  "basingstoke-and-deane": {
   "name": "Basingstoke and Deane",
   "las": [
    "Basingstoke and Deane"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 1620.8222,
     "population_thousands": 157.499,
     "per_capita_t_co2e": 10.291,
     "sectors_kt_co2e": {
      "Agriculture": 110.8446,
      "Commercial": 255.5713,
      "Domestic": 408.6697,
      "Industry": 194.0456,
      "LULUCF": -39.9658,
      "Public Sector": 44.6319,
      "Transport": 557.457,
      "Waste": 89.5679
     },
     "gases_kt_co2e": {
      "CO2": 1416.9618,
      "CH4": 139.2547,
      "N2O": 64.6057
     },
     "fuels_kt_co2e": {
      "Electricity": 481.621,
      "Gas": 323.5355,
      "Transport fuel": 557.457,
      "Livestock, waste & land": 127.7139,
      "Other fuels": 129.8864,
      "Large industrial sites": 0.6084
     },
     "gwp20": {
      "total_kt_co2e": 1899.0877,
      "per_capita_t_co2e": 12.0578,
      "sectors_kt_co2e": {
       "Agriculture": 181.3746,
       "Commercial": 270.5754,
       "Domestic": 434.6572,
       "Industry": 204.3543,
       "LULUCF": -38.3893,
       "Public Sector": 47.2117,
       "Transport": 564.9574,
       "Waste": 234.3464
      },
      "gases_kt_co2e": {
       "CO2": 1416.9618,
       "CH4": 417.764,
       "N2O": 64.3619
      },
      "fuels_kt_co2e": {
       "Electricity": 511.0474,
       "Gas": 343.5016,
       "Transport fuel": 564.9574,
       "Livestock, waste & land": 343.6414,
       "Other fuels": 135.1532,
       "Large industrial sites": 0.7867
      }
     }
    },
    "2006": {
     "total_kt_co2e": 1612.5884,
     "population_thousands": 158.765,
     "per_capita_t_co2e": 10.1571,
     "sectors_kt_co2e": {
      "Agriculture": 106.6938,
      "Commercial": 260.9285,
      "Domestic": 419.04,
      "Industry": 174.221,
      "LULUCF": -40.7056,
      "Public Sector": 40.6729,
      "Transport": 562.5473,
      "Waste": 89.1905
     },
     "gases_kt_co2e": {
      "CO2": 1416.0211,
      "CH4": 135.7536,
      "N2O": 60.8136
     },
     "fuels_kt_co2e": {
      "Electricity": 511.865,
      "Gas": 290.8504,
      "Transport fuel": 562.5473,
      "Livestock, waste & land": 121.9714,
      "Other fuels": 124.7465,
      "Large industrial sites": 0.6077
     },
     "gwp20": {
      "total_kt_co2e": 1883.866,
      "per_capita_t_co2e": 11.8658,
      "sectors_kt_co2e": {
       "Agriculture": 175.4177,
       "Commercial": 274.7692,
       "Domestic": 444.2373,
       "Industry": 182.9994,
       "LULUCF": -39.1622,
       "Public Sector": 42.8702,
       "Transport": 569.6157,
       "Waste": 233.1187
      },
      "gases_kt_co2e": {
       "CO2": 1416.0211,
       "CH4": 407.2608,
       "N2O": 60.5841
      },
      "fuels_kt_co2e": {
       "Electricity": 539.5714,
       "Gas": 308.8009,
       "Transport fuel": 569.6157,
       "Livestock, waste & land": 335.2617,
       "Other fuels": 129.8298,
       "Large industrial sites": 0.7865
      }
     }
    },
    "2007": {
     "total_kt_co2e": 1567.1627,
     "population_thousands": 160.183,
     "per_capita_t_co2e": 9.7836,
     "sectors_kt_co2e": {
      "Agriculture": 107.8383,
      "Commercial": 254.8802,
      "Domestic": 406.2342,
      "Industry": 170.4458,
      "LULUCF": -42.0587,
      "Public Sector": 39.3911,
      "Transport": 559.5915,
      "Waste": 70.8403
     },
     "gases_kt_co2e": {
      "CO2": 1390.5828,
      "CH4": 120.0037,
      "N2O": 56.5762
     },
     "fuels_kt_co2e": {
      "Electricity": 502.9922,
      "Gas": 280.5756,
      "Transport fuel": 559.5915,
      "Livestock, waste & land": 102.0747,
      "Other fuels": 121.2607,
      "Large industrial sites": 0.668
     },
     "gwp20": {
      "total_kt_co2e": 1806.9564,
      "per_capita_t_co2e": 11.2806,
      "sectors_kt_co2e": {
       "Agriculture": 174.7481,
       "Commercial": 267.8636,
       "Domestic": 430.1331,
       "Industry": 178.7863,
       "LULUCF": -40.4991,
       "Public Sector": 41.4581,
       "Transport": 566.4718,
       "Waste": 187.9945
      },
      "gases_kt_co2e": {
       "CO2": 1390.5828,
       "CH4": 360.0111,
       "N2O": 56.3627
      },
      "fuels_kt_co2e": {
       "Electricity": 529.0037,
       "Gas": 297.5506,
       "Transport fuel": 566.4718,
       "Livestock, waste & land": 286.8134,
       "Other fuels": 126.249,
       "Large industrial sites": 0.868
      }
     }
    },
    "2008": {
     "total_kt_co2e": 1563.8079,
     "population_thousands": 162.036,
     "per_capita_t_co2e": 9.651,
     "sectors_kt_co2e": {
      "Agriculture": 113.7954,
      "Commercial": 266.2574,
      "Domestic": 410.2641,
      "Industry": 167.5508,
      "LULUCF": -44.6853,
      "Public Sector": 39.3148,
      "Transport": 547.9916,
      "Waste": 63.3191
     },
     "gases_kt_co2e": {
      "CO2": 1394.2954,
      "CH4": 116.2231,
      "N2O": 53.2894
     },
     "fuels_kt_co2e": {
      "Electricity": 518.4927,
      "Gas": 282.1569,
      "Transport fuel": 547.9916,
      "Livestock, waste & land": 93.1401,
      "Other fuels": 120.5882,
      "Large industrial sites": 1.4384
     },
     "gwp20": {
      "total_kt_co2e": 1796.0529,
      "per_capita_t_co2e": 11.0843,
      "sectors_kt_co2e": {
       "Agriculture": 178.4256,
       "Commercial": 279.8392,
       "Domestic": 433.6183,
       "Industry": 176.0699,
       "LULUCF": -43.1719,
       "Public Sector": 41.3509,
       "Transport": 554.0699,
       "Waste": 175.851
      },
      "gases_kt_co2e": {
       "CO2": 1394.2954,
       "CH4": 348.6692,
       "N2O": 53.0883
      },
      "fuels_kt_co2e": {
       "Electricity": 545.5799,
       "Gas": 298.077,
       "Transport fuel": 554.0699,
       "Livestock, waste & land": 270.8794,
       "Other fuels": 125.5198,
       "Large industrial sites": 1.9269
      }
     }
    },
    "2009": {
     "total_kt_co2e": 1452.2821,
     "population_thousands": 164.135,
     "per_capita_t_co2e": 8.8481,
     "sectors_kt_co2e": {
      "Agriculture": 106.9452,
      "Commercial": 238.509,
      "Domestic": 376.9404,
      "Industry": 151.477,
      "LULUCF": -44.0319,
      "Public Sector": 35.4442,
      "Transport": 524.4345,
      "Waste": 62.5637
     },
     "gases_kt_co2e": {
      "CO2": 1289.2078,
      "CH4": 112.126,
      "N2O": 50.9482
     },
     "fuels_kt_co2e": {
      "Electricity": 464.7844,
      "Gas": 259.2661,
      "Transport fuel": 524.4345,
      "Livestock, waste & land": 87.8394,
      "Other fuels": 114.5483,
      "Large industrial sites": 1.4094
     },
     "gwp20": {
      "total_kt_co2e": 1676.3418,
      "per_capita_t_co2e": 10.2132,
      "sectors_kt_co2e": {
       "Agriculture": 166.0195,
       "Commercial": 251.9095,
       "Domestic": 399.8238,
       "Industry": 159.8487,
       "LULUCF": -42.5703,
       "Public Sector": 37.4551,
       "Transport": 530.6376,
       "Waste": 173.2179
      },
      "gases_kt_co2e": {
       "CO2": 1289.2078,
       "CH4": 336.378,
       "N2O": 50.756
      },
      "fuels_kt_co2e": {
       "Electricity": 491.8321,
       "Gas": 274.2531,
       "Transport fuel": 530.6376,
       "Livestock, waste & land": 258.0716,
       "Other fuels": 119.6712,
       "Large industrial sites": 1.8762
      }
     }
    },
    "2010": {
     "total_kt_co2e": 1498.1501,
     "population_thousands": 166.364,
     "per_capita_t_co2e": 9.0053,
     "sectors_kt_co2e": {
      "Agriculture": 105.7459,
      "Commercial": 241.8292,
      "Domestic": 406.0062,
      "Industry": 161.8301,
      "LULUCF": -44.3189,
      "Public Sector": 37.0189,
      "Transport": 524.679,
      "Waste": 65.3597
     },
     "gases_kt_co2e": {
      "CO2": 1333.8914,
      "CH4": 113.0187,
      "N2O": 51.2399
     },
     "fuels_kt_co2e": {
      "Electricity": 472.1739,
      "Gas": 285.7142,
      "Transport fuel": 524.679,
      "Livestock, waste & land": 88.8262,
      "Other fuels": 125.0101,
      "Large industrial sites": 1.7466
     },
     "gwp20": {
      "total_kt_co2e": 1723.9941,
      "per_capita_t_co2e": 10.3628,
      "sectors_kt_co2e": {
       "Agriculture": 162.3674,
       "Commercial": 254.4986,
       "Domestic": 429.6703,
       "Industry": 170.0525,
       "LULUCF": -42.8137,
       "Public Sector": 39.0304,
       "Transport": 530.2333,
       "Waste": 180.9553
      },
      "gases_kt_co2e": {
       "CO2": 1333.8914,
       "CH4": 339.0562,
       "N2O": 51.0465
      },
      "fuels_kt_co2e": {
       "Electricity": 497.501,
       "Gas": 302.1007,
       "Transport fuel": 530.2333,
       "Livestock, waste & land": 261.6164,
       "Other fuels": 130.5145,
       "Large industrial sites": 2.0282
      }
     }
    },
    "2011": {
     "total_kt_co2e": 1413.7069,
     "population_thousands": 168.55,
     "per_capita_t_co2e": 8.3875,
     "sectors_kt_co2e": {
      "Agriculture": 101.9545,
      "Commercial": 233.6176,
      "Domestic": 362.0556,
      "Industry": 146.8455,
      "LULUCF": -45.3931,
      "Public Sector": 33.3424,
      "Transport": 511.5087,
      "Waste": 69.7757
     },
     "gases_kt_co2e": {
      "CO2": 1245.7803,
      "CH4": 111.0374,
      "N2O": 56.8892
     },
     "fuels_kt_co2e": {
      "Electricity": 469.6093,
      "Gas": 227.7564,
      "Transport fuel": 511.5087,
      "Livestock, waste & land": 92.1931,
      "Other fuels": 111.7923,
      "Large industrial sites": 0.847
     },
     "gwp20": {
      "total_kt_co2e": 1635.5669,
      "per_capita_t_co2e": 9.7037,
      "sectors_kt_co2e": {
       "Agriculture": 158.0951,
       "Commercial": 246.2354,
       "Domestic": 384.4884,
       "Industry": 154.5683,
       "LULUCF": -43.8789,
       "Public Sector": 35.2187,
       "Transport": 517.5699,
       "Waste": 183.27
      },
      "gases_kt_co2e": {
       "CO2": 1245.7803,
       "CH4": 333.1121,
       "N2O": 56.6745
      },
      "fuels_kt_co2e": {
       "Electricity": 495.1545,
       "Gas": 242.1772,
       "Transport fuel": 517.5699,
       "Livestock, waste & land": 262.4302,
       "Other fuels": 117.1115,
       "Large industrial sites": 1.1235
      }
     }
    },
    "2012": {
     "total_kt_co2e": 1446.7608,
     "population_thousands": 171.272,
     "per_capita_t_co2e": 8.4472,
     "sectors_kt_co2e": {
      "Agriculture": 106.0795,
      "Commercial": 234.9377,
      "Domestic": 386.8978,
      "Industry": 150.6667,
      "LULUCF": -43.5458,
      "Public Sector": 34.9796,
      "Transport": 503.3752,
      "Waste": 73.3701
     },
     "gases_kt_co2e": {
      "CO2": 1275.6631,
      "CH4": 109.0168,
      "N2O": 62.0807
     },
     "fuels_kt_co2e": {
      "Electricity": 473.8303,
      "Gas": 259.1863,
      "Transport fuel": 503.3752,
      "Livestock, waste & land": 96.9645,
      "Other fuels": 112.251,
      "Large industrial sites": 1.1535
     },
     "gwp20": {
      "total_kt_co2e": 1664.5601,
      "per_capita_t_co2e": 9.7188,
      "sectors_kt_co2e": {
       "Agriculture": 162.3127,
       "Commercial": 246.1558,
       "Domestic": 410.4211,
       "Industry": 158.5291,
       "LULUCF": -42.0562,
       "Public Sector": 36.88,
       "Transport": 508.5292,
       "Waste": 183.7884
      },
      "gases_kt_co2e": {
       "CO2": 1275.6631,
       "CH4": 327.0504,
       "N2O": 61.8465
      },
      "fuels_kt_co2e": {
       "Electricity": 495.7004,
       "Gas": 277.2715,
       "Transport fuel": 508.5292,
       "Livestock, waste & land": 264.2505,
       "Other fuels": 117.3389,
       "Large industrial sites": 1.4697
      }
     }
    },
    "2013": {
     "total_kt_co2e": 1393.244,
     "population_thousands": 173.3,
     "per_capita_t_co2e": 8.0395,
     "sectors_kt_co2e": {
      "Agriculture": 105.1068,
      "Commercial": 213.8881,
      "Domestic": 378.4993,
      "Industry": 145.2489,
      "LULUCF": -46.0663,
      "Public Sector": 33.301,
      "Transport": 496.9662,
      "Waste": 66.3
     },
     "gases_kt_co2e": {
      "CO2": 1231.3577,
      "CH4": 108.6367,
      "N2O": 53.2496
     },
     "fuels_kt_co2e": {
      "Electricity": 425.5917,
      "Gas": 268.526,
      "Transport fuel": 496.9662,
      "Livestock, waste & land": 87.7355,
      "Other fuels": 113.6733,
      "Large industrial sites": 0.7513
     },
     "gwp20": {
      "total_kt_co2e": 1610.3168,
      "per_capita_t_co2e": 9.2921,
      "sectors_kt_co2e": {
       "Agriculture": 161.5493,
       "Commercial": 222.583,
       "Domestic": 399.4717,
       "Industry": 151.9284,
       "LULUCF": -44.6596,
       "Public Sector": 34.9398,
       "Transport": 501.9529,
       "Waste": 182.5513
      },
      "gases_kt_co2e": {
       "CO2": 1231.3577,
       "CH4": 325.9102,
       "N2O": 53.0486
      },
      "fuels_kt_co2e": {
       "Electricity": 441.8411,
       "Gas": 285.5935,
       "Transport fuel": 501.9529,
       "Livestock, waste & land": 261.0908,
       "Other fuels": 118.8863,
       "Large industrial sites": 0.952
      }
     }
    },
    "2014": {
     "total_kt_co2e": 1291.0433,
     "population_thousands": 175.144,
     "per_capita_t_co2e": 7.3713,
     "sectors_kt_co2e": {
      "Agriculture": 98.6902,
      "Commercial": 187.3978,
      "Domestic": 324.3411,
      "Industry": 128.5396,
      "LULUCF": -45.7,
      "Public Sector": 29.3804,
      "Transport": 509.3192,
      "Waste": 59.075
     },
     "gases_kt_co2e": {
      "CO2": 1136.2216,
      "CH4": 100.4857,
      "N2O": 54.336
     },
     "fuels_kt_co2e": {
      "Electricity": 362.7084,
      "Gas": 229.1922,
      "Transport fuel": 509.3192,
      "Livestock, waste & land": 81.9196,
      "Other fuels": 106.61,
      "Large industrial sites": 1.2939
     },
     "gwp20": {
      "total_kt_co2e": 1491.8095,
      "per_capita_t_co2e": 8.5176,
      "sectors_kt_co2e": {
       "Agriculture": 155.4205,
       "Commercial": 196.2129,
       "Domestic": 344.0278,
       "Industry": 135.025,
       "LULUCF": -44.2294,
       "Public Sector": 30.9889,
       "Transport": 514.1979,
       "Waste": 160.1659
      },
      "gases_kt_co2e": {
       "CO2": 1136.2216,
       "CH4": 301.457,
       "N2O": 54.131
      },
      "fuels_kt_co2e": {
       "Electricity": 379.3855,
       "Gas": 244.5946,
       "Transport fuel": 514.1979,
       "Livestock, waste & land": 240.5343,
       "Other fuels": 111.5879,
       "Large industrial sites": 1.5093
      }
     }
    },
    "2015": {
     "total_kt_co2e": 1250.3214,
     "population_thousands": 176.838,
     "per_capita_t_co2e": 7.0704,
     "sectors_kt_co2e": {
      "Agriculture": 103.2839,
      "Commercial": 160.4266,
      "Domestic": 311.5988,
      "Industry": 118.6219,
      "LULUCF": -47.6495,
      "Public Sector": 26.0241,
      "Transport": 516.4856,
      "Waste": 61.53
     },
     "gases_kt_co2e": {
      "CO2": 1095.655,
      "CH4": 100.6599,
      "N2O": 54.0066
     },
     "fuels_kt_co2e": {
      "Electricity": 309.0883,
      "Gas": 236.2074,
      "Transport fuel": 516.4856,
      "Livestock, waste & land": 80.3496,
      "Other fuels": 107.729,
      "Large industrial sites": 0.4616
     },
     "gwp20": {
      "total_kt_co2e": 1451.4373,
      "per_capita_t_co2e": 8.2077,
      "sectors_kt_co2e": {
       "Agriculture": 157.7349,
       "Commercial": 168.4729,
       "Domestic": 330.9313,
       "Industry": 124.5886,
       "LULUCF": -46.2242,
       "Public Sector": 27.4761,
       "Transport": 521.2708,
       "Waste": 167.1869
      },
      "gases_kt_co2e": {
       "CO2": 1095.655,
       "CH4": 301.9796,
       "N2O": 53.8028
      },
      "fuels_kt_co2e": {
       "Electricity": 324.2424,
       "Gas": 251.4406,
       "Transport fuel": 521.2708,
       "Livestock, waste & land": 241.1614,
       "Other fuels": 112.7992,
       "Large industrial sites": 0.523
      }
     }
    },
    "2016": {
     "total_kt_co2e": 1233.963,
     "population_thousands": 178.352,
     "per_capita_t_co2e": 6.9187,
     "sectors_kt_co2e": {
      "Agriculture": 103.6375,
      "Commercial": 130.3566,
      "Domestic": 295.5057,
      "Industry": 113.0305,
      "LULUCF": -44.6451,
      "Public Sector": 21.5514,
      "Transport": 533.5619,
      "Waste": 80.9645
     },
     "gases_kt_co2e": {
      "CO2": 1060.342,
      "CH4": 117.9096,
      "N2O": 55.7114
     },
     "fuels_kt_co2e": {
      "Electricity": 250.2862,
      "Gas": 238.8793,
      "Transport fuel": 533.5619,
      "Livestock, waste & land": 104.6295,
      "Other fuels": 105.2878,
      "Large industrial sites": 1.3184
     },
     "gwp20": {
      "total_kt_co2e": 1469.5719,
      "per_capita_t_co2e": 8.2397,
      "sectors_kt_co2e": {
       "Agriculture": 158.0722,
       "Commercial": 136.9394,
       "Domestic": 313.0533,
       "Industry": 118.3491,
       "LULUCF": -43.11,
       "Public Sector": 22.6932,
       "Transport": 538.3986,
       "Waste": 225.1761
      },
      "gases_kt_co2e": {
       "CO2": 1060.342,
       "CH4": 353.7288,
       "N2O": 55.5011
      },
      "fuels_kt_co2e": {
       "Electricity": 262.774,
       "Gas": 252.4491,
       "Transport fuel": 538.3986,
       "Livestock, waste & land": 304.1418,
       "Other fuels": 110.3927,
       "Large industrial sites": 1.4158
      }
     }
    },
    "2017": {
     "total_kt_co2e": 1180.6494,
     "population_thousands": 179.083,
     "per_capita_t_co2e": 6.5927,
     "sectors_kt_co2e": {
      "Agriculture": 105.0132,
      "Commercial": 100.5582,
      "Domestic": 277.4401,
      "Industry": 99.7032,
      "LULUCF": -46.4357,
      "Public Sector": 20.8397,
      "Transport": 533.1598,
      "Waste": 90.3709
     },
     "gases_kt_co2e": {
      "CO2": 998.143,
      "CH4": 124.2823,
      "N2O": 58.2241
     },
     "fuels_kt_co2e": {
      "Electricity": 217.2005,
      "Gas": 210.5568,
      "Transport fuel": 533.1598,
      "Livestock, waste & land": 113.2284,
      "Other fuels": 105.3089,
      "Large industrial sites": 1.1949
     },
     "gwp20": {
      "total_kt_co2e": 1428.9941,
      "per_capita_t_co2e": 7.9795,
      "sectors_kt_co2e": {
       "Agriculture": 157.3337,
       "Commercial": 105.923,
       "Domestic": 293.8734,
       "Industry": 104.1434,
       "LULUCF": -45.0177,
       "Public Sector": 21.9785,
       "Transport": 538.3862,
       "Waste": 252.3736
      },
      "gases_kt_co2e": {
       "CO2": 998.143,
       "CH4": 372.8468,
       "N2O": 58.0044
      },
      "fuels_kt_co2e": {
       "Electricity": 228.515,
       "Gas": 221.7415,
       "Transport fuel": 538.3862,
       "Livestock, waste & land": 328.2319,
       "Other fuels": 110.7877,
       "Large industrial sites": 1.3319
      }
     }
    },
    "2018": {
     "total_kt_co2e": 1178.8784,
     "population_thousands": 179.828,
     "per_capita_t_co2e": 6.5556,
     "sectors_kt_co2e": {
      "Agriculture": 97.0483,
      "Commercial": 116.3956,
      "Domestic": 274.6094,
      "Industry": 104.744,
      "LULUCF": -46.186,
      "Public Sector": 20.4856,
      "Transport": 525.9293,
      "Waste": 85.8522
     },
     "gases_kt_co2e": {
      "CO2": 998.5957,
      "CH4": 122.4537,
      "N2O": 57.829
     },
     "fuels_kt_co2e": {
      "Electricity": 196.0843,
      "Gas": 238.9834,
      "Transport fuel": 525.9293,
      "Livestock, waste & land": 110.2293,
      "Other fuels": 106.8543,
      "Large industrial sites": 0.7977
     },
     "gwp20": {
      "total_kt_co2e": 1423.5676,
      "per_capita_t_co2e": 7.9163,
      "sectors_kt_co2e": {
       "Agriculture": 154.0726,
       "Commercial": 122.5525,
       "Domestic": 291.1006,
       "Industry": 109.4196,
       "LULUCF": -44.701,
       "Public Sector": 21.535,
       "Transport": 531.5844,
       "Waste": 238.0039
      },
      "gases_kt_co2e": {
       "CO2": 998.5957,
       "CH4": 367.3611,
       "N2O": 57.6108
      },
      "fuels_kt_co2e": {
       "Electricity": 206.6259,
       "Gas": 251.4737,
       "Transport fuel": 531.5844,
       "Livestock, waste & land": 320.253,
       "Other fuels": 112.7313,
       "Large industrial sites": 0.8993
      }
     }
    },
    "2019": {
     "total_kt_co2e": 1111.5885,
     "population_thousands": 181.396,
     "per_capita_t_co2e": 6.128,
     "sectors_kt_co2e": {
      "Agriculture": 102.1336,
      "Commercial": 99.9334,
      "Domestic": 264.1782,
      "Industry": 106.6169,
      "LULUCF": -46.8463,
      "Public Sector": 19.4254,
      "Transport": 506.3156,
      "Waste": 59.8317
     },
     "gases_kt_co2e": {
      "CO2": 954.556,
      "CH4": 95.3032,
      "N2O": 61.7293
     },
     "fuels_kt_co2e": {
      "Electricity": 176.934,
      "Gas": 229.5568,
      "Transport fuel": 506.3156,
      "Livestock, waste & land": 87.0279,
      "Other fuels": 111.4861,
      "Large industrial sites": 0.268
     },
     "gwp20": {
      "total_kt_co2e": 1301.9618,
      "per_capita_t_co2e": 7.1775,
      "sectors_kt_co2e": {
       "Agriculture": 158.4796,
       "Commercial": 105.778,
       "Domestic": 280.7258,
       "Industry": 111.3516,
       "LULUCF": -45.4137,
       "Public Sector": 20.4991,
       "Transport": 511.4276,
       "Waste": 159.1138
      },
      "gases_kt_co2e": {
       "CO2": 954.556,
       "CH4": 285.9095,
       "N2O": 61.4964
      },
      "fuels_kt_co2e": {
       "Electricity": 187.6261,
       "Gas": 241.5667,
       "Transport fuel": 511.4276,
       "Livestock, waste & land": 243.4246,
       "Other fuels": 117.5796,
       "Large industrial sites": 0.3373
      }
     }
    },
    "2020": {
     "total_kt_co2e": 971.2356,
     "population_thousands": 183.125,
     "per_capita_t_co2e": 5.3037,
     "sectors_kt_co2e": {
      "Agriculture": 93.7283,
      "Commercial": 85.74,
      "Domestic": 262.2115,
      "Industry": 95.0053,
      "LULUCF": -47.4798,
      "Public Sector": 18.5674,
      "Transport": 410.0803,
      "Waste": 53.3826
     },
     "gases_kt_co2e": {
      "CO2": 831.3506,
      "CH4": 85.2298,
      "N2O": 54.6552
     },
     "fuels_kt_co2e": {
      "Electricity": 154.4963,
      "Gas": 223.7605,
      "Transport fuel": 410.0803,
      "Livestock, waste & land": 71.0377,
      "Other fuels": 109.9949,
      "Large industrial sites": 1.866
     },
     "gwp20": {
      "total_kt_co2e": 1141.4892,
      "per_capita_t_co2e": 6.2334,
      "sectors_kt_co2e": {
       "Agriculture": 146.036,
       "Commercial": 90.6663,
       "Domestic": 278.4671,
       "Industry": 99.2118,
       "LULUCF": -46.1499,
       "Public Sector": 19.5643,
       "Transport": 414.1197,
       "Waste": 139.5739
      },
      "gases_kt_co2e": {
       "CO2": 831.3506,
       "CH4": 255.6895,
       "N2O": 54.4489
      },
      "fuels_kt_co2e": {
       "Electricity": 164.0491,
       "Gas": 234.8341,
       "Transport fuel": 414.1197,
       "Livestock, waste & land": 210.233,
       "Other fuels": 116.2842,
       "Large industrial sites": 1.969
      }
     }
    },
    "2021": {
     "total_kt_co2e": 1021.7153,
     "population_thousands": 185.713,
     "per_capita_t_co2e": 5.5016,
     "sectors_kt_co2e": {
      "Agriculture": 89.4154,
      "Commercial": 94.7931,
      "Domestic": 265.4869,
      "Industry": 99.4336,
      "LULUCF": -45.3933,
      "Public Sector": 20.3373,
      "Transport": 443.8079,
      "Waste": 53.8344
     },
     "gases_kt_co2e": {
      "CO2": 885.7212,
      "CH4": 82.6929,
      "N2O": 53.3014
     },
     "fuels_kt_co2e": {
      "Electricity": 164.996,
      "Gas": 232.292,
      "Transport fuel": 443.8079,
      "Livestock, waste & land": 69.9773,
      "Other fuels": 109.6946,
      "Large industrial sites": 0.9477
     },
     "gwp20": {
      "total_kt_co2e": 1186.8999,
      "per_capita_t_co2e": 6.391,
      "sectors_kt_co2e": {
       "Agriculture": 138.1353,
       "Commercial": 99.8724,
       "Domestic": 280.9454,
       "Industry": 103.5098,
       "LULUCF": -43.9517,
       "Public Sector": 21.3542,
       "Transport": 447.3328,
       "Waste": 139.7017
      },
      "gases_kt_co2e": {
       "CO2": 885.7212,
       "CH4": 248.0786,
       "N2O": 53.1002
      },
      "fuels_kt_co2e": {
       "Electricity": 174.4482,
       "Gas": 242.5688,
       "Transport fuel": 447.3328,
       "Livestock, waste & land": 205.4306,
       "Other fuels": 115.9909,
       "Large industrial sites": 1.1287
      }
     }
    },
    "2022": {
     "total_kt_co2e": 942.231,
     "population_thousands": 188.047,
     "per_capita_t_co2e": 5.0106,
     "sectors_kt_co2e": {
      "Agriculture": 80.1478,
      "Commercial": 83.3608,
      "Domestic": 228.3782,
      "Industry": 73.3305,
      "LULUCF": -43.9525,
      "Public Sector": 16.6115,
      "Transport": 446.9086,
      "Waste": 57.4461
     },
     "gases_kt_co2e": {
      "CO2": 809.2704,
      "CH4": 83.1403,
      "N2O": 49.8204
     },
     "fuels_kt_co2e": {
      "Electricity": 154.8843,
      "Gas": 180.1292,
      "Transport fuel": 446.9086,
      "Livestock, waste & land": 70.5936,
      "Other fuels": 88.7333,
      "Large industrial sites": 0.9822
     },
     "gwp20": {
      "total_kt_co2e": 1108.3237,
      "per_capita_t_co2e": 5.8939,
      "sectors_kt_co2e": {
       "Agriculture": 126.6074,
       "Commercial": 87.8823,
       "Domestic": 242.4053,
       "Industry": 76.4652,
       "LULUCF": -42.4473,
       "Public Sector": 17.482,
       "Transport": 449.9883,
       "Waste": 149.9405
      },
      "gases_kt_co2e": {
       "CO2": 809.2704,
       "CH4": 249.4209,
       "N2O": 49.6324
      },
      "fuels_kt_co2e": {
       "Electricity": 163.6966,
       "Gas": 188.4197,
       "Transport fuel": 449.9883,
       "Livestock, waste & land": 210.5809,
       "Other fuels": 94.5252,
       "Large industrial sites": 1.1131
      }
     }
    },
    "2023": {
     "total_kt_co2e": 890.7457,
     "population_thousands": 191.048,
     "per_capita_t_co2e": 4.6624,
     "sectors_kt_co2e": {
      "Agriculture": 87.3523,
      "Commercial": 77.81,
      "Domestic": 213.2954,
      "Industry": 45.8541,
      "LULUCF": -46.6548,
      "Public Sector": 16.5223,
      "Transport": 441.4858,
      "Waste": 55.0806
     },
     "gases_kt_co2e": {
      "CO2": 758.8987,
      "CH4": 81.1044,
      "N2O": 50.7426
     },
     "fuels_kt_co2e": {
      "Electricity": 127.5881,
      "Gas": 160.4579,
      "Transport fuel": 441.4858,
      "Livestock, waste & land": 68.3748,
      "Other fuels": 92.26,
      "Large industrial sites": 0.5791
     },
     "gwp20": {
      "total_kt_co2e": 1052.7629,
      "per_capita_t_co2e": 5.5105,
      "sectors_kt_co2e": {
       "Agriculture": 137.6603,
       "Commercial": 82.0661,
       "Domestic": 226.2739,
       "Industry": 47.9706,
       "LULUCF": -45.3087,
       "Public Sector": 17.3876,
       "Transport": 444.5051,
       "Waste": 142.208
      },
      "gases_kt_co2e": {
       "CO2": 758.8987,
       "CH4": 243.3132,
       "N2O": 50.5511
      },
      "fuels_kt_co2e": {
       "Electricity": 135.1806,
       "Gas": 167.728,
       "Transport fuel": 444.5051,
       "Livestock, waste & land": 206.6733,
       "Other fuels": 97.9396,
       "Large industrial sites": 0.7364
      }
     }
    },
    "2024": {
     "total_kt_co2e": 890.0869,
     "population_thousands": 193.11,
     "per_capita_t_co2e": 4.6092,
     "sectors_kt_co2e": {
      "Agriculture": 86.9059,
      "Commercial": 71.9454,
      "Domestic": 218.87,
      "Industry": 43.0801,
      "LULUCF": -46.1281,
      "Public Sector": 15.901,
      "Transport": 445.4098,
      "Waste": 54.1028
     },
     "gases_kt_co2e": {
      "CO2": 762.3773,
      "CH4": 77.9286,
      "N2O": 49.781
     },
     "fuels_kt_co2e": {
      "Electricity": 107.0127,
      "Gas": 172.8416,
      "Transport fuel": 445.4098,
      "Livestock, waste & land": 64.227,
      "Other fuels": 100.0203,
      "Large industrial sites": 0.5755
     },
     "gwp20": {
      "total_kt_co2e": 1045.7562,
      "per_capita_t_co2e": 5.4153,
      "sectors_kt_co2e": {
       "Agriculture": 133.2824,
       "Commercial": 76.1401,
       "Domestic": 232.0817,
       "Industry": 45.1125,
       "LULUCF": -44.7882,
       "Public Sector": 16.699,
       "Transport": 448.3542,
       "Waste": 138.8745
      },
      "gases_kt_co2e": {
       "CO2": 762.3773,
       "CH4": 233.7858,
       "N2O": 49.5931
      },
      "fuels_kt_co2e": {
       "Electricity": 114.1088,
       "Gas": 180.541,
       "Transport fuel": 448.3542,
       "Livestock, waste & land": 196.1694,
       "Other fuels": 105.8547,
       "Large industrial sites": 0.728
      }
     }
    }
   }
  },
  "hart": {
   "name": "Hart",
   "las": [
    "Hart"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 720.3335,
     "population_thousands": 87.519,
     "per_capita_t_co2e": 8.2306,
     "sectors_kt_co2e": {
      "Agriculture": 29.0998,
      "Commercial": 99.1571,
      "Domestic": 247.8538,
      "Industry": 34.8933,
      "LULUCF": -31.9593,
      "Public Sector": 30.8732,
      "Transport": 263.7367,
      "Waste": 46.6789
     },
     "gases_kt_co2e": {
      "CO2": 635.9172,
      "CH4": 62.0041,
      "N2O": 22.4123
     },
     "fuels_kt_co2e": {
      "Electricity": 203.4504,
      "Gas": 166.331,
      "Transport fuel": 263.7367,
      "Livestock, waste & land": 35.0079,
      "Other fuels": 51.8075,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 844.2571,
      "per_capita_t_co2e": 9.6466,
      "sectors_kt_co2e": {
       "Agriculture": 49.926,
       "Commercial": 105.0423,
       "Domestic": 264.3289,
       "Industry": 35.7966,
       "LULUCF": -31.5314,
       "Public Sector": 32.6916,
       "Transport": 267.2645,
       "Waste": 120.7386
      },
      "gases_kt_co2e": {
       "CO2": 635.9172,
       "CH4": 186.0122,
       "N2O": 22.3277
      },
      "fuels_kt_co2e": {
       "Electricity": 215.8809,
       "Gas": 176.5957,
       "Transport fuel": 267.2645,
       "Livestock, waste & land": 130.0854,
       "Other fuels": 54.4306,
       "Large industrial sites": 0.0
      }
     }
    },
    "2006": {
     "total_kt_co2e": 721.3024,
     "population_thousands": 88.874,
     "per_capita_t_co2e": 8.116,
     "sectors_kt_co2e": {
      "Agriculture": 28.8566,
      "Commercial": 102.7892,
      "Domestic": 250.3359,
      "Industry": 34.0429,
      "LULUCF": -32.8482,
      "Public Sector": 31.4948,
      "Transport": 260.7218,
      "Waste": 45.9094
     },
     "gases_kt_co2e": {
      "CO2": 638.6226,
      "CH4": 60.4215,
      "N2O": 22.2582
     },
     "fuels_kt_co2e": {
      "Electricity": 211.9814,
      "Gas": 165.7896,
      "Transport fuel": 260.7218,
      "Livestock, waste & land": 33.1657,
      "Other fuels": 49.6437,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 842.0612,
      "per_capita_t_co2e": 9.4748,
      "sectors_kt_co2e": {
       "Agriculture": 49.422,
       "Commercial": 108.3516,
       "Domestic": 266.1844,
       "Industry": 34.9153,
       "LULUCF": -32.4399,
       "Public Sector": 33.248,
       "Transport": 263.984,
       "Waste": 118.3958
      },
      "gases_kt_co2e": {
       "CO2": 638.6226,
       "CH4": 181.2645,
       "N2O": 22.1742
      },
      "fuels_kt_co2e": {
       "Electricity": 223.4556,
       "Gas": 176.0217,
       "Transport fuel": 263.984,
       "Livestock, waste & land": 126.4017,
       "Other fuels": 52.1983,
       "Large industrial sites": 0.0
      }
     }
    },
    "2007": {
     "total_kt_co2e": 705.9782,
     "population_thousands": 89.866,
     "per_capita_t_co2e": 7.8559,
     "sectors_kt_co2e": {
      "Agriculture": 29.097,
      "Commercial": 99.507,
      "Domestic": 241.3947,
      "Industry": 35.9399,
      "LULUCF": -33.4277,
      "Public Sector": 30.2212,
      "Transport": 264.587,
      "Waste": 38.6591
     },
     "gases_kt_co2e": {
      "CO2": 630.8263,
      "CH4": 53.4561,
      "N2O": 21.6959
     },
     "fuels_kt_co2e": {
      "Electricity": 206.9152,
      "Gas": 157.9522,
      "Transport fuel": 264.587,
      "Livestock, waste & land": 25.9101,
      "Other fuels": 50.6138,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 812.8085,
      "per_capita_t_co2e": 9.0447,
      "sectors_kt_co2e": {
       "Agriculture": 51.2334,
       "Commercial": 104.6764,
       "Domestic": 256.276,
       "Industry": 36.8036,
       "LULUCF": -33.0123,
       "Public Sector": 31.8508,
       "Transport": 267.8283,
       "Waste": 97.1523
      },
      "gases_kt_co2e": {
       "CO2": 630.8263,
       "CH4": 160.3682,
       "N2O": 21.614
      },
      "fuels_kt_co2e": {
       "Electricity": 217.6155,
       "Gas": 167.5085,
       "Transport fuel": 267.8283,
       "Livestock, waste & land": 106.7429,
       "Other fuels": 53.1132,
       "Large industrial sites": 0.0
      }
     }
    },
    "2008": {
     "total_kt_co2e": 699.021,
     "population_thousands": 90.566,
     "per_capita_t_co2e": 7.7184,
     "sectors_kt_co2e": {
      "Agriculture": 30.6001,
      "Commercial": 103.4647,
      "Domestic": 244.9433,
      "Industry": 29.4679,
      "LULUCF": -34.4842,
      "Public Sector": 31.099,
      "Transport": 255.8556,
      "Waste": 38.0746
     },
     "gases_kt_co2e": {
      "CO2": 624.7018,
      "CH4": 52.7487,
      "N2O": 21.5705
     },
     "fuels_kt_co2e": {
      "Electricity": 209.8507,
      "Gas": 163.8774,
      "Transport fuel": 255.8556,
      "Livestock, waste & land": 24.701,
      "Other fuels": 44.7363,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 804.437,
      "per_capita_t_co2e": 8.8823,
      "sectors_kt_co2e": {
       "Agriculture": 52.2505,
       "Commercial": 108.8226,
       "Domestic": 259.5028,
       "Industry": 30.2478,
       "LULUCF": -34.0917,
       "Public Sector": 32.7432,
       "Transport": 258.6903,
       "Waste": 96.2715
      },
      "gases_kt_co2e": {
       "CO2": 624.7018,
       "CH4": 158.2461,
       "N2O": 21.4891
      },
      "fuels_kt_co2e": {
       "Electricity": 220.8138,
       "Gas": 173.1237,
       "Transport fuel": 258.6903,
       "Livestock, waste & land": 104.7223,
       "Other fuels": 47.0869,
       "Large industrial sites": 0.0
      }
     }
    },
    "2009": {
     "total_kt_co2e": 638.3134,
     "population_thousands": 90.986,
     "per_capita_t_co2e": 7.0155,
     "sectors_kt_co2e": {
      "Agriculture": 29.5702,
      "Commercial": 93.7178,
      "Domestic": 222.0476,
      "Industry": 25.8709,
      "LULUCF": -34.608,
      "Public Sector": 27.9604,
      "Transport": 245.93,
      "Waste": 27.8245
     },
     "gases_kt_co2e": {
      "CO2": 575.3156,
      "CH4": 41.7821,
      "N2O": 21.2159
     },
     "fuels_kt_co2e": {
      "Electricity": 189.2247,
      "Gas": 148.412,
      "Transport fuel": 245.93,
      "Livestock, waste & land": 13.7073,
      "Other fuels": 41.0396,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 721.7976,
      "per_capita_t_co2e": 7.9331,
      "sectors_kt_co2e": {
       "Agriculture": 50.7776,
       "Commercial": 99.0299,
       "Domestic": 236.1198,
       "Industry": 26.6472,
       "LULUCF": -34.2442,
       "Public Sector": 29.5606,
       "Transport": 248.8379,
       "Waste": 65.0688
      },
      "gases_kt_co2e": {
       "CO2": 575.3156,
       "CH4": 125.3463,
       "N2O": 21.1358
      },
      "fuels_kt_co2e": {
       "Electricity": 200.2364,
       "Gas": 156.991,
       "Transport fuel": 248.8379,
       "Livestock, waste & land": 72.3005,
       "Other fuels": 43.4317,
       "Large industrial sites": 0.0
      }
     }
    },
    "2010": {
     "total_kt_co2e": 651.377,
     "population_thousands": 91.276,
     "per_capita_t_co2e": 7.1363,
     "sectors_kt_co2e": {
      "Agriculture": 29.2433,
      "Commercial": 95.3325,
      "Domestic": 236.9469,
      "Industry": 28.7913,
      "LULUCF": -34.8401,
      "Public Sector": 28.9136,
      "Transport": 239.6419,
      "Waste": 27.3476
     },
     "gases_kt_co2e": {
      "CO2": 589.2581,
      "CH4": 40.9186,
      "N2O": 21.2002
     },
     "fuels_kt_co2e": {
      "Electricity": 193.1827,
      "Gas": 161.0188,
      "Transport fuel": 239.6419,
      "Livestock, waste & land": 12.6231,
      "Other fuels": 44.9105,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 733.1343,
      "per_capita_t_co2e": 8.0321,
      "sectors_kt_co2e": {
       "Agriculture": 50.2602,
       "Commercial": 100.3973,
       "Domestic": 251.4735,
       "Industry": 29.5584,
       "LULUCF": -34.4061,
       "Public Sector": 30.4968,
       "Transport": 242.1795,
       "Waste": 63.1747
      },
      "gases_kt_co2e": {
       "CO2": 589.2581,
       "CH4": 122.7559,
       "N2O": 21.1202
      },
      "fuels_kt_co2e": {
       "Electricity": 203.5448,
       "Gas": 170.2537,
       "Transport fuel": 242.1795,
       "Livestock, waste & land": 69.6806,
       "Other fuels": 47.4756,
       "Large industrial sites": 0.0
      }
     }
    },
    "2011": {
     "total_kt_co2e": 601.9622,
     "population_thousands": 91.662,
     "per_capita_t_co2e": 6.5672,
     "sectors_kt_co2e": {
      "Agriculture": 29.6242,
      "Commercial": 84.8867,
      "Domestic": 209.8474,
      "Industry": 26.2134,
      "LULUCF": -35.0947,
      "Public Sector": 25.4896,
      "Transport": 236.6398,
      "Waste": 24.3558
     },
     "gases_kt_co2e": {
      "CO2": 541.8058,
      "CH4": 38.2547,
      "N2O": 21.9017
     },
     "fuels_kt_co2e": {
      "Electricity": 179.4914,
      "Gas": 134.885,
      "Transport fuel": 236.6398,
      "Livestock, waste & land": 11.0141,
      "Other fuels": 39.9319,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 678.3889,
      "per_capita_t_co2e": 7.401,
      "sectors_kt_co2e": {
       "Agriculture": 52.7039,
       "Commercial": 89.5646,
       "Domestic": 223.5245,
       "Industry": 26.9501,
       "LULUCF": -34.6996,
       "Public Sector": 26.9571,
       "Transport": 239.4483,
       "Waste": 53.94
      },
      "gases_kt_co2e": {
       "CO2": 541.8058,
       "CH4": 114.7641,
       "N2O": 21.8191
      },
      "fuels_kt_co2e": {
       "Electricity": 189.2552,
       "Gas": 143.4256,
       "Transport fuel": 239.4483,
       "Livestock, waste & land": 63.8691,
       "Other fuels": 42.3909,
       "Large industrial sites": 0.0
      }
     }
    },
    "2012": {
     "total_kt_co2e": 616.292,
     "population_thousands": 92.354,
     "per_capita_t_co2e": 6.6731,
     "sectors_kt_co2e": {
      "Agriculture": 31.1409,
      "Commercial": 87.7082,
      "Domestic": 226.0893,
      "Industry": 25.483,
      "LULUCF": -33.8645,
      "Public Sector": 26.6167,
      "Transport": 228.6919,
      "Waste": 24.4265
     },
     "gases_kt_co2e": {
      "CO2": 555.2332,
      "CH4": 38.8,
      "N2O": 22.2589
     },
     "fuels_kt_co2e": {
      "Electricity": 186.749,
      "Gas": 148.3024,
      "Transport fuel": 228.6919,
      "Livestock, waste & land": 12.6495,
      "Other fuels": 39.8993,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 693.8082,
      "per_capita_t_co2e": 7.5125,
      "sectors_kt_co2e": {
       "Agriculture": 55.0012,
       "Commercial": 92.0834,
       "Domestic": 240.7236,
       "Industry": 26.1321,
       "LULUCF": -33.4833,
       "Public Sector": 28.119,
       "Transport": 231.0447,
       "Waste": 54.1875
      },
      "gases_kt_co2e": {
       "CO2": 555.2332,
       "CH4": 116.4001,
       "N2O": 22.1749
      },
      "fuels_kt_co2e": {
       "Electricity": 195.3686,
       "Gas": 158.6504,
       "Transport fuel": 231.0447,
       "Livestock, waste & land": 66.4443,
       "Other fuels": 42.3003,
       "Large industrial sites": 0.0
      }
     }
    },
    "2013": {
     "total_kt_co2e": 602.9868,
     "population_thousands": 93.015,
     "per_capita_t_co2e": 6.4827,
     "sectors_kt_co2e": {
      "Agriculture": 28.4895,
      "Commercial": 83.2618,
      "Domestic": 222.0799,
      "Industry": 24.2574,
      "LULUCF": -35.2985,
      "Public Sector": 26.2522,
      "Transport": 226.4459,
      "Waste": 27.4986
     },
     "gases_kt_co2e": {
      "CO2": 542.5546,
      "CH4": 38.9307,
      "N2O": 21.5016
     },
     "fuels_kt_co2e": {
      "Electricity": 171.6161,
      "Gas": 153.6586,
      "Transport fuel": 226.4459,
      "Livestock, waste & land": 11.8429,
      "Other fuels": 39.4235,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 680.7671,
      "per_capita_t_co2e": 7.3189,
      "sectors_kt_co2e": {
       "Agriculture": 49.4917,
       "Commercial": 86.8434,
       "Domestic": 235.2179,
       "Industry": 24.8058,
       "LULUCF": -34.9661,
       "Public Sector": 27.5895,
       "Transport": 228.7356,
       "Waste": 63.0493
      },
      "gases_kt_co2e": {
       "CO2": 542.5546,
       "CH4": 116.792,
       "N2O": 21.4205
      },
      "fuels_kt_co2e": {
       "Electricity": 178.1686,
       "Gas": 163.4253,
       "Transport fuel": 228.7356,
       "Livestock, waste & land": 68.5357,
       "Other fuels": 41.9019,
       "Large industrial sites": 0.0
      }
     }
    },
    "2014": {
     "total_kt_co2e": 560.7875,
     "population_thousands": 93.941,
     "per_capita_t_co2e": 5.9696,
     "sectors_kt_co2e": {
      "Agriculture": 27.7076,
      "Commercial": 74.6733,
      "Domestic": 189.8929,
      "Industry": 22.6541,
      "LULUCF": -35.0914,
      "Public Sector": 23.9811,
      "Transport": 229.9132,
      "Waste": 27.0567
     },
     "gases_kt_co2e": {
      "CO2": 500.2613,
      "CH4": 37.9703,
      "N2O": 22.5558
     },
     "fuels_kt_co2e": {
      "Electricity": 147.0591,
      "Gas": 133.6029,
      "Transport fuel": 229.9132,
      "Livestock, waste & land": 12.5699,
      "Other fuels": 37.6423,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 636.6429,
      "per_capita_t_co2e": 6.7771,
      "sectors_kt_co2e": {
       "Agriculture": 48.7762,
       "Commercial": 78.3696,
       "Domestic": 202.2101,
       "Industry": 23.2232,
       "LULUCF": -34.72,
       "Public Sector": 25.3355,
       "Transport": 232.1341,
       "Waste": 61.3142
      },
      "gases_kt_co2e": {
       "CO2": 500.2613,
       "CH4": 113.9108,
       "N2O": 22.4707
      },
      "fuels_kt_co2e": {
       "Electricity": 153.8208,
       "Gas": 142.5815,
       "Transport fuel": 232.1341,
       "Livestock, waste & land": 68.0926,
       "Other fuels": 40.0139,
       "Large industrial sites": 0.0
      }
     }
    },
    "2015": {
     "total_kt_co2e": 551.3134,
     "population_thousands": 94.766,
     "per_capita_t_co2e": 5.8176,
     "sectors_kt_co2e": {
      "Agriculture": 28.8265,
      "Commercial": 73.1084,
      "Domestic": 184.173,
      "Industry": 23.8475,
      "LULUCF": -35.8944,
      "Public Sector": 22.3169,
      "Transport": 231.5739,
      "Waste": 23.3616
     },
     "gases_kt_co2e": {
      "CO2": 495.0089,
      "CH4": 34.6372,
      "N2O": 21.6673
     },
     "fuels_kt_co2e": {
      "Electricity": 136.5793,
      "Gas": 136.0466,
      "Transport fuel": 231.5739,
      "Livestock, waste & land": 7.5415,
      "Other fuels": 39.5721,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 620.5061,
      "per_capita_t_co2e": 6.5478,
      "sectors_kt_co2e": {
       "Agriculture": 49.4476,
       "Commercial": 76.8444,
       "Domestic": 196.3085,
       "Industry": 24.4387,
       "LULUCF": -35.5481,
       "Public Sector": 23.5751,
       "Transport": 233.7405,
       "Waste": 51.6994
      },
      "gases_kt_co2e": {
       "CO2": 495.0089,
       "CH4": 103.9116,
       "N2O": 21.5855
      },
      "fuels_kt_co2e": {
       "Electricity": 143.2756,
       "Gas": 144.8203,
       "Transport fuel": 233.7405,
       "Livestock, waste & land": 56.6581,
       "Other fuels": 42.0115,
       "Large industrial sites": 0.0
      }
     }
    },
    "2016": {
     "total_kt_co2e": 540.1333,
     "population_thousands": 95.56,
     "per_capita_t_co2e": 5.6523,
     "sectors_kt_co2e": {
      "Agriculture": 26.8241,
      "Commercial": 63.9071,
      "Domestic": 177.7069,
      "Industry": 22.7319,
      "LULUCF": -34.633,
      "Public Sector": 19.1259,
      "Transport": 240.5939,
      "Waste": 23.8765
     },
     "gases_kt_co2e": {
      "CO2": 485.9077,
      "CH4": 33.7475,
      "N2O": 20.4782
     },
     "fuels_kt_co2e": {
      "Electricity": 112.506,
      "Gas": 140.9818,
      "Transport fuel": 240.5939,
      "Livestock, waste & land": 7.6818,
      "Other fuels": 38.3699,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 607.5511,
      "per_capita_t_co2e": 6.3578,
      "sectors_kt_co2e": {
       "Agriculture": 46.3258,
       "Commercial": 67.1843,
       "Domestic": 188.8066,
       "Industry": 23.2551,
       "LULUCF": -34.2205,
       "Public Sector": 20.1446,
       "Transport": 242.7981,
       "Waste": 53.2571
      },
      "gases_kt_co2e": {
       "CO2": 485.9077,
       "CH4": 101.2426,
       "N2O": 20.4009
      },
      "fuels_kt_co2e": {
       "Electricity": 118.1194,
       "Gas": 148.9902,
       "Transport fuel": 242.7981,
       "Livestock, waste & land": 56.8067,
       "Other fuels": 40.8367,
       "Large industrial sites": 0.0
      }
     }
    },
    "2017": {
     "total_kt_co2e": 538.8146,
     "population_thousands": 96.322,
     "per_capita_t_co2e": 5.5939,
     "sectors_kt_co2e": {
      "Agriculture": 27.5731,
      "Commercial": 56.7593,
      "Domestic": 165.858,
      "Industry": 26.5052,
      "LULUCF": -35.6155,
      "Public Sector": 22.2068,
      "Transport": 241.4309,
      "Waste": 34.0968
     },
     "gases_kt_co2e": {
      "CO2": 474.3994,
      "CH4": 43.559,
      "N2O": 20.8561
     },
     "fuels_kt_co2e": {
      "Electricity": 103.8684,
      "Gas": 136.2008,
      "Transport fuel": 241.4309,
      "Livestock, waste & land": 17.223,
      "Other fuels": 39.8616,
      "Large industrial sites": 0.2299
     },
     "gwp20": {
      "total_kt_co2e": 625.8538,
      "per_capita_t_co2e": 6.4975,
      "sectors_kt_co2e": {
       "Agriculture": 47.4962,
       "Commercial": 59.8144,
       "Domestic": 176.1175,
       "Industry": 27.1467,
       "LULUCF": -35.2708,
       "Public Sector": 23.3926,
       "Transport": 243.8193,
       "Waste": 83.3379
      },
      "gases_kt_co2e": {
       "CO2": 474.3994,
       "CH4": 130.677,
       "N2O": 20.7774
      },
      "fuels_kt_co2e": {
       "Electricity": 109.2791,
       "Gas": 143.4355,
       "Transport fuel": 243.8193,
       "Livestock, waste & land": 86.5313,
       "Other fuels": 42.5552,
       "Large industrial sites": 0.2333
      }
     }
    },
    "2018": {
     "total_kt_co2e": 527.1608,
     "population_thousands": 97.022,
     "per_capita_t_co2e": 5.4334,
     "sectors_kt_co2e": {
      "Agriculture": 23.3868,
      "Commercial": 68.4873,
      "Domestic": 164.1929,
      "Industry": 21.9553,
      "LULUCF": -35.0988,
      "Public Sector": 17.5167,
      "Transport": 234.6891,
      "Waste": 32.0315
     },
     "gases_kt_co2e": {
      "CO2": 466.4689,
      "CH4": 40.7424,
      "N2O": 19.9496
     },
     "fuels_kt_co2e": {
      "Electricity": 99.1951,
      "Gas": 138.8376,
      "Transport fuel": 234.6891,
      "Livestock, waste & land": 13.868,
      "Other fuels": 40.49,
      "Large industrial sites": 0.0811
     },
     "gwp20": {
      "total_kt_co2e": 608.5704,
      "per_capita_t_co2e": 6.2725,
      "sectors_kt_co2e": {
       "Agriculture": 41.4582,
       "Commercial": 72.1373,
       "Domestic": 174.4397,
       "Industry": 22.4257,
       "LULUCF": -34.7265,
       "Public Sector": 18.4252,
       "Transport": 237.2349,
       "Waste": 77.1759
      },
      "gases_kt_co2e": {
       "CO2": 466.4689,
       "CH4": 122.2271,
       "N2O": 19.8743
      },
      "fuels_kt_co2e": {
       "Electricity": 104.5278,
       "Gas": 146.0939,
       "Transport fuel": 237.2349,
       "Livestock, waste & land": 77.2937,
       "Other fuels": 43.3376,
       "Large industrial sites": 0.0824
      }
     }
    },
    "2019": {
     "total_kt_co2e": 506.3175,
     "population_thousands": 97.727,
     "per_capita_t_co2e": 5.1809,
     "sectors_kt_co2e": {
      "Agriculture": 24.5053,
      "Commercial": 65.6158,
      "Domestic": 157.8395,
      "Industry": 21.8271,
      "LULUCF": -35.2719,
      "Public Sector": 13.3903,
      "Transport": 234.2884,
      "Waste": 24.123
     },
     "gases_kt_co2e": {
      "CO2": 452.7477,
      "CH4": 33.4116,
      "N2O": 20.1581
     },
     "fuels_kt_co2e": {
      "Electricity": 93.1338,
      "Gas": 133.7453,
      "Transport fuel": 234.2884,
      "Livestock, waste & land": 6.6858,
      "Other fuels": 38.3673,
      "Large industrial sites": 0.0967
     },
     "gwp20": {
      "total_kt_co2e": 573.0645,
      "per_capita_t_co2e": 5.8639,
      "sectors_kt_co2e": {
       "Agriculture": 43.5722,
       "Commercial": 69.4918,
       "Domestic": 168.0924,
       "Industry": 22.3013,
       "LULUCF": -34.9148,
       "Public Sector": 14.1142,
       "Transport": 236.6734,
       "Waste": 53.734
      },
      "gases_kt_co2e": {
       "CO2": 452.7477,
       "CH4": 100.2347,
       "N2O": 20.082
      },
      "fuels_kt_co2e": {
       "Electricity": 98.7619,
       "Gas": 140.7425,
       "Transport fuel": 236.6734,
       "Livestock, waste & land": 55.5529,
       "Other fuels": 41.2355,
       "Large industrial sites": 0.0982
      }
     }
    },
    "2020": {
     "total_kt_co2e": 451.3254,
     "population_thousands": 98.299,
     "per_capita_t_co2e": 4.5914,
     "sectors_kt_co2e": {
      "Agriculture": 23.1685,
      "Commercial": 62.2372,
      "Domestic": 156.2145,
      "Industry": 20.5403,
      "LULUCF": -35.6541,
      "Public Sector": 12.6543,
      "Transport": 191.2859,
      "Waste": 20.8788
     },
     "gases_kt_co2e": {
      "CO2": 403.3535,
      "CH4": 28.9874,
      "N2O": 18.9845
     },
     "fuels_kt_co2e": {
      "Electricity": 86.0752,
      "Gas": 133.2752,
      "Transport fuel": 191.2859,
      "Livestock, waste & land": 1.458,
      "Other fuels": 39.1735,
      "Large industrial sites": 0.0576
     },
     "gwp20": {
      "total_kt_co2e": 509.2286,
      "per_capita_t_co2e": 5.1804,
      "sectors_kt_co2e": {
       "Agriculture": 40.7572,
       "Commercial": 65.8906,
       "Domestic": 166.1932,
       "Industry": 20.9533,
       "LULUCF": -35.3561,
       "Public Sector": 13.3125,
       "Transport": 193.1845,
       "Waste": 44.2934
      },
      "gases_kt_co2e": {
       "CO2": 403.3535,
       "CH4": 86.9623,
       "N2O": 18.9128
      },
      "fuels_kt_co2e": {
       "Electricity": 91.3975,
       "Gas": 139.8707,
       "Transport fuel": 193.1845,
       "Livestock, waste & land": 42.6002,
       "Other fuels": 42.1172,
       "Large industrial sites": 0.0585
      }
     }
    },
    "2021": {
     "total_kt_co2e": 481.075,
     "population_thousands": 100.262,
     "per_capita_t_co2e": 4.7982,
     "sectors_kt_co2e": {
      "Agriculture": 24.9388,
      "Commercial": 71.2805,
      "Domestic": 160.8551,
      "Industry": 21.8047,
      "LULUCF": -34.3564,
      "Public Sector": 12.0823,
      "Transport": 202.4912,
      "Waste": 21.9788
     },
     "gases_kt_co2e": {
      "CO2": 429.9762,
      "CH4": 30.3469,
      "N2O": 20.7519
     },
     "fuels_kt_co2e": {
      "Electricity": 96.9752,
      "Gas": 136.2847,
      "Transport fuel": 202.4912,
      "Livestock, waste & land": 6.1144,
      "Other fuels": 39.1523,
      "Large industrial sites": 0.0571
     },
     "gwp20": {
      "total_kt_co2e": 541.6903,
      "per_capita_t_co2e": 5.4027,
      "sectors_kt_co2e": {
       "Agriculture": 44.6752,
       "Commercial": 75.184,
       "Domestic": 170.4006,
       "Industry": 22.2392,
       "LULUCF": -33.9924,
       "Public Sector": 12.666,
       "Transport": 204.1134,
       "Waste": 46.4043
      },
      "gases_kt_co2e": {
       "CO2": 429.9762,
       "CH4": 91.0406,
       "N2O": 20.6736
      },
      "fuels_kt_co2e": {
       "Electricity": 102.5306,
       "Gas": 142.3141,
       "Transport fuel": 204.1134,
       "Livestock, waste & land": 50.5041,
       "Other fuels": 42.1703,
       "Large industrial sites": 0.0579
      }
     }
    },
    "2022": {
     "total_kt_co2e": 448.4935,
     "population_thousands": 100.975,
     "per_capita_t_co2e": 4.4416,
     "sectors_kt_co2e": {
      "Agriculture": 20.5665,
      "Commercial": 67.6228,
      "Domestic": 137.8504,
      "Industry": 17.6016,
      "LULUCF": -33.2997,
      "Public Sector": 11.678,
      "Transport": 202.8965,
      "Waste": 23.5774
     },
     "gases_kt_co2e": {
      "CO2": 399.8613,
      "CH4": 28.3736,
      "N2O": 20.2585
     },
     "fuels_kt_co2e": {
      "Electricity": 91.9639,
      "Gas": 116.0721,
      "Transport fuel": 202.8965,
      "Livestock, waste & land": 5.6019,
      "Other fuels": 31.9026,
      "Large industrial sites": 0.0566
     },
     "gwp20": {
      "total_kt_co2e": 505.1644,
      "per_capita_t_co2e": 5.0029,
      "sectors_kt_co2e": {
       "Agriculture": 35.7282,
       "Commercial": 71.3358,
       "Domestic": 146.4798,
       "Industry": 18.0004,
       "LULUCF": -32.8981,
       "Public Sector": 12.257,
       "Transport": 204.3093,
       "Waste": 49.952
      },
      "gases_kt_co2e": {
       "CO2": 399.8613,
       "CH4": 85.1209,
       "N2O": 20.1821
      },
      "fuels_kt_co2e": {
       "Electricity": 97.1964,
       "Gas": 121.4143,
       "Transport fuel": 204.3093,
       "Livestock, waste & land": 47.4314,
       "Other fuels": 34.7556,
       "Large industrial sites": 0.0573
      }
     }
    },
    "2023": {
     "total_kt_co2e": 425.7872,
     "population_thousands": 102.305,
     "per_capita_t_co2e": 4.1619,
     "sectors_kt_co2e": {
      "Agriculture": 18.7544,
      "Commercial": 58.4864,
      "Domestic": 126.9368,
      "Industry": 18.2754,
      "LULUCF": -34.5236,
      "Public Sector": 10.4081,
      "Transport": 200.1501,
      "Waste": 27.2996
     },
     "gases_kt_co2e": {
      "CO2": 376.8679,
      "CH4": 29.1869,
      "N2O": 19.7324
     },
     "fuels_kt_co2e": {
      "Electricity": 78.891,
      "Gas": 107.7057,
      "Transport fuel": 200.1501,
      "Livestock, waste & land": 5.4237,
      "Other fuels": 33.5601,
      "Large industrial sites": 0.0566
     },
     "gwp20": {
      "total_kt_co2e": 484.0865,
      "per_capita_t_co2e": 4.7318,
      "sectors_kt_co2e": {
       "Agriculture": 29.7962,
       "Commercial": 61.7859,
       "Domestic": 134.8812,
       "Industry": 18.6833,
       "LULUCF": -34.2163,
       "Public Sector": 10.9241,
       "Transport": 201.5301,
       "Waste": 60.702
      },
      "gases_kt_co2e": {
       "CO2": 376.8679,
       "CH4": 87.5608,
       "N2O": 19.6579
      },
      "fuels_kt_co2e": {
       "Electricity": 83.5856,
       "Gas": 112.5858,
       "Transport fuel": 201.5301,
       "Livestock, waste & land": 50.0696,
       "Other fuels": 36.2582,
       "Large industrial sites": 0.0573
      }
     }
    },
    "2024": {
     "total_kt_co2e": 415.5837,
     "population_thousands": 103.162,
     "per_capita_t_co2e": 4.0285,
     "sectors_kt_co2e": {
      "Agriculture": 20.1576,
      "Commercial": 54.0274,
      "Domestic": 131.1565,
      "Industry": 13.3126,
      "LULUCF": -34.0401,
      "Public Sector": 10.3135,
      "Transport": 196.1932,
      "Waste": 24.463
     },
     "gases_kt_co2e": {
      "CO2": 369.0498,
      "CH4": 26.9074,
      "N2O": 19.6266
     },
     "fuels_kt_co2e": {
      "Electricity": 68.3757,
      "Gas": 117.4634,
      "Transport fuel": 196.1932,
      "Livestock, waste & land": 3.3221,
      "Other fuels": 30.1731,
      "Large industrial sites": 0.0563
     },
     "gwp20": {
      "total_kt_co2e": 469.3245,
      "per_capita_t_co2e": 4.5494,
      "sectors_kt_co2e": {
       "Agriculture": 32.3609,
       "Commercial": 57.3429,
       "Domestic": 139.3128,
       "Industry": 13.8003,
       "LULUCF": -33.7362,
       "Public Sector": 10.8124,
       "Transport": 197.5019,
       "Waste": 51.9295
      },
      "gases_kt_co2e": {
       "CO2": 369.0498,
       "CH4": 80.7221,
       "N2O": 19.5526
      },
      "fuels_kt_co2e": {
       "Electricity": 72.9097,
       "Gas": 122.696,
       "Transport fuel": 197.5019,
       "Livestock, waste & land": 43.1492,
       "Other fuels": 33.0108,
       "Large industrial sites": 0.0569
      }
     }
    }
   }
  },
  "rushmoor": {
   "name": "Rushmoor",
   "las": [
    "Rushmoor"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 685.4782,
     "population_thousands": 90.04,
     "per_capita_t_co2e": 7.613,
     "sectors_kt_co2e": {
      "Agriculture": 1.6316,
      "Commercial": 153.3226,
      "Domestic": 205.2952,
      "Industry": 83.7196,
      "LULUCF": -1.3894,
      "Public Sector": 33.2405,
      "Transport": 170.8133,
      "Waste": 38.8448
     },
     "gases_kt_co2e": {
      "CO2": 626.7504,
      "CH4": 52.0138,
      "N2O": 6.714
     },
     "fuels_kt_co2e": {
      "Electricity": 266.0821,
      "Gas": 173.12,
      "Transport fuel": 170.8133,
      "Livestock, waste & land": 38.1847,
      "Other fuels": 37.254,
      "Large industrial sites": 0.024
     },
     "gwp20": {
      "total_kt_co2e": 789.4805,
      "per_capita_t_co2e": 8.7681,
      "sectors_kt_co2e": {
       "Agriculture": 2.5785,
       "Commercial": 162.4985,
       "Domestic": 219.1701,
       "Industry": 87.8407,
       "LULUCF": -1.3746,
       "Public Sector": 35.1963,
       "Transport": 173.368,
       "Waste": 110.203
      },
      "gases_kt_co2e": {
       "CO2": 626.7504,
       "CH4": 156.0414,
       "N2O": 6.6887
      },
      "fuels_kt_co2e": {
       "Electricity": 282.3394,
       "Gas": 183.8036,
       "Transport fuel": 173.368,
       "Livestock, waste & land": 110.48,
       "Other fuels": 39.4651,
       "Large industrial sites": 0.0244
      }
     }
    },
    "2006": {
     "total_kt_co2e": 696.8263,
     "population_thousands": 91.065,
     "per_capita_t_co2e": 7.652,
     "sectors_kt_co2e": {
      "Agriculture": 1.5822,
      "Commercial": 161.2394,
      "Domestic": 208.4265,
      "Industry": 85.2972,
      "LULUCF": -1.6147,
      "Public Sector": 32.625,
      "Transport": 170.7743,
      "Waste": 38.4964
     },
     "gases_kt_co2e": {
      "CO2": 639.1577,
      "CH4": 50.8505,
      "N2O": 6.8183
     },
     "fuels_kt_co2e": {
      "Electricity": 286.1529,
      "Gas": 166.8363,
      "Transport fuel": 170.7743,
      "Livestock, waste & land": 37.6034,
      "Other fuels": 35.4331,
      "Large industrial sites": 0.0265
     },
     "gwp20": {
      "total_kt_co2e": 798.5019,
      "per_capita_t_co2e": 8.7685,
      "sectors_kt_co2e": {
       "Agriculture": 2.4282,
       "Commercial": 169.9842,
       "Domestic": 221.8381,
       "Industry": 89.2063,
       "LULUCF": -1.6022,
       "Public Sector": 34.4425,
       "Transport": 173.1506,
       "Waste": 109.0542
      },
      "gases_kt_co2e": {
       "CO2": 639.1577,
       "CH4": 152.5516,
       "N2O": 6.7926
      },
      "fuels_kt_co2e": {
       "Electricity": 301.6419,
       "Gas": 177.133,
       "Transport fuel": 173.1506,
       "Livestock, waste & land": 108.997,
       "Other fuels": 37.5525,
       "Large industrial sites": 0.0268
      }
     }
    },
    "2007": {
     "total_kt_co2e": 670.6438,
     "population_thousands": 91.891,
     "per_capita_t_co2e": 7.2983,
     "sectors_kt_co2e": {
      "Agriculture": 1.3973,
      "Commercial": 154.7046,
      "Domestic": 200.4077,
      "Industry": 84.15,
      "LULUCF": -1.7232,
      "Public Sector": 30.9944,
      "Transport": 169.5797,
      "Waste": 31.1333
     },
     "gases_kt_co2e": {
      "CO2": 621.5979,
      "CH4": 42.6193,
      "N2O": 6.4267
     },
     "fuels_kt_co2e": {
      "Electricity": 275.5442,
      "Gas": 159.124,
      "Transport fuel": 169.5797,
      "Livestock, waste & land": 30.1074,
      "Other fuels": 36.2618,
      "Large industrial sites": 0.0269
     },
     "gwp20": {
      "total_kt_co2e": 755.8583,
      "per_capita_t_co2e": 8.2256,
      "sectors_kt_co2e": {
       "Agriculture": 2.2777,
       "Commercial": 162.7531,
       "Domestic": 212.9206,
       "Industry": 87.747,
       "LULUCF": -1.7099,
       "Public Sector": 32.6717,
       "Transport": 171.8833,
       "Waste": 87.3148
      },
      "gases_kt_co2e": {
       "CO2": 621.5979,
       "CH4": 127.858,
       "N2O": 6.4024
      },
      "fuels_kt_co2e": {
       "Electricity": 289.7936,
       "Gas": 168.7511,
       "Transport fuel": 171.8833,
       "Livestock, waste & land": 87.1622,
       "Other fuels": 38.2408,
       "Large industrial sites": 0.0273
      }
     }
    },
    "2008": {
     "total_kt_co2e": 651.6735,
     "population_thousands": 92.589,
     "per_capita_t_co2e": 7.0383,
     "sectors_kt_co2e": {
      "Agriculture": 1.3961,
      "Commercial": 148.0253,
      "Domestic": 202.378,
      "Industry": 76.2399,
      "LULUCF": -1.8311,
      "Public Sector": 30.517,
      "Transport": 164.5831,
      "Waste": 30.3652
     },
     "gases_kt_co2e": {
      "CO2": 604.3763,
      "CH4": 41.5354,
      "N2O": 5.7618
     },
     "fuels_kt_co2e": {
      "Electricity": 264.0366,
      "Gas": 163.4655,
      "Transport fuel": 164.5831,
      "Livestock, waste & land": 29.1632,
      "Other fuels": 30.4251,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 734.7224,
      "per_capita_t_co2e": 7.9353,
      "sectors_kt_co2e": {
       "Agriculture": 2.2342,
       "Commercial": 155.7084,
       "Domestic": 214.5623,
       "Industry": 79.6617,
       "LULUCF": -1.8202,
       "Public Sector": 32.1342,
       "Transport": 166.6157,
       "Waste": 85.6261
      },
      "gases_kt_co2e": {
       "CO2": 604.3763,
       "CH4": 124.6061,
       "N2O": 5.7401
      },
      "fuels_kt_co2e": {
       "Electricity": 277.8304,
       "Gas": 172.6887,
       "Transport fuel": 166.6157,
       "Livestock, waste & land": 85.2531,
       "Other fuels": 32.3345,
       "Large industrial sites": 0.0
      }
     }
    },
    "2009": {
     "total_kt_co2e": 622.2808,
     "population_thousands": 92.572,
     "per_capita_t_co2e": 6.7221,
     "sectors_kt_co2e": {
      "Agriculture": 1.3445,
      "Commercial": 130.353,
      "Domestic": 182.5916,
      "Industry": 66.4191,
      "LULUCF": -2.1661,
      "Public Sector": 25.8095,
      "Transport": 157.9938,
      "Waste": 59.9354
     },
     "gases_kt_co2e": {
      "CO2": 546.1913,
      "CH4": 70.4342,
      "N2O": 5.6553
     },
     "fuels_kt_co2e": {
      "Electricity": 237.1586,
      "Gas": 141.4893,
      "Transport fuel": 157.9938,
      "Livestock, waste & land": 58.4155,
      "Other fuels": 27.2236,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 763.1278,
      "per_capita_t_co2e": 8.2436,
      "sectors_kt_co2e": {
       "Agriculture": 2.2,
       "Commercial": 137.7753,
       "Domestic": 194.32,
       "Industry": 69.6652,
       "LULUCF": -2.1586,
       "Public Sector": 27.2812,
       "Transport": 160.037,
       "Waste": 174.0077
      },
      "gases_kt_co2e": {
       "CO2": 546.1913,
       "CH4": 211.3027,
       "N2O": 5.6339
      },
      "fuels_kt_co2e": {
       "Electricity": 250.9598,
       "Gas": 149.6682,
       "Transport fuel": 160.037,
       "Livestock, waste & land": 173.3325,
       "Other fuels": 29.1305,
       "Large industrial sites": 0.0
      }
     }
    },
    "2010": {
     "total_kt_co2e": 621.9106,
     "population_thousands": 93.397,
     "per_capita_t_co2e": 6.6588,
     "sectors_kt_co2e": {
      "Agriculture": 1.2874,
      "Commercial": 131.9361,
      "Domestic": 193.8867,
      "Industry": 76.0012,
      "LULUCF": -2.2458,
      "Public Sector": 29.3267,
      "Transport": 155.5974,
      "Waste": 36.1209
     },
     "gases_kt_co2e": {
      "CO2": 569.7599,
      "CH4": 46.2315,
      "N2O": 5.9192
     },
     "fuels_kt_co2e": {
      "Electricity": 233.3146,
      "Gas": 163.9441,
      "Transport fuel": 155.5974,
      "Livestock, waste & land": 34.4286,
      "Other fuels": 34.6258,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 714.3511,
      "per_capita_t_co2e": 7.6485,
      "sectors_kt_co2e": {
       "Agriculture": 1.9774,
       "Commercial": 138.9747,
       "Domestic": 205.9479,
       "Industry": 79.386,
       "LULUCF": -2.2351,
       "Public Sector": 30.9413,
       "Transport": 157.4067,
       "Waste": 101.9522
      },
      "gases_kt_co2e": {
       "CO2": 569.7599,
       "CH4": 138.6945,
       "N2O": 5.8969
      },
      "fuels_kt_co2e": {
       "Electricity": 245.8294,
       "Gas": 173.3467,
       "Transport fuel": 157.4067,
       "Livestock, waste & land": 100.9397,
       "Other fuels": 36.8287,
       "Large industrial sites": 0.0
      }
     }
    },
    "2011": {
     "total_kt_co2e": 562.4394,
     "population_thousands": 94.354,
     "per_capita_t_co2e": 5.9609,
     "sectors_kt_co2e": {
      "Agriculture": 1.1474,
      "Commercial": 113.5356,
      "Domestic": 172.8326,
      "Industry": 65.0098,
      "LULUCF": -2.3557,
      "Public Sector": 25.1486,
      "Transport": 150.5826,
      "Waste": 36.5385
     },
     "gases_kt_co2e": {
      "CO2": 510.8459,
      "CH4": 45.6384,
      "N2O": 5.9551
     },
     "fuels_kt_co2e": {
      "Electricity": 210.0994,
      "Gas": 137.3777,
      "Transport fuel": 150.5826,
      "Livestock, waste & land": 34.7143,
      "Other fuels": 29.6655,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 653.6937,
      "per_capita_t_co2e": 6.9281,
      "sectors_kt_co2e": {
       "Agriculture": 1.7866,
       "Commercial": 119.8132,
       "Domestic": 184.2196,
       "Industry": 68.031,
       "LULUCF": -2.3443,
       "Public Sector": 26.6173,
       "Transport": 152.5277,
       "Waste": 103.0426
      },
      "gases_kt_co2e": {
       "CO2": 510.8459,
       "CH4": 136.9151,
       "N2O": 5.9327
      },
      "fuels_kt_co2e": {
       "Electricity": 221.5281,
       "Gas": 146.076,
       "Transport fuel": 152.5277,
       "Livestock, waste & land": 101.8497,
       "Other fuels": 31.7122,
       "Large industrial sites": 0.0
      }
     }
    },
    "2012": {
     "total_kt_co2e": 578.1883,
     "population_thousands": 95.581,
     "per_capita_t_co2e": 6.0492,
     "sectors_kt_co2e": {
      "Agriculture": 1.2196,
      "Commercial": 119.9813,
      "Domestic": 186.9085,
      "Industry": 66.7362,
      "LULUCF": -2.3897,
      "Public Sector": 25.2043,
      "Transport": 149.6402,
      "Waste": 30.8879
     },
     "gases_kt_co2e": {
      "CO2": 531.7654,
      "CH4": 39.967,
      "N2O": 6.4558
     },
     "fuels_kt_co2e": {
      "Electricity": 225.9335,
      "Gas": 144.1534,
      "Transport fuel": 149.6402,
      "Livestock, waste & land": 29.0461,
      "Other fuels": 29.4151,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 658.0979,
      "per_capita_t_co2e": 6.8852,
      "sectors_kt_co2e": {
       "Agriculture": 1.8569,
       "Commercial": 125.9196,
       "Domestic": 199.096,
       "Industry": 69.5548,
       "LULUCF": -2.3799,
       "Public Sector": 26.6569,
       "Transport": 151.3272,
       "Waste": 86.0664
      },
      "gases_kt_co2e": {
       "CO2": 531.7654,
       "CH4": 119.9011,
       "N2O": 6.4314
      },
      "fuels_kt_co2e": {
       "Electricity": 236.3617,
       "Gas": 154.2119,
       "Transport fuel": 151.3272,
       "Livestock, waste & land": 84.8521,
       "Other fuels": 31.3451,
       "Large industrial sites": 0.0
      }
     }
    },
    "2013": {
     "total_kt_co2e": 547.525,
     "population_thousands": 96.344,
     "per_capita_t_co2e": 5.683,
     "sectors_kt_co2e": {
      "Agriculture": 1.2883,
      "Commercial": 105.6467,
      "Domestic": 182.0038,
      "Industry": 64.2172,
      "LULUCF": -2.6018,
      "Public Sector": 22.6724,
      "Transport": 147.448,
      "Waste": 26.8504
     },
     "gases_kt_co2e": {
      "CO2": 506.9063,
      "CH4": 34.0649,
      "N2O": 6.5539
     },
     "fuels_kt_co2e": {
      "Electricity": 199.7322,
      "Gas": 142.8595,
      "Transport fuel": 147.448,
      "Livestock, waste & land": 24.9055,
      "Other fuels": 32.5798,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 615.6301,
      "per_capita_t_co2e": 6.3899,
      "sectors_kt_co2e": {
       "Agriculture": 2.1066,
       "Commercial": 110.1001,
       "Domestic": 192.8369,
       "Industry": 66.5679,
       "LULUCF": -2.5978,
       "Public Sector": 23.8469,
       "Transport": 149.0737,
       "Waste": 73.6958
      },
      "gases_kt_co2e": {
       "CO2": 506.9063,
       "CH4": 102.1946,
       "N2O": 6.5292
      },
      "fuels_kt_co2e": {
       "Electricity": 207.3581,
       "Gas": 151.9397,
       "Transport fuel": 149.0737,
       "Livestock, waste & land": 72.5558,
       "Other fuels": 34.7028,
       "Large industrial sites": 0.0
      }
     }
    },
    "2014": {
     "total_kt_co2e": 506.0491,
     "population_thousands": 97.064,
     "per_capita_t_co2e": 5.2136,
     "sectors_kt_co2e": {
      "Agriculture": 1.1451,
      "Commercial": 95.3956,
      "Domestic": 155.0461,
      "Industry": 60.7603,
      "LULUCF": -2.5878,
      "Public Sector": 20.7144,
      "Transport": 149.9393,
      "Waste": 25.6361
     },
     "gases_kt_co2e": {
      "CO2": 466.8594,
      "CH4": 32.4943,
      "N2O": 6.6955
     },
     "fuels_kt_co2e": {
      "Electricity": 174.4847,
      "Gas": 123.3138,
      "Transport fuel": 149.9393,
      "Livestock, waste & land": 23.6879,
      "Other fuels": 34.6235,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 571.0126,
      "per_capita_t_co2e": 5.8828,
      "sectors_kt_co2e": {
       "Agriculture": 1.9472,
       "Commercial": 100.0464,
       "Domestic": 165.1608,
       "Industry": 63.2889,
       "LULUCF": -2.5788,
       "Public Sector": 21.8933,
       "Transport": 151.5236,
       "Waste": 69.7312
      },
      "gases_kt_co2e": {
       "CO2": 466.8594,
       "CH4": 97.483,
       "N2O": 6.6702
      },
      "fuels_kt_co2e": {
       "Electricity": 182.5074,
       "Gas": 131.6009,
       "Transport fuel": 151.5236,
       "Livestock, waste & land": 68.5783,
       "Other fuels": 36.8025,
       "Large industrial sites": 0.0
      }
     }
    },
    "2015": {
     "total_kt_co2e": 485.9062,
     "population_thousands": 97.682,
     "per_capita_t_co2e": 4.9744,
     "sectors_kt_co2e": {
      "Agriculture": 1.2825,
      "Commercial": 85.6338,
      "Domestic": 148.4535,
      "Industry": 58.1883,
      "LULUCF": -2.6027,
      "Public Sector": 20.6876,
      "Transport": 150.4025,
      "Waste": 23.8607
     },
     "gases_kt_co2e": {
      "CO2": 448.7465,
      "CH4": 30.418,
      "N2O": 6.7416
     },
     "fuels_kt_co2e": {
      "Electricity": 147.56,
      "Gas": 133.2909,
      "Transport fuel": 150.4025,
      "Livestock, waste & land": 21.9204,
      "Other fuels": 32.7324,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 546.7168,
      "per_capita_t_co2e": 5.5969,
      "sectors_kt_co2e": {
       "Agriculture": 2.1047,
       "Commercial": 90.0787,
       "Domestic": 158.3009,
       "Industry": 60.6944,
       "LULUCF": -2.5968,
       "Public Sector": 21.8929,
       "Transport": 151.9402,
       "Waste": 64.3018
      },
      "gases_kt_co2e": {
       "CO2": 448.7465,
       "CH4": 91.2541,
       "N2O": 6.7161
      },
      "fuels_kt_co2e": {
       "Electricity": 154.7947,
       "Gas": 141.8869,
       "Transport fuel": 151.9402,
       "Livestock, waste & land": 63.1717,
       "Other fuels": 34.9233,
       "Large industrial sites": 0.0
      }
     }
    },
    "2016": {
     "total_kt_co2e": 451.8856,
     "population_thousands": 99.385,
     "per_capita_t_co2e": 4.5468,
     "sectors_kt_co2e": {
      "Agriculture": 1.1848,
      "Commercial": 73.7413,
      "Domestic": 140.6914,
      "Industry": 49.6745,
      "LULUCF": -2.6283,
      "Public Sector": 15.928,
      "Transport": 152.214,
      "Waste": 21.0799
     },
     "gases_kt_co2e": {
      "CO2": 419.0137,
      "CH4": 26.2953,
      "N2O": 6.5765
     },
     "fuels_kt_co2e": {
      "Electricity": 117.3471,
      "Gas": 131.9217,
      "Transport fuel": 152.214,
      "Livestock, waste & land": 19.1155,
      "Other fuels": 31.2873,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 504.4515,
      "per_capita_t_co2e": 5.0757,
      "sectors_kt_co2e": {
       "Agriculture": 2.0282,
       "Commercial": 77.5738,
       "Domestic": 149.5417,
       "Industry": 51.5995,
       "LULUCF": -2.6141,
       "Public Sector": 16.7836,
       "Transport": 153.7371,
       "Waste": 55.8017
      },
      "gases_kt_co2e": {
       "CO2": 419.0137,
       "CH4": 78.886,
       "N2O": 6.5516
      },
      "fuels_kt_co2e": {
       "Electricity": 123.202,
       "Gas": 139.4157,
       "Transport fuel": 153.7371,
       "Livestock, waste & land": 54.6809,
       "Other fuels": 33.4157,
       "Large industrial sites": 0.0
      }
     }
    },
    "2017": {
     "total_kt_co2e": 429.515,
     "population_thousands": 99.59,
     "per_capita_t_co2e": 4.3128,
     "sectors_kt_co2e": {
      "Agriculture": 1.1369,
      "Commercial": 50.9535,
      "Domestic": 130.7188,
      "Industry": 51.7493,
      "LULUCF": -2.8224,
      "Public Sector": 21.2455,
      "Transport": 153.3257,
      "Waste": 23.2077
     },
     "gases_kt_co2e": {
      "CO2": 395.2645,
      "CH4": 27.4613,
      "N2O": 6.7893
     },
     "fuels_kt_co2e": {
      "Electricity": 98.5704,
      "Gas": 125.1541,
      "Transport fuel": 153.3257,
      "Livestock, waste & land": 21.0232,
      "Other fuels": 31.4417,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 484.412,
      "per_capita_t_co2e": 4.8641,
      "sectors_kt_co2e": {
       "Agriculture": 1.9382,
       "Commercial": 53.7383,
       "Domestic": 138.8321,
       "Industry": 53.8542,
       "LULUCF": -2.8163,
       "Public Sector": 22.385,
       "Transport": 154.964,
       "Waste": 61.5165
      },
      "gases_kt_co2e": {
       "CO2": 395.2645,
       "CH4": 82.3839,
       "N2O": 6.7637
      },
      "fuels_kt_co2e": {
       "Electricity": 103.7051,
       "Gas": 131.8022,
       "Transport fuel": 154.964,
       "Livestock, waste & land": 60.1241,
       "Other fuels": 33.8166,
       "Large industrial sites": 0.0
      }
     }
    },
    "2018": {
     "total_kt_co2e": 433.0927,
     "population_thousands": 99.372,
     "per_capita_t_co2e": 4.3583,
     "sectors_kt_co2e": {
      "Agriculture": 1.2251,
      "Commercial": 73.8318,
      "Domestic": 128.7798,
      "Industry": 38.9972,
      "LULUCF": -2.784,
      "Public Sector": 15.0975,
      "Transport": 151.4089,
      "Waste": 26.5364
     },
     "gases_kt_co2e": {
      "CO2": 395.1576,
      "CH4": 30.9421,
      "N2O": 6.993
     },
     "fuels_kt_co2e": {
      "Electricity": 93.5173,
      "Gas": 130.1512,
      "Transport fuel": 151.4089,
      "Livestock, waste & land": 24.5156,
      "Other fuels": 33.4997,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 494.9508,
      "per_capita_t_co2e": 4.9808,
      "sectors_kt_co2e": {
       "Agriculture": 2.2235,
       "Commercial": 77.8107,
       "Domestic": 136.8641,
       "Industry": 40.6092,
       "LULUCF": -2.7743,
       "Public Sector": 15.8722,
       "Transport": 153.1651,
       "Waste": 71.1803
      },
      "gases_kt_co2e": {
       "CO2": 395.1576,
       "CH4": 92.8264,
       "N2O": 6.9666
      },
      "fuels_kt_co2e": {
       "Electricity": 98.5449,
       "Gas": 136.9535,
       "Transport fuel": 153.1651,
       "Livestock, waste & land": 70.1523,
       "Other fuels": 36.135,
       "Large industrial sites": 0.0
      }
     }
    },
    "2019": {
     "total_kt_co2e": 396.8305,
     "population_thousands": 99.756,
     "per_capita_t_co2e": 3.978,
     "sectors_kt_co2e": {
      "Agriculture": 1.0956,
      "Commercial": 65.3313,
      "Domestic": 123.0547,
      "Industry": 31.5673,
      "LULUCF": -2.7984,
      "Public Sector": 14.2676,
      "Transport": 147.2625,
      "Waste": 17.0499
     },
     "gases_kt_co2e": {
      "CO2": 368.9429,
      "CH4": 20.8229,
      "N2O": 7.0649
     },
     "fuels_kt_co2e": {
      "Electricity": 80.011,
      "Gas": 128.0597,
      "Transport fuel": 147.2625,
      "Livestock, waste & land": 14.9086,
      "Other fuels": 26.5889,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 438.4496,
      "per_capita_t_co2e": 4.3952,
      "sectors_kt_co2e": {
       "Agriculture": 1.9005,
       "Commercial": 69.1543,
       "Domestic": 131.1189,
       "Industry": 32.788,
       "LULUCF": -2.7905,
       "Public Sector": 15.0331,
       "Transport": 148.8713,
       "Waste": 42.374
      },
      "gases_kt_co2e": {
       "CO2": 368.9429,
       "CH4": 62.4686,
       "N2O": 7.0382
      },
      "fuels_kt_co2e": {
       "Electricity": 84.8461,
       "Gas": 134.7595,
       "Transport fuel": 148.8713,
       "Livestock, waste & land": 41.0313,
       "Other fuels": 28.9415,
       "Large industrial sites": 0.0
      }
     }
    },
    "2020": {
     "total_kt_co2e": 360.0648,
     "population_thousands": 100.14,
     "per_capita_t_co2e": 3.5956,
     "sectors_kt_co2e": {
      "Agriculture": 1.0341,
      "Commercial": 61.2419,
      "Domestic": 121.6144,
      "Industry": 28.6498,
      "LULUCF": -2.889,
      "Public Sector": 14.1278,
      "Transport": 119.2823,
      "Waste": 17.0035
     },
     "gases_kt_co2e": {
      "CO2": 333.0688,
      "CH4": 20.217,
      "N2O": 6.7789
     },
     "fuels_kt_co2e": {
      "Electricity": 70.0164,
      "Gas": 129.8351,
      "Transport fuel": 119.2823,
      "Livestock, waste & land": 14.7015,
      "Other fuels": 26.2294,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 400.4732,
      "per_capita_t_co2e": 3.9991,
      "sectors_kt_co2e": {
       "Agriculture": 1.7942,
       "Commercial": 64.7355,
       "Domestic": 129.4528,
       "Industry": 29.743,
       "LULUCF": -2.8883,
       "Public Sector": 14.8546,
       "Transport": 120.5446,
       "Waste": 42.2368
      },
      "gases_kt_co2e": {
       "CO2": 333.0688,
       "CH4": 60.6511,
       "N2O": 6.7533
      },
      "fuels_kt_co2e": {
       "Electricity": 74.3456,
       "Gas": 136.2605,
       "Transport fuel": 120.5446,
       "Livestock, waste & land": 40.6821,
       "Other fuels": 28.6404,
       "Large industrial sites": 0.0
      }
     }
    },
    "2021": {
     "total_kt_co2e": 378.2613,
     "population_thousands": 100.096,
     "per_capita_t_co2e": 3.779,
     "sectors_kt_co2e": {
      "Agriculture": 1.2191,
      "Commercial": 71.3412,
      "Domestic": 124.8632,
      "Industry": 28.5598,
      "LULUCF": -2.7595,
      "Public Sector": 15.984,
      "Transport": 124.6521,
      "Waste": 14.4014
     },
     "gases_kt_co2e": {
      "CO2": 353.9343,
      "CH4": 17.357,
      "N2O": 6.9701
     },
     "fuels_kt_co2e": {
      "Electricity": 75.3073,
      "Gas": 138.1655,
      "Transport fuel": 124.6521,
      "Livestock, waste & land": 12.429,
      "Other fuels": 27.7075,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 412.9489,
      "per_capita_t_co2e": 4.1255,
      "sectors_kt_co2e": {
       "Agriculture": 2.0935,
       "Commercial": 75.0831,
       "Domestic": 132.3055,
       "Industry": 29.4211,
       "LULUCF": -2.7506,
       "Public Sector": 16.7378,
       "Transport": 125.7368,
       "Waste": 34.3217
      },
      "gases_kt_co2e": {
       "CO2": 353.9343,
       "CH4": 52.0709,
       "N2O": 6.9438
      },
      "fuels_kt_co2e": {
       "Electricity": 79.6215,
       "Gas": 144.278,
       "Transport fuel": 125.7368,
       "Livestock, waste & land": 33.2202,
       "Other fuels": 30.0924,
       "Large industrial sites": 0.0
      }
     }
    },
    "2022": {
     "total_kt_co2e": 345.0331,
     "population_thousands": 101.109,
     "per_capita_t_co2e": 3.4125,
     "sectors_kt_co2e": {
      "Agriculture": 1.3275,
      "Commercial": 63.9371,
      "Domestic": 107.9052,
      "Industry": 22.9356,
      "LULUCF": -2.6016,
      "Public Sector": 13.8727,
      "Transport": 124.0349,
      "Waste": 13.6217
     },
     "gases_kt_co2e": {
      "CO2": 322.2313,
      "CH4": 16.0855,
      "N2O": 6.7162
     },
     "fuels_kt_co2e": {
      "Electricity": 71.1497,
      "Gas": 114.5435,
      "Transport fuel": 124.0349,
      "Livestock, waste & land": 11.8705,
      "Other fuels": 23.4344,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 377.1788,
      "per_capita_t_co2e": 3.7304,
      "sectors_kt_co2e": {
       "Agriculture": 2.2607,
       "Commercial": 67.3281,
       "Domestic": 114.6954,
       "Industry": 23.7106,
       "LULUCF": -2.588,
       "Public Sector": 14.5575,
       "Transport": 124.9909,
       "Waste": 32.2236
      },
      "gases_kt_co2e": {
       "CO2": 322.2313,
       "CH4": 48.2566,
       "N2O": 6.6908
      },
      "fuels_kt_co2e": {
       "Electricity": 75.1979,
       "Gas": 119.8155,
       "Transport fuel": 124.9909,
       "Livestock, waste & land": 31.4036,
       "Other fuels": 25.771,
       "Large industrial sites": 0.0
      }
     }
    },
    "2023": {
     "total_kt_co2e": 330.3069,
     "population_thousands": 103.379,
     "per_capita_t_co2e": 3.1951,
     "sectors_kt_co2e": {
      "Agriculture": 1.1323,
      "Commercial": 53.4034,
      "Domestic": 99.4413,
      "Industry": 21.4651,
      "LULUCF": -2.7657,
      "Public Sector": 11.7572,
      "Transport": 128.3231,
      "Waste": 17.5502
     },
     "gases_kt_co2e": {
      "CO2": 304.325,
      "CH4": 19.2709,
      "N2O": 6.711
     },
     "fuels_kt_co2e": {
      "Electricity": 62.4776,
      "Gas": 101.2321,
      "Transport fuel": 128.3231,
      "Livestock, waste & land": 15.4456,
      "Other fuels": 22.8284,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 368.8234,
      "per_capita_t_co2e": 3.5677,
      "sectors_kt_co2e": {
       "Agriculture": 2.0195,
       "Commercial": 56.3216,
       "Domestic": 105.7101,
       "Industry": 22.1921,
       "LULUCF": -2.7639,
       "Public Sector": 12.3419,
       "Transport": 129.2983,
       "Waste": 43.7038
      },
      "gases_kt_co2e": {
       "CO2": 304.325,
       "CH4": 57.8126,
       "N2O": 6.6857
      },
      "fuels_kt_co2e": {
       "Electricity": 66.1956,
       "Gas": 105.8189,
       "Transport fuel": 129.2983,
       "Livestock, waste & land": 42.4749,
       "Other fuels": 25.0356,
       "Large industrial sites": 0.0
      }
     }
    },
    "2024": {
     "total_kt_co2e": 330.6358,
     "population_thousands": 105.751,
     "per_capita_t_co2e": 3.1266,
     "sectors_kt_co2e": {
      "Agriculture": 1.2927,
      "Commercial": 45.2703,
      "Domestic": 101.7902,
      "Industry": 26.3096,
      "LULUCF": -2.7093,
      "Public Sector": 10.9673,
      "Transport": 129.2428,
      "Waste": 18.4722
     },
     "gases_kt_co2e": {
      "CO2": 303.4866,
      "CH4": 20.076,
      "N2O": 7.0731
     },
     "fuels_kt_co2e": {
      "Electricity": 54.9419,
      "Gas": 108.2224,
      "Transport fuel": 129.2428,
      "Livestock, waste & land": 16.566,
      "Other fuels": 21.6628,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 370.7609,
      "per_capita_t_co2e": 3.506,
      "sectors_kt_co2e": {
       "Agriculture": 2.0927,
       "Commercial": 47.8495,
       "Domestic": 108.1412,
       "Industry": 27.4513,
       "LULUCF": -2.708,
       "Public Sector": 11.5126,
       "Transport": 130.1984,
       "Waste": 46.2232
      },
      "gases_kt_co2e": {
       "CO2": 303.4866,
       "CH4": 60.228,
       "N2O": 7.0464
      },
      "fuels_kt_co2e": {
       "Electricity": 58.5851,
       "Gas": 113.0434,
       "Transport fuel": 130.1984,
       "Livestock, waste & land": 45.102,
       "Other fuels": 23.8321,
       "Large industrial sites": 0.0
      }
     }
    }
   }
  },
  "fareham": {
   "name": "Fareham",
   "las": [
    "Fareham"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 846.1889,
     "population_thousands": 108.077,
     "per_capita_t_co2e": 7.8295,
     "sectors_kt_co2e": {
      "Agriculture": 11.4874,
      "Commercial": 126.8627,
      "Domestic": 269.6198,
      "Industry": 79.2879,
      "LULUCF": 0.7741,
      "Public Sector": 46.739,
      "Transport": 255.7077,
      "Waste": 55.7103
     },
     "gases_kt_co2e": {
      "CO2": 762.4624,
      "CH4": 67.0453,
      "N2O": 16.6814
     },
     "fuels_kt_co2e": {
      "Electricity": 294.4971,
      "Gas": 184.3433,
      "Transport fuel": 255.7077,
      "Livestock, waste & land": 63.0591,
      "Other fuels": 47.2813,
      "Large industrial sites": 1.3005
     },
     "gwp20": {
      "total_kt_co2e": 980.2167,
      "per_capita_t_co2e": 9.0696,
      "sectors_kt_co2e": {
       "Agriculture": 19.1914,
       "Commercial": 134.452,
       "Domestic": 287.7566,
       "Industry": 82.8183,
       "LULUCF": 0.7977,
       "Public Sector": 49.4522,
       "Transport": 259.3089,
       "Waste": 146.4396
      },
      "gases_kt_co2e": {
       "CO2": 762.4624,
       "CH4": 201.1358,
       "N2O": 16.6184
      },
      "fuels_kt_co2e": {
       "Electricity": 312.4905,
       "Gas": 195.7196,
       "Transport fuel": 259.3089,
       "Livestock, waste & land": 161.306,
       "Other fuels": 50.0719,
       "Large industrial sites": 1.3197
      }
     }
    },
    "2006": {
     "total_kt_co2e": 842.8089,
     "population_thousands": 108.397,
     "per_capita_t_co2e": 7.7752,
     "sectors_kt_co2e": {
      "Agriculture": 13.1145,
      "Commercial": 129.5091,
      "Domestic": 268.856,
      "Industry": 77.7314,
      "LULUCF": 0.6589,
      "Public Sector": 45.2222,
      "Transport": 253.0147,
      "Waste": 54.7021
     },
     "gases_kt_co2e": {
      "CO2": 759.5946,
      "CH4": 66.597,
      "N2O": 16.6174
     },
     "fuels_kt_co2e": {
      "Electricity": 303.4955,
      "Gas": 178.2491,
      "Transport fuel": 253.0147,
      "Livestock, waste & land": 63.648,
      "Other fuels": 43.6143,
      "Large industrial sites": 0.7874
     },
     "gwp20": {
      "total_kt_co2e": 975.9403,
      "per_capita_t_co2e": 9.0034,
      "sectors_kt_co2e": {
       "Agriculture": 23.6828,
       "Commercial": 136.4818,
       "Domestic": 286.0864,
       "Industry": 81.012,
       "LULUCF": 0.6807,
       "Public Sector": 47.6982,
       "Transport": 256.3466,
       "Waste": 143.9518
      },
      "gases_kt_co2e": {
       "CO2": 759.5946,
       "CH4": 199.791,
       "N2O": 16.5547
      },
      "fuels_kt_co2e": {
       "Electricity": 319.9231,
       "Gas": 189.25,
       "Transport fuel": 256.3466,
       "Livestock, waste & land": 163.2936,
       "Other fuels": 46.3282,
       "Large industrial sites": 0.7987
      }
     }
    },
    "2007": {
     "total_kt_co2e": 810.8841,
     "population_thousands": 109.399,
     "per_capita_t_co2e": 7.4122,
     "sectors_kt_co2e": {
      "Agriculture": 12.2234,
      "Commercial": 125.7248,
      "Domestic": 256.8518,
      "Industry": 77.4721,
      "LULUCF": 0.3583,
      "Public Sector": 42.5812,
      "Transport": 249.4232,
      "Waste": 46.2493
     },
     "gases_kt_co2e": {
      "CO2": 738.0582,
      "CH4": 56.4306,
      "N2O": 16.3953
     },
     "fuels_kt_co2e": {
      "Electricity": 295.1759,
      "Gas": 167.4478,
      "Transport fuel": 249.4232,
      "Livestock, waste & land": 54.2521,
      "Other fuels": 43.8665,
      "Large industrial sites": 0.7186
     },
     "gwp20": {
      "total_kt_co2e": 923.6833,
      "per_capita_t_co2e": 8.4433,
      "sectors_kt_co2e": {
       "Agriculture": 21.4906,
       "Commercial": 132.208,
       "Domestic": 272.9231,
       "Industry": 80.5396,
       "LULUCF": 0.3816,
       "Public Sector": 44.8467,
       "Transport": 252.6469,
       "Waste": 118.6468
      },
      "gases_kt_co2e": {
       "CO2": 738.0582,
       "CH4": 169.2917,
       "N2O": 16.3335
      },
      "fuels_kt_co2e": {
       "Electricity": 310.4405,
       "Gas": 177.5785,
       "Transport fuel": 252.6469,
       "Livestock, waste & land": 135.7572,
       "Other fuels": 46.5314,
       "Large industrial sites": 0.729
      }
     }
    },
    "2008": {
     "total_kt_co2e": 803.9447,
     "population_thousands": 110.205,
     "per_capita_t_co2e": 7.295,
     "sectors_kt_co2e": {
      "Agriculture": 12.0907,
      "Commercial": 130.176,
      "Domestic": 260.2155,
      "Industry": 72.9955,
      "LULUCF": 0.1194,
      "Public Sector": 43.7326,
      "Transport": 239.0188,
      "Waste": 45.5962
     },
     "gases_kt_co2e": {
      "CO2": 732.8229,
      "CH4": 55.4801,
      "N2O": 15.6418
     },
     "fuels_kt_co2e": {
      "Electricity": 301.8271,
      "Gas": 171.2915,
      "Transport fuel": 239.0188,
      "Livestock, waste & land": 52.8393,
      "Other fuels": 38.2876,
      "Large industrial sites": 0.6805
     },
     "gwp20": {
      "total_kt_co2e": 914.8459,
      "per_capita_t_co2e": 8.3013,
      "sectors_kt_co2e": {
       "Agriculture": 20.6959,
       "Commercial": 136.9075,
       "Domestic": 275.9456,
       "Industry": 76.1174,
       "LULUCF": 0.139,
       "Public Sector": 46.0255,
       "Transport": 241.8179,
       "Waste": 117.1971
      },
      "gases_kt_co2e": {
       "CO2": 732.8229,
       "CH4": 166.4402,
       "N2O": 15.5828
      },
      "fuels_kt_co2e": {
       "Electricity": 317.5951,
       "Gas": 180.9562,
       "Transport fuel": 241.8179,
       "Livestock, waste & land": 132.8798,
       "Other fuels": 40.907,
       "Large industrial sites": 0.6898
      }
     }
    },
    "2009": {
     "total_kt_co2e": 781.8357,
     "population_thousands": 110.832,
     "per_capita_t_co2e": 7.0542,
     "sectors_kt_co2e": {
      "Agriculture": 11.0702,
      "Commercial": 109.0534,
      "Domestic": 235.4676,
      "Industry": 61.5719,
      "LULUCF": -0.0669,
      "Public Sector": 37.0894,
      "Transport": 235.6789,
      "Waste": 91.9712
     },
     "gases_kt_co2e": {
      "CO2": 665.723,
      "CH4": 100.6892,
      "N2O": 15.4235
     },
     "fuels_kt_co2e": {
      "Electricity": 259.125,
      "Gas": 153.4835,
      "Transport fuel": 235.6789,
      "Livestock, waste & land": 98.5788,
      "Other fuels": 34.3231,
      "Large industrial sites": 0.6464
     },
     "gwp20": {
      "total_kt_co2e": 983.1559,
      "per_capita_t_co2e": 8.8707,
      "sectors_kt_co2e": {
       "Agriculture": 19.2119,
       "Commercial": 115.2688,
       "Domestic": 250.6907,
       "Industry": 64.4732,
       "LULUCF": -0.0508,
       "Public Sector": 39.1967,
       "Transport": 238.6128,
       "Waste": 255.7526
      },
      "gases_kt_co2e": {
       "CO2": 665.723,
       "CH4": 302.0676,
       "N2O": 15.3653
      },
      "fuels_kt_co2e": {
       "Electricity": 274.2044,
       "Gas": 162.3557,
       "Transport fuel": 238.6128,
       "Livestock, waste & land": 270.3444,
       "Other fuels": 36.9823,
       "Large industrial sites": 0.6562
      }
     }
    },
    "2010": {
     "total_kt_co2e": 797.6777,
     "population_thousands": 111.382,
     "per_capita_t_co2e": 7.1616,
     "sectors_kt_co2e": {
      "Agriculture": 11.339,
      "Commercial": 114.6896,
      "Domestic": 251.6249,
      "Industry": 68.7184,
      "LULUCF": -0.0701,
      "Public Sector": 38.9821,
      "Transport": 230.1123,
      "Waste": 82.2815
     },
     "gases_kt_co2e": {
      "CO2": 690.9355,
      "CH4": 91.0563,
      "N2O": 15.6859
     },
     "fuels_kt_co2e": {
      "Electricity": 270.3765,
      "Gas": 168.0985,
      "Transport fuel": 230.1123,
      "Livestock, waste & land": 89.1357,
      "Other fuels": 39.6691,
      "Large industrial sites": 0.2857
     },
     "gwp20": {
      "total_kt_co2e": 979.7313,
      "per_capita_t_co2e": 8.7961,
      "sectors_kt_co2e": {
       "Agriculture": 20.0999,
       "Commercial": 120.7756,
       "Domestic": 267.3873,
       "Industry": 71.6364,
       "LULUCF": -0.0512,
       "Public Sector": 41.1037,
       "Transport": 232.6889,
       "Waste": 226.0907
      },
      "gases_kt_co2e": {
       "CO2": 690.9355,
       "CH4": 273.169,
       "N2O": 15.6268
      },
      "fuels_kt_co2e": {
       "Electricity": 284.8793,
       "Gas": 177.7395,
       "Transport fuel": 232.6889,
       "Livestock, waste & land": 241.5415,
       "Other fuels": 42.5923,
       "Large industrial sites": 0.2898
      }
     }
    },
    "2011": {
     "total_kt_co2e": 727.4137,
     "population_thousands": 111.931,
     "per_capita_t_co2e": 6.4988,
     "sectors_kt_co2e": {
      "Agriculture": 10.9452,
      "Commercial": 93.2485,
      "Domestic": 220.2388,
      "Industry": 61.2761,
      "LULUCF": -0.4304,
      "Public Sector": 35.0964,
      "Transport": 224.5496,
      "Waste": 82.4895
     },
     "gases_kt_co2e": {
      "CO2": 621.6246,
      "CH4": 90.1328,
      "N2O": 15.6563
     },
     "fuels_kt_co2e": {
      "Electricity": 230.2651,
      "Gas": 143.9028,
      "Transport fuel": 224.5496,
      "Livestock, waste & land": 89.1159,
      "Other fuels": 39.2035,
      "Large industrial sites": 0.3768
     },
     "gwp20": {
      "total_kt_co2e": 907.6204,
      "per_capita_t_co2e": 8.1087,
      "sectors_kt_co2e": {
       "Agriculture": 19.942,
       "Commercial": 98.3525,
       "Domestic": 234.8829,
       "Industry": 63.7891,
       "LULUCF": -0.4109,
       "Public Sector": 37.1202,
       "Transport": 227.3507,
       "Waste": 226.5939
      },
      "gases_kt_co2e": {
       "CO2": 621.6246,
       "CH4": 270.3985,
       "N2O": 15.5972
      },
      "fuels_kt_co2e": {
       "Electricity": 242.7908,
       "Gas": 153.0143,
       "Transport fuel": 227.3507,
       "Livestock, waste & land": 242.0677,
       "Other fuels": 42.014,
       "Large industrial sites": 0.3827
      }
     }
    },
    "2012": {
     "total_kt_co2e": 735.7615,
     "population_thousands": 113.033,
     "per_capita_t_co2e": 6.5093,
     "sectors_kt_co2e": {
      "Agriculture": 11.4364,
      "Commercial": 96.5003,
      "Domestic": 239.3409,
      "Industry": 57.2796,
      "LULUCF": -0.4915,
      "Public Sector": 36.2152,
      "Transport": 227.5779,
      "Waste": 67.9027
     },
     "gases_kt_co2e": {
      "CO2": 643.8784,
      "CH4": 75.7664,
      "N2O": 16.1166
     },
     "fuels_kt_co2e": {
      "Electricity": 240.7601,
      "Gas": 158.5744,
      "Transport fuel": 227.5779,
      "Livestock, waste & land": 74.556,
      "Other fuels": 34.0635,
      "Large industrial sites": 0.2295
     },
     "gwp20": {
      "total_kt_co2e": 887.2333,
      "per_capita_t_co2e": 7.8493,
      "sectors_kt_co2e": {
       "Agriculture": 20.5724,
       "Commercial": 101.1789,
       "Domestic": 255.0689,
       "Industry": 59.4888,
       "LULUCF": -0.4736,
       "Public Sector": 38.281,
       "Transport": 230.0458,
       "Waste": 183.0711
      },
      "gases_kt_co2e": {
       "CO2": 643.8784,
       "CH4": 227.2992,
       "N2O": 16.0558
      },
      "fuels_kt_co2e": {
       "Electricity": 251.8725,
       "Gas": 169.6391,
       "Transport fuel": 230.0458,
       "Livestock, waste & land": 198.7021,
       "Other fuels": 36.741,
       "Large industrial sites": 0.2329
      }
     }
    },
    "2013": {
     "total_kt_co2e": 734.8828,
     "population_thousands": 113.41,
     "per_capita_t_co2e": 6.4799,
     "sectors_kt_co2e": {
      "Agriculture": 10.617,
      "Commercial": 90.3631,
      "Domestic": 231.5768,
      "Industry": 56.2837,
      "LULUCF": -0.7129,
      "Public Sector": 35.0152,
      "Transport": 220.707,
      "Waste": 91.0329
     },
     "gases_kt_co2e": {
      "CO2": 622.3605,
      "CH4": 96.408,
      "N2O": 16.1142
     },
     "fuels_kt_co2e": {
      "Electricity": 220.7813,
      "Gas": 160.554,
      "Transport fuel": 220.707,
      "Livestock, waste & land": 96.7413,
      "Other fuels": 35.6628,
      "Large industrial sites": 0.4363
     },
     "gwp20": {
      "total_kt_co2e": 927.6379,
      "per_capita_t_co2e": 8.1795,
      "sectors_kt_co2e": {
       "Agriculture": 18.5273,
       "Commercial": 94.0795,
       "Domestic": 245.5262,
       "Industry": 58.0956,
       "LULUCF": -0.6669,
       "Public Sector": 36.8229,
       "Transport": 223.0545,
       "Waste": 252.1988
      },
      "gases_kt_co2e": {
       "CO2": 622.3605,
       "CH4": 289.2241,
       "N2O": 16.0534
      },
      "fuels_kt_co2e": {
       "Electricity": 229.2108,
       "Gas": 170.7588,
       "Transport fuel": 223.0545,
       "Livestock, waste & land": 265.6994,
       "Other fuels": 38.4718,
       "Large industrial sites": 0.4427
      }
     }
    },
    "2014": {
     "total_kt_co2e": 651.6186,
     "population_thousands": 114.156,
     "per_capita_t_co2e": 5.7081,
     "sectors_kt_co2e": {
      "Agriculture": 9.8737,
      "Commercial": 76.1067,
      "Domestic": 197.6028,
      "Industry": 52.2021,
      "LULUCF": -0.8101,
      "Public Sector": 29.604,
      "Transport": 222.3594,
      "Waste": 64.68
     },
     "gases_kt_co2e": {
      "CO2": 566.1788,
      "CH4": 69.1472,
      "N2O": 16.2925
     },
     "fuels_kt_co2e": {
      "Electricity": 185.3168,
      "Gas": 134.8897,
      "Transport fuel": 222.3594,
      "Livestock, waste & land": 70.2497,
      "Other fuels": 38.5805,
      "Large industrial sites": 0.2224
     },
     "gwp20": {
      "total_kt_co2e": 789.8516,
      "per_capita_t_co2e": 6.9191,
      "sectors_kt_co2e": {
       "Agriculture": 17.516,
       "Commercial": 79.7442,
       "Domestic": 210.6612,
       "Industry": 54.0361,
       "LULUCF": -0.7929,
       "Public Sector": 31.2723,
       "Transport": 224.6236,
       "Waste": 172.7911
      },
      "gases_kt_co2e": {
       "CO2": 566.1788,
       "CH4": 207.4417,
       "N2O": 16.2311
      },
      "fuels_kt_co2e": {
       "Electricity": 193.8375,
       "Gas": 143.9547,
       "Transport fuel": 224.6236,
       "Livestock, waste & land": 185.8736,
       "Other fuels": 41.3367,
       "Large industrial sites": 0.2256
      }
     }
    },
    "2015": {
     "total_kt_co2e": 630.9966,
     "population_thousands": 114.48,
     "per_capita_t_co2e": 5.5119,
     "sectors_kt_co2e": {
      "Agriculture": 10.4272,
      "Commercial": 67.5904,
      "Domestic": 189.7689,
      "Industry": 49.8698,
      "LULUCF": -1.0695,
      "Public Sector": 27.2996,
      "Transport": 224.7979,
      "Waste": 62.3123
     },
     "gases_kt_co2e": {
      "CO2": 548.1585,
      "CH4": 66.2113,
      "N2O": 16.6269
     },
     "fuels_kt_co2e": {
      "Electricity": 159.8301,
      "Gas": 139.8817,
      "Transport fuel": 224.7979,
      "Livestock, waste & land": 67.7574,
      "Other fuels": 37.9763,
      "Large industrial sites": 0.7531
     },
     "gwp20": {
      "total_kt_co2e": 763.3566,
      "per_capita_t_co2e": 6.668,
      "sectors_kt_co2e": {
       "Agriculture": 18.2509,
       "Commercial": 71.0005,
       "Domestic": 202.5756,
       "Industry": 51.624,
       "LULUCF": -1.0549,
       "Public Sector": 28.8609,
       "Transport": 227.0122,
       "Waste": 165.0874
      },
      "gases_kt_co2e": {
       "CO2": 548.1585,
       "CH4": 198.6338,
       "N2O": 16.5642
      },
      "fuels_kt_co2e": {
       "Electricity": 167.6663,
       "Gas": 148.9028,
       "Transport fuel": 227.0122,
       "Livestock, waste & land": 178.2178,
       "Other fuels": 40.7959,
       "Large industrial sites": 0.7615
      }
     }
    },
    "2016": {
     "total_kt_co2e": 590.3815,
     "population_thousands": 115.102,
     "per_capita_t_co2e": 5.1292,
     "sectors_kt_co2e": {
      "Agriculture": 9.4589,
      "Commercial": 56.0529,
      "Domestic": 179.4141,
      "Industry": 44.5048,
      "LULUCF": -0.9807,
      "Public Sector": 25.1944,
      "Transport": 227.7688,
      "Waste": 48.9683
     },
     "gases_kt_co2e": {
      "CO2": 522.9121,
      "CH4": 51.2972,
      "N2O": 16.1722
     },
     "fuels_kt_co2e": {
      "Electricity": 128.381,
      "Gas": 143.3269,
      "Transport fuel": 227.7688,
      "Livestock, waste & land": 53.9086,
      "Other fuels": 34.5757,
      "Large industrial sites": 2.4205
     },
     "gwp20": {
      "total_kt_co2e": 692.915,
      "per_capita_t_co2e": 6.02,
      "sectors_kt_co2e": {
       "Agriculture": 16.9095,
       "Commercial": 58.9171,
       "Domestic": 190.917,
       "Industry": 45.9609,
       "LULUCF": -0.9589,
       "Public Sector": 26.5448,
       "Transport": 229.9672,
       "Waste": 124.6574
      },
      "gases_kt_co2e": {
       "CO2": 522.9121,
       "CH4": 153.8916,
       "N2O": 16.1112
      },
      "fuels_kt_co2e": {
       "Electricity": 134.7865,
       "Gas": 151.4688,
       "Transport fuel": 229.9672,
       "Livestock, waste & land": 136.9388,
       "Other fuels": 37.3063,
       "Large industrial sites": 2.4473
      }
     }
    },
    "2017": {
     "total_kt_co2e": 563.4919,
     "population_thousands": 115.232,
     "per_capita_t_co2e": 4.8901,
     "sectors_kt_co2e": {
      "Agriculture": 9.924,
      "Commercial": 45.7083,
      "Domestic": 169.2291,
      "Industry": 41.3363,
      "LULUCF": -1.104,
      "Public Sector": 23.4972,
      "Transport": 230.2589,
      "Waste": 44.6421
     },
     "gases_kt_co2e": {
      "CO2": 500.4373,
      "CH4": 46.0464,
      "N2O": 17.0081
     },
     "fuels_kt_co2e": {
      "Electricity": 113.0687,
      "Gas": 138.8887,
      "Transport fuel": 230.2589,
      "Livestock, waste & land": 49.8989,
      "Other fuels": 26.942,
      "Large industrial sites": 4.4347
     },
     "gwp20": {
      "total_kt_co2e": 655.5205,
      "per_capita_t_co2e": 5.6887,
      "sectors_kt_co2e": {
       "Agriculture": 17.2776,
       "Commercial": 48.1981,
       "Domestic": 179.9152,
       "Industry": 42.9081,
       "LULUCF": -1.0895,
       "Public Sector": 24.7683,
       "Transport": 232.6419,
       "Waste": 110.9008
      },
      "gases_kt_co2e": {
       "CO2": 500.4373,
       "CH4": 138.1393,
       "N2O": 16.9439
      },
      "fuels_kt_co2e": {
       "Electricity": 118.9588,
       "Gas": 146.2664,
       "Transport fuel": 232.6419,
       "Livestock, waste & land": 123.3808,
       "Other fuels": 29.7831,
       "Large industrial sites": 4.4894
      }
     }
    },
    "2018": {
     "total_kt_co2e": 565.6892,
     "population_thousands": 115.115,
     "per_capita_t_co2e": 4.9141,
     "sectors_kt_co2e": {
      "Agriculture": 8.4272,
      "Commercial": 50.3943,
      "Domestic": 164.6309,
      "Industry": 59.6694,
      "LULUCF": -0.9765,
      "Public Sector": 23.3048,
      "Transport": 217.3126,
      "Waste": 42.9265
     },
     "gases_kt_co2e": {
      "CO2": 504.4387,
      "CH4": 44.7317,
      "N2O": 16.5187
     },
     "fuels_kt_co2e": {
      "Electricity": 103.5026,
      "Gas": 162.8466,
      "Transport fuel": 217.3126,
      "Livestock, waste & land": 47.7172,
      "Other fuels": 30.7942,
      "Large industrial sites": 3.516
     },
     "gwp20": {
      "total_kt_co2e": 655.0904,
      "per_capita_t_co2e": 5.6907,
      "sectors_kt_co2e": {
       "Agriculture": 15.5276,
       "Commercial": 53.1234,
       "Domestic": 175.2106,
       "Industry": 62.3004,
       "LULUCF": -0.9591,
       "Public Sector": 24.4875,
       "Transport": 219.7685,
       "Waste": 105.6315
      },
      "gases_kt_co2e": {
       "CO2": 504.4387,
       "CH4": 134.1952,
       "N2O": 16.4564
      },
      "fuels_kt_co2e": {
       "Electricity": 109.067,
       "Gas": 171.3576,
       "Transport fuel": 219.7685,
       "Livestock, waste & land": 117.4311,
       "Other fuels": 33.9132,
       "Large industrial sites": 3.553
      }
     }
    },
    "2019": {
     "total_kt_co2e": 509.816,
     "population_thousands": 114.879,
     "per_capita_t_co2e": 4.4379,
     "sectors_kt_co2e": {
      "Agriculture": 6.1603,
      "Commercial": 44.5953,
      "Domestic": 156.6733,
      "Industry": 46.4539,
      "LULUCF": -0.9464,
      "Public Sector": 18.0483,
      "Transport": 209.3546,
      "Waste": 29.4767
     },
     "gases_kt_co2e": {
      "CO2": 464.4779,
      "CH4": 28.6831,
      "N2O": 16.655
     },
     "fuels_kt_co2e": {
      "Electricity": 91.4964,
      "Gas": 146.4086,
      "Transport fuel": 209.3546,
      "Livestock, waste & land": 32.4856,
      "Other fuels": 27.2444,
      "Large industrial sites": 2.8264
     },
     "gwp20": {
      "total_kt_co2e": 567.1193,
      "per_capita_t_co2e": 4.9367,
      "sectors_kt_co2e": {
       "Agriculture": 9.7333,
       "Commercial": 47.2528,
       "Domestic": 167.2153,
       "Industry": 48.6212,
       "LULUCF": -0.9306,
       "Public Sector": 19.013,
       "Transport": 211.5828,
       "Waste": 64.6315
      },
      "gases_kt_co2e": {
       "CO2": 464.4779,
       "CH4": 86.0493,
       "N2O": 16.5921
      },
      "fuels_kt_co2e": {
       "Electricity": 97.0255,
       "Gas": 154.0684,
       "Transport fuel": 211.5828,
       "Livestock, waste & land": 71.1599,
       "Other fuels": 30.4255,
       "Large industrial sites": 2.8573
      }
     }
    },
    "2020": {
     "total_kt_co2e": 452.649,
     "population_thousands": 114.777,
     "per_capita_t_co2e": 3.9437,
     "sectors_kt_co2e": {
      "Agriculture": 5.7736,
      "Commercial": 37.5143,
      "Domestic": 154.6052,
      "Industry": 38.7194,
      "LULUCF": -0.9446,
      "Public Sector": 15.4169,
      "Transport": 168.5576,
      "Waste": 33.0066
     },
     "gases_kt_co2e": {
      "CO2": 405.3417,
      "CH4": 30.9857,
      "N2O": 16.3216
     },
     "fuels_kt_co2e": {
      "Electricity": 79.4663,
      "Gas": 139.7373,
      "Transport fuel": 168.5576,
      "Livestock, waste & land": 35.6256,
      "Other fuels": 27.4068,
      "Large industrial sites": 1.8554
     },
     "gwp20": {
      "total_kt_co2e": 514.5589,
      "per_capita_t_co2e": 4.4831,
      "sectors_kt_co2e": {
       "Agriculture": 9.1807,
       "Commercial": 39.7283,
       "Domestic": 164.8558,
       "Industry": 40.5174,
       "LULUCF": -0.9352,
       "Public Sector": 16.2109,
       "Transport": 170.3068,
       "Waste": 74.6942
      },
      "gases_kt_co2e": {
       "CO2": 405.3417,
       "CH4": 92.9572,
       "N2O": 16.26
      },
      "fuels_kt_co2e": {
       "Electricity": 84.3799,
       "Gas": 146.6527,
       "Transport fuel": 170.3068,
       "Livestock, waste & land": 80.6608,
       "Other fuels": 30.6806,
       "Large industrial sites": 1.8781
      }
     }
    },
    "2021": {
     "total_kt_co2e": 486.1768,
     "population_thousands": 114.952,
     "per_capita_t_co2e": 4.2294,
     "sectors_kt_co2e": {
      "Agriculture": 6.1612,
      "Commercial": 46.6543,
      "Domestic": 154.6773,
      "Industry": 41.2046,
      "LULUCF": -0.8093,
      "Public Sector": 17.3163,
      "Transport": 182.4415,
      "Waste": 38.5309
     },
     "gases_kt_co2e": {
      "CO2": 433.0812,
      "CH4": 36.0706,
      "N2O": 17.0249
     },
     "fuels_kt_co2e": {
      "Electricity": 85.1789,
      "Gas": 146.377,
      "Transport fuel": 182.4415,
      "Livestock, waste & land": 41.8771,
      "Other fuels": 28.4644,
      "Large industrial sites": 1.8377
     },
     "gwp20": {
      "total_kt_co2e": 558.2535,
      "per_capita_t_co2e": 4.8564,
      "sectors_kt_co2e": {
       "Agriculture": 9.4731,
       "Commercial": 49.1992,
       "Domestic": 164.2566,
       "Industry": 42.8253,
       "LULUCF": -0.7928,
       "Public Sector": 18.14,
       "Transport": 183.9824,
       "Waste": 91.1697
      },
      "gases_kt_co2e": {
       "CO2": 433.0812,
       "CH4": 108.2117,
       "N2O": 16.9606
      },
      "fuels_kt_co2e": {
       "Electricity": 90.0586,
       "Gas": 152.8529,
       "Transport fuel": 183.9824,
       "Livestock, waste & land": 97.795,
       "Other fuels": 31.7074,
       "Large industrial sites": 1.8572
      }
     }
    },
    "2022": {
     "total_kt_co2e": 452.5535,
     "population_thousands": 114.626,
     "per_capita_t_co2e": 3.9481,
     "sectors_kt_co2e": {
      "Agriculture": 5.5421,
      "Commercial": 49.865,
      "Domestic": 132.9102,
      "Industry": 26.4284,
      "LULUCF": -0.581,
      "Public Sector": 14.3842,
      "Transport": 185.3078,
      "Waste": 38.6968
     },
     "gases_kt_co2e": {
      "CO2": 400.3906,
      "CH4": 35.3744,
      "N2O": 16.7886
     },
     "fuels_kt_co2e": {
      "Electricity": 81.0129,
      "Gas": 117.0865,
      "Transport fuel": 185.3078,
      "Livestock, waste & land": 42.0957,
      "Other fuels": 25.2286,
      "Large industrial sites": 1.8219
     },
     "gwp20": {
      "total_kt_co2e": 523.239,
      "per_capita_t_co2e": 4.5647,
      "sectors_kt_co2e": {
       "Agriculture": 8.9476,
       "Commercial": 52.572,
       "Domestic": 141.6335,
       "Industry": 27.4674,
       "LULUCF": -0.5604,
       "Public Sector": 15.0983,
       "Transport": 186.6856,
       "Waste": 91.395
      },
      "gases_kt_co2e": {
       "CO2": 400.3906,
       "CH4": 106.1231,
       "N2O": 16.7253
      },
      "fuels_kt_co2e": {
       "Electricity": 85.6223,
       "Gas": 122.4754,
       "Transport fuel": 186.6856,
       "Livestock, waste & land": 98.1834,
       "Other fuels": 28.4329,
       "Large industrial sites": 1.8394
      }
     }
    },
    "2023": {
     "total_kt_co2e": 432.6999,
     "population_thousands": 114.776,
     "per_capita_t_co2e": 3.77,
     "sectors_kt_co2e": {
      "Agriculture": 5.3006,
      "Commercial": 45.0265,
      "Domestic": 123.8124,
      "Industry": 23.5957,
      "LULUCF": -0.7362,
      "Public Sector": 12.9879,
      "Transport": 184.9441,
      "Waste": 37.7689
     },
     "gases_kt_co2e": {
      "CO2": 382.6449,
      "CH4": 33.3371,
      "N2O": 16.7179
     },
     "fuels_kt_co2e": {
      "Electricity": 70.4537,
      "Gas": 110.8072,
      "Transport fuel": 184.9441,
      "Livestock, waste & land": 40.4425,
      "Other fuels": 24.2322,
      "Large industrial sites": 1.8201
     },
     "gwp20": {
      "total_kt_co2e": 499.3109,
      "per_capita_t_co2e": 4.3503,
      "sectors_kt_co2e": {
       "Agriculture": 7.9772,
       "Commercial": 47.5252,
       "Domestic": 131.8837,
       "Industry": 24.5716,
       "LULUCF": -0.7258,
       "Public Sector": 13.6311,
       "Transport": 186.3043,
       "Waste": 88.1436
      },
      "gases_kt_co2e": {
       "CO2": 382.6449,
       "CH4": 100.0113,
       "N2O": 16.6549
      },
      "fuels_kt_co2e": {
       "Electricity": 74.6462,
       "Gas": 115.8278,
       "Transport fuel": 186.3043,
       "Livestock, waste & land": 93.468,
       "Other fuels": 27.2273,
       "Large industrial sites": 1.8374
      }
     }
    },
    "2024": {
     "total_kt_co2e": 424.3931,
     "population_thousands": 115.428,
     "per_capita_t_co2e": 3.6767,
     "sectors_kt_co2e": {
      "Agriculture": 5.2387,
      "Commercial": 33.6137,
      "Domestic": 123.928,
      "Industry": 33.8499,
      "LULUCF": -0.6511,
      "Public Sector": 12.7416,
      "Transport": 182.633,
      "Waste": 33.0393
     },
     "gases_kt_co2e": {
      "CO2": 379.186,
      "CH4": 28.3904,
      "N2O": 16.8167
     },
     "fuels_kt_co2e": {
      "Electricity": 59.8773,
      "Gas": 117.1745,
      "Transport fuel": 182.633,
      "Livestock, waste & land": 35.6495,
      "Other fuels": 27.2478,
      "Large industrial sites": 1.811
     },
     "gwp20": {
      "total_kt_co2e": 481.1106,
      "per_capita_t_co2e": 4.1681,
      "sectors_kt_co2e": {
       "Agriculture": 7.8523,
       "Commercial": 35.711,
       "Domestic": 132.0216,
       "Industry": 35.1732,
       "LULUCF": -0.6411,
       "Public Sector": 13.3915,
       "Transport": 183.9365,
       "Waste": 73.6656
      },
      "gases_kt_co2e": {
       "CO2": 379.186,
       "CH4": 85.1711,
       "N2O": 16.7533
      },
      "fuels_kt_co2e": {
       "Electricity": 63.8479,
       "Gas": 122.3942,
       "Transport fuel": 183.9365,
       "Livestock, waste & land": 78.8643,
       "Other fuels": 30.2398,
       "Large industrial sites": 1.8279
      }
     }
    }
   }
  },
  "gosport": {
   "name": "Gosport",
   "las": [
    "Gosport"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 445.1319,
     "population_thousands": 78.646,
     "per_capita_t_co2e": 5.6599,
     "sectors_kt_co2e": {
      "Agriculture": 2.5165,
      "Commercial": 68.3983,
      "Domestic": 177.442,
      "Industry": 44.3702,
      "LULUCF": 2.1373,
      "Public Sector": 30.8867,
      "Transport": 89.0481,
      "Waste": 30.3328
     },
     "gases_kt_co2e": {
      "CO2": 399.0325,
      "CH4": 42.3021,
      "N2O": 3.7972
     },
     "fuels_kt_co2e": {
      "Electricity": 180.4269,
      "Gas": 121.9896,
      "Transport fuel": 89.0481,
      "Livestock, waste & land": 34.5767,
      "Other fuels": 18.2476,
      "Large industrial sites": 0.8429
     },
     "gwp20": {
      "total_kt_co2e": 529.7216,
      "per_capita_t_co2e": 6.7355,
      "sectors_kt_co2e": {
       "Agriculture": 5.5862,
       "Commercial": 72.5065,
       "Domestic": 189.3535,
       "Industry": 46.6835,
       "LULUCF": 2.2811,
       "Public Sector": 32.7223,
       "Transport": 90.4332,
       "Waste": 90.1553
      },
      "gases_kt_co2e": {
       "CO2": 399.0325,
       "CH4": 126.9063,
       "N2O": 3.7829
      },
      "fuels_kt_co2e": {
       "Electricity": 191.4508,
       "Gas": 129.5179,
       "Transport fuel": 90.4332,
       "Livestock, waste & land": 97.6074,
       "Other fuels": 19.8696,
       "Large industrial sites": 0.8429
      }
     }
    },
    "2006": {
     "total_kt_co2e": 444.6933,
     "population_thousands": 79.579,
     "per_capita_t_co2e": 5.5881,
     "sectors_kt_co2e": {
      "Agriculture": 2.2453,
      "Commercial": 69.0203,
      "Domestic": 179.3774,
      "Industry": 46.2354,
      "LULUCF": 2.0181,
      "Public Sector": 30.2618,
      "Transport": 85.8642,
      "Waste": 29.6708
     },
     "gases_kt_co2e": {
      "CO2": 400.1709,
      "CH4": 40.7588,
      "N2O": 3.7635
     },
     "fuels_kt_co2e": {
      "Electricity": 185.4058,
      "Gas": 120.6971,
      "Transport fuel": 85.8642,
      "Livestock, waste & land": 33.5423,
      "Other fuels": 18.3076,
      "Large industrial sites": 0.8761
     },
     "gwp20": {
      "total_kt_co2e": 526.1965,
      "per_capita_t_co2e": 6.6123,
      "sectors_kt_co2e": {
       "Agriculture": 4.9021,
       "Commercial": 72.8211,
       "Domestic": 190.7786,
       "Industry": 48.3712,
       "LULUCF": 2.1617,
       "Public Sector": 31.9504,
       "Transport": 87.1077,
       "Waste": 88.1037
      },
      "gases_kt_co2e": {
       "CO2": 400.1709,
       "CH4": 122.2765,
       "N2O": 3.7493
      },
      "fuels_kt_co2e": {
       "Electricity": 195.4416,
       "Gas": 128.1462,
       "Transport fuel": 87.1077,
       "Livestock, waste & land": 94.7708,
       "Other fuels": 19.8541,
       "Large industrial sites": 0.8762
      }
     }
    },
    "2007": {
     "total_kt_co2e": 422.7355,
     "population_thousands": 80.627,
     "per_capita_t_co2e": 5.2431,
     "sectors_kt_co2e": {
      "Agriculture": 2.493,
      "Commercial": 65.7215,
      "Domestic": 169.8586,
      "Industry": 45.1265,
      "LULUCF": 1.8427,
      "Public Sector": 28.6203,
      "Transport": 85.5589,
      "Waste": 23.514
     },
     "gases_kt_co2e": {
      "CO2": 385.6498,
      "CH4": 34.013,
      "N2O": 3.0727
     },
     "fuels_kt_co2e": {
      "Electricity": 178.2849,
      "Gas": 111.9767,
      "Transport fuel": 85.5589,
      "Livestock, waste & land": 27.5525,
      "Other fuels": 19.2343,
      "Large industrial sites": 0.1282
     },
     "gwp20": {
      "total_kt_co2e": 490.75,
      "per_capita_t_co2e": 6.0867,
      "sectors_kt_co2e": {
       "Agriculture": 5.6703,
       "Commercial": 69.2015,
       "Domestic": 180.3499,
       "Industry": 47.0562,
       "LULUCF": 1.9867,
       "Public Sector": 30.1669,
       "Transport": 86.7806,
       "Waste": 69.5379
      },
      "gases_kt_co2e": {
       "CO2": 385.6498,
       "CH4": 102.039,
       "N2O": 3.0611
      },
      "fuels_kt_co2e": {
       "Electricity": 187.5047,
       "Gas": 118.7513,
       "Transport fuel": 86.7806,
       "Livestock, waste & land": 76.8936,
       "Other fuels": 20.6896,
       "Large industrial sites": 0.1301
      }
     }
    },
    "2008": {
     "total_kt_co2e": 416.4257,
     "population_thousands": 81.73,
     "per_capita_t_co2e": 5.0951,
     "sectors_kt_co2e": {
      "Agriculture": 2.4161,
      "Commercial": 65.6132,
      "Domestic": 172.1106,
      "Industry": 42.2488,
      "LULUCF": 1.7262,
      "Public Sector": 28.5376,
      "Transport": 80.0058,
      "Waste": 23.7674
     },
     "gases_kt_co2e": {
      "CO2": 379.6081,
      "CH4": 33.9403,
      "N2O": 2.8774
     },
     "fuels_kt_co2e": {
      "Electricity": 177.6595,
      "Gas": 114.3524,
      "Transport fuel": 80.0058,
      "Livestock, waste & land": 27.5781,
      "Other fuels": 16.7023,
      "Large industrial sites": 0.1277
     },
     "gwp20": {
      "total_kt_co2e": 484.2954,
      "per_capita_t_co2e": 5.9256,
      "sectors_kt_co2e": {
       "Agriculture": 5.3932,
       "Commercial": 69.0523,
       "Domestic": 182.4077,
       "Industry": 44.1649,
       "LULUCF": 1.8693,
       "Public Sector": 30.0505,
       "Transport": 81.0465,
       "Waste": 70.311
      },
      "gases_kt_co2e": {
       "CO2": 379.6081,
       "CH4": 101.8209,
       "N2O": 2.8665
      },
      "fuels_kt_co2e": {
       "Electricity": 186.9408,
       "Gas": 120.8044,
       "Transport fuel": 81.0465,
       "Livestock, waste & land": 77.2379,
       "Other fuels": 18.1365,
       "Large industrial sites": 0.1295
      }
     }
    },
    "2009": {
     "total_kt_co2e": 358.3386,
     "population_thousands": 81.961,
     "per_capita_t_co2e": 4.3721,
     "sectors_kt_co2e": {
      "Agriculture": 2.3716,
      "Commercial": 53.1364,
      "Domestic": 155.8956,
      "Industry": 35.3447,
      "LULUCF": 1.6336,
      "Public Sector": 22.7192,
      "Transport": 77.7752,
      "Waste": 9.4623
     },
     "gases_kt_co2e": {
      "CO2": 336.5879,
      "CH4": 19.0373,
      "N2O": 2.7134
     },
     "fuels_kt_co2e": {
      "Electricity": 153.2607,
      "Gas": 98.7447,
      "Transport fuel": 77.7752,
      "Livestock, waste & land": 13.1551,
      "Other fuels": 15.2747,
      "Large industrial sites": 0.1282
     },
     "gwp20": {
      "total_kt_co2e": 396.403,
      "per_capita_t_co2e": 4.8365,
      "sectors_kt_co2e": {
       "Agriculture": 5.3329,
       "Commercial": 56.1626,
       "Domestic": 165.9011,
       "Industry": 37.0753,
       "LULUCF": 1.7759,
       "Public Sector": 24.0198,
       "Transport": 78.8205,
       "Waste": 27.3149
      },
      "gases_kt_co2e": {
       "CO2": 336.5879,
       "CH4": 57.1119,
       "N2O": 2.7032
      },
      "fuels_kt_co2e": {
       "Electricity": 162.1795,
       "Gas": 104.4527,
       "Transport fuel": 78.8205,
       "Livestock, waste & land": 34.107,
       "Other fuels": 16.7131,
       "Large industrial sites": 0.1301
      }
     }
    },
    "2010": {
     "total_kt_co2e": 368.2512,
     "population_thousands": 82.307,
     "per_capita_t_co2e": 4.4741,
     "sectors_kt_co2e": {
      "Agriculture": 2.4581,
      "Commercial": 53.757,
      "Domestic": 165.2697,
      "Industry": 37.9975,
      "LULUCF": 1.6089,
      "Public Sector": 23.2192,
      "Transport": 75.481,
      "Waste": 8.4598
     },
     "gases_kt_co2e": {
      "CO2": 347.4899,
      "CH4": 18.0017,
      "N2O": 2.7596
     },
     "fuels_kt_co2e": {
      "Electricity": 154.8391,
      "Gas": 107.6617,
      "Transport fuel": 75.481,
      "Livestock, waste & land": 12.2269,
      "Other fuels": 17.9142,
      "Large industrial sites": 0.1283
     },
     "gwp20": {
      "total_kt_co2e": 404.2442,
      "per_capita_t_co2e": 4.9114,
      "sectors_kt_co2e": {
       "Agriculture": 5.6326,
       "Commercial": 56.6363,
       "Domestic": 175.5284,
       "Industry": 39.6608,
       "LULUCF": 1.7516,
       "Public Sector": 24.4879,
       "Transport": 76.395,
       "Waste": 24.1516
      },
      "gases_kt_co2e": {
       "CO2": 347.4899,
       "CH4": 54.005,
       "N2O": 2.7492
      },
      "fuels_kt_co2e": {
       "Electricity": 163.1445,
       "Gas": 113.8363,
       "Transport fuel": 76.395,
       "Livestock, waste & land": 31.2317,
       "Other fuels": 19.5064,
       "Large industrial sites": 0.1302
      }
     }
    },
    "2011": {
     "total_kt_co2e": 336.7146,
     "population_thousands": 82.669,
     "per_capita_t_co2e": 4.073,
     "sectors_kt_co2e": {
      "Agriculture": 2.4463,
      "Commercial": 48.2275,
      "Domestic": 145.3335,
      "Industry": 35.2766,
      "LULUCF": 1.5097,
      "Public Sector": 20.6251,
      "Transport": 73.7723,
      "Waste": 9.5236
     },
     "gases_kt_co2e": {
      "CO2": 315.3671,
      "CH4": 18.4673,
      "N2O": 2.8801
     },
     "fuels_kt_co2e": {
      "Electricity": 144.1643,
      "Gas": 88.4204,
      "Transport fuel": 73.7723,
      "Livestock, waste & land": 13.234,
      "Other fuels": 16.9955,
      "Large industrial sites": 0.128
     },
     "gwp20": {
      "total_kt_co2e": 373.6382,
      "per_capita_t_co2e": 4.5197,
      "sectors_kt_co2e": {
       "Agriculture": 5.637,
       "Commercial": 50.9122,
       "Domestic": 154.8586,
       "Industry": 36.848,
       "LULUCF": 1.6523,
       "Public Sector": 21.8049,
       "Transport": 74.76,
       "Waste": 27.1652
      },
      "gases_kt_co2e": {
       "CO2": 315.3671,
       "CH4": 55.402,
       "N2O": 2.8692
      },
      "fuels_kt_co2e": {
       "Electricity": 152.0064,
       "Gas": 94.0189,
       "Transport fuel": 74.76,
       "Livestock, waste & land": 34.2052,
       "Other fuels": 18.5179,
       "Large industrial sites": 0.13
      }
     }
    },
    "2012": {
     "total_kt_co2e": 357.5119,
     "population_thousands": 83.063,
     "per_capita_t_co2e": 4.3041,
     "sectors_kt_co2e": {
      "Agriculture": 2.4959,
      "Commercial": 52.1008,
      "Domestic": 156.2251,
      "Industry": 39.1168,
      "LULUCF": 1.4316,
      "Public Sector": 21.9042,
      "Transport": 72.7943,
      "Waste": 11.4432
     },
     "gases_kt_co2e": {
      "CO2": 333.7594,
      "CH4": 20.5062,
      "N2O": 3.2462
     },
     "fuels_kt_co2e": {
      "Electricity": 155.8994,
      "Gas": 95.1868,
      "Transport fuel": 72.7943,
      "Livestock, waste & land": 15.0927,
      "Other fuels": 18.412,
      "Large industrial sites": 0.1268
     },
     "gwp20": {
      "total_kt_co2e": 398.5121,
      "per_capita_t_co2e": 4.7977,
      "sectors_kt_co2e": {
       "Agriculture": 5.7354,
       "Commercial": 54.7373,
       "Domestic": 166.233,
       "Industry": 40.5899,
       "LULUCF": 1.574,
       "Public Sector": 23.1008,
       "Transport": 73.6469,
       "Waste": 32.8948
      },
      "gases_kt_co2e": {
       "CO2": 333.7594,
       "CH4": 61.5187,
       "N2O": 3.234
      },
      "fuels_kt_co2e": {
       "Electricity": 163.0951,
       "Gas": 101.8286,
       "Transport fuel": 73.6469,
       "Livestock, waste & land": 39.9223,
       "Other fuels": 19.8907,
       "Large industrial sites": 0.1286
      }
     }
    },
    "2013": {
     "total_kt_co2e": 346.9787,
     "population_thousands": 83.015,
     "per_capita_t_co2e": 4.1797,
     "sectors_kt_co2e": {
      "Agriculture": 2.3651,
      "Commercial": 52.16,
      "Domestic": 149.1734,
      "Industry": 39.4394,
      "LULUCF": 1.3055,
      "Public Sector": 22.8667,
      "Transport": 71.1744,
      "Waste": 8.4942
     },
     "gases_kt_co2e": {
      "CO2": 327.1203,
      "CH4": 16.6282,
      "N2O": 3.2303
     },
     "fuels_kt_co2e": {
      "Electricity": 143.2638,
      "Gas": 100.6587,
      "Transport fuel": 71.1744,
      "Livestock, waste & land": 11.9064,
      "Other fuels": 19.8488,
      "Large industrial sites": 0.1266
     },
     "gwp20": {
      "total_kt_co2e": 380.223,
      "per_capita_t_co2e": 4.5802,
      "sectors_kt_co2e": {
       "Agriculture": 5.5246,
       "Commercial": 54.4749,
       "Domestic": 157.9008,
       "Industry": 40.9298,
       "LULUCF": 1.4468,
       "Public Sector": 24.0003,
       "Transport": 71.9897,
       "Waste": 23.9561
      },
      "gases_kt_co2e": {
       "CO2": 327.1203,
       "CH4": 49.8847,
       "N2O": 3.2181
      },
      "fuels_kt_co2e": {
       "Electricity": 148.7337,
       "Gas": 107.0566,
       "Transport fuel": 71.9897,
       "Livestock, waste & land": 30.6654,
       "Other fuels": 21.6491,
       "Large industrial sites": 0.1285
      }
     }
    },
    "2014": {
     "total_kt_co2e": 309.6857,
     "population_thousands": 83.569,
     "per_capita_t_co2e": 3.7057,
     "sectors_kt_co2e": {
      "Agriculture": 2.1234,
      "Commercial": 43.6993,
      "Domestic": 127.2438,
      "Industry": 35.5986,
      "LULUCF": 1.2738,
      "Public Sector": 18.8481,
      "Transport": 71.8472,
      "Waste": 9.0515
     },
     "gases_kt_co2e": {
      "CO2": 289.8397,
      "CH4": 16.5842,
      "N2O": 3.2617
     },
     "fuels_kt_co2e": {
      "Electricity": 121.89,
      "Gas": 83.0191,
      "Transport fuel": 71.8472,
      "Livestock, waste & land": 12.2581,
      "Other fuels": 20.5447,
      "Large industrial sites": 0.1264
     },
     "gwp20": {
      "total_kt_co2e": 342.8418,
      "per_capita_t_co2e": 4.1025,
      "sectors_kt_co2e": {
       "Agriculture": 4.9923,
       "Commercial": 45.8921,
       "Domestic": 135.4394,
       "Industry": 37.141,
       "LULUCF": 1.4153,
       "Public Sector": 19.8796,
       "Transport": 72.6358,
       "Waste": 25.4463
      },
      "gases_kt_co2e": {
       "CO2": 289.8397,
       "CH4": 49.7527,
       "N2O": 3.2494
      },
      "fuels_kt_co2e": {
       "Electricity": 127.4944,
       "Gas": 88.5983,
       "Transport fuel": 72.6358,
       "Livestock, waste & land": 31.6605,
       "Other fuels": 22.3245,
       "Large industrial sites": 0.1283
      }
     }
    },
    "2015": {
     "total_kt_co2e": 292.8426,
     "population_thousands": 83.834,
     "per_capita_t_co2e": 3.4931,
     "sectors_kt_co2e": {
      "Agriculture": 2.1222,
      "Commercial": 38.7792,
      "Domestic": 121.7863,
      "Industry": 31.5759,
      "LULUCF": 1.1545,
      "Public Sector": 16.659,
      "Transport": 71.1304,
      "Waste": 9.6351
     },
     "gases_kt_co2e": {
      "CO2": 272.7482,
      "CH4": 16.861,
      "N2O": 3.2334
     },
     "fuels_kt_co2e": {
      "Electricity": 104.8848,
      "Gas": 85.2388,
      "Transport fuel": 71.1304,
      "Livestock, waste & land": 12.6754,
      "Other fuels": 18.7865,
      "Large industrial sites": 0.1268
     },
     "gwp20": {
      "total_kt_co2e": 326.5524,
      "per_capita_t_co2e": 3.8952,
      "sectors_kt_co2e": {
       "Agriculture": 4.9107,
       "Commercial": 40.7979,
       "Domestic": 129.8418,
       "Industry": 33.0436,
       "LULUCF": 1.2953,
       "Public Sector": 17.5846,
       "Transport": 71.8879,
       "Waste": 27.1906
      },
      "gases_kt_co2e": {
       "CO2": 272.7482,
       "CH4": 50.583,
       "N2O": 3.2212
      },
      "fuels_kt_co2e": {
       "Electricity": 110.0272,
       "Gas": 90.7359,
       "Transport fuel": 71.8879,
       "Livestock, waste & land": 33.1568,
       "Other fuels": 20.616,
       "Large industrial sites": 0.1286
      }
     }
    },
    "2016": {
     "total_kt_co2e": 273.1764,
     "population_thousands": 84.476,
     "per_capita_t_co2e": 3.2338,
     "sectors_kt_co2e": {
      "Agriculture": 2.0169,
      "Commercial": 34.406,
      "Domestic": 113.4524,
      "Industry": 28.3648,
      "LULUCF": 1.1707,
      "Public Sector": 13.145,
      "Transport": 73.2487,
      "Waste": 7.3719
     },
     "gases_kt_co2e": {
      "CO2": 256.3563,
      "CH4": 13.711,
      "N2O": 3.109
     },
     "fuels_kt_co2e": {
      "Electricity": 84.2452,
      "Gas": 86.8193,
      "Transport fuel": 73.2487,
      "Livestock, waste & land": 10.349,
      "Other fuels": 18.3877,
      "Large industrial sites": 0.1264
     },
     "gwp20": {
      "total_kt_co2e": 300.5865,
      "per_capita_t_co2e": 3.5582,
      "sectors_kt_co2e": {
       "Agriculture": 4.6868,
       "Commercial": 36.1946,
       "Domestic": 120.5902,
       "Industry": 29.6245,
       "LULUCF": 1.3122,
       "Public Sector": 13.8372,
       "Transport": 74.0134,
       "Waste": 20.3276
      },
      "gases_kt_co2e": {
       "CO2": 256.3563,
       "CH4": 41.1331,
       "N2O": 3.0973
      },
      "fuels_kt_co2e": {
       "Electricity": 88.4485,
       "Gas": 91.7512,
       "Transport fuel": 74.0134,
       "Livestock, waste & land": 26.1133,
       "Other fuels": 20.1319,
       "Large industrial sites": 0.1282
      }
     }
    },
    "2017": {
     "total_kt_co2e": 260.0575,
     "population_thousands": 84.246,
     "per_capita_t_co2e": 3.0869,
     "sectors_kt_co2e": {
      "Agriculture": 2.0832,
      "Commercial": 25.8022,
      "Domestic": 106.4959,
      "Industry": 27.991,
      "LULUCF": 1.1661,
      "Public Sector": 15.4296,
      "Transport": 72.7889,
      "Waste": 8.3006
     },
     "gases_kt_co2e": {
      "CO2": 242.6755,
      "CH4": 14.2528,
      "N2O": 3.1294
     },
     "fuels_kt_co2e": {
      "Electricity": 73.9745,
      "Gas": 85.372,
      "Transport fuel": 72.7889,
      "Livestock, waste & land": 11.3582,
      "Other fuels": 16.4376,
      "Large industrial sites": 0.1265
     },
     "gwp20": {
      "total_kt_co2e": 288.5515,
      "per_capita_t_co2e": 3.4251,
      "sectors_kt_co2e": {
       "Agriculture": 4.8665,
       "Commercial": 27.1877,
       "Domestic": 113.0644,
       "Industry": 29.3089,
       "LULUCF": 1.3062,
       "Public Sector": 16.2571,
       "Transport": 73.5978,
       "Waste": 22.9629
      },
      "gases_kt_co2e": {
       "CO2": 242.6755,
       "CH4": 42.7583,
       "N2O": 3.1176
      },
      "fuels_kt_co2e": {
       "Electricity": 77.828,
       "Gas": 89.9068,
       "Transport fuel": 73.5978,
       "Livestock, waste & land": 28.9408,
       "Other fuels": 18.1496,
       "Large industrial sites": 0.1284
      }
     }
    },
    "2018": {
     "total_kt_co2e": 244.4308,
     "population_thousands": 83.7,
     "per_capita_t_co2e": 2.9203,
     "sectors_kt_co2e": {
      "Agriculture": 2.0999,
      "Commercial": 31.3977,
      "Domestic": 102.454,
      "Industry": 18.0959,
      "LULUCF": 1.1673,
      "Public Sector": 10.9468,
      "Transport": 69.9904,
      "Waste": 8.2788
     },
     "gases_kt_co2e": {
      "CO2": 227.2574,
      "CH4": 14.0813,
      "N2O": 3.0922
     },
     "fuels_kt_co2e": {
      "Electricity": 66.4466,
      "Gas": 83.8866,
      "Transport fuel": 69.9904,
      "Livestock, waste & land": 11.3766,
      "Other fuels": 12.6042,
      "Large industrial sites": 0.1265
     },
     "gwp20": {
      "total_kt_co2e": 272.5819,
      "per_capita_t_co2e": 3.2567,
      "sectors_kt_co2e": {
       "Agriculture": 4.9444,
       "Commercial": 33.0679,
       "Domestic": 108.9227,
       "Industry": 19.0455,
       "LULUCF": 1.3075,
       "Public Sector": 11.5155,
       "Transport": 70.8313,
       "Waste": 22.9471
      },
      "gases_kt_co2e": {
       "CO2": 227.2574,
       "CH4": 42.244,
       "N2O": 3.0806
      },
      "fuels_kt_co2e": {
       "Electricity": 70.0188,
       "Gas": 88.271,
       "Transport fuel": 70.8313,
       "Livestock, waste & land": 29.0259,
       "Other fuels": 14.3064,
       "Large industrial sites": 0.1285
      }
     }
    },
    "2019": {
     "total_kt_co2e": 228.6433,
     "population_thousands": 83.022,
     "per_capita_t_co2e": 2.754,
     "sectors_kt_co2e": {
      "Agriculture": 1.88,
      "Commercial": 26.6426,
      "Domestic": 97.0714,
      "Industry": 18.3956,
      "LULUCF": 1.1424,
      "Public Sector": 9.9,
      "Transport": 68.0015,
      "Waste": 5.6098
     },
     "gases_kt_co2e": {
      "CO2": 214.4923,
      "CH4": 11.1402,
      "N2O": 3.0107
     },
     "fuels_kt_co2e": {
      "Electricity": 58.6337,
      "Gas": 80.1817,
      "Transport fuel": 68.0015,
      "Livestock, waste & land": 8.4639,
      "Other fuels": 13.2358,
      "Large industrial sites": 0.1267
     },
     "gwp20": {
      "total_kt_co2e": 250.9122,
      "per_capita_t_co2e": 3.0222,
      "sectors_kt_co2e": {
       "Agriculture": 4.3524,
       "Commercial": 28.1712,
       "Domestic": 103.5321,
       "Industry": 19.3779,
       "LULUCF": 1.2819,
       "Public Sector": 10.4468,
       "Transport": 68.7721,
       "Waste": 14.9778
      },
      "gases_kt_co2e": {
       "CO2": 214.4923,
       "CH4": 33.4207,
       "N2O": 2.9993
      },
      "fuels_kt_co2e": {
       "Electricity": 62.1769,
       "Gas": 84.3765,
       "Transport fuel": 68.7721,
       "Livestock, waste & land": 20.4403,
       "Other fuels": 15.0178,
       "Large industrial sites": 0.1286
      }
     }
    },
    "2020": {
     "total_kt_co2e": 209.2833,
     "population_thousands": 82.588,
     "per_capita_t_co2e": 2.5341,
     "sectors_kt_co2e": {
      "Agriculture": 1.6851,
      "Commercial": 24.3167,
      "Domestic": 95.4529,
      "Industry": 15.5331,
      "LULUCF": 1.1771,
      "Public Sector": 9.0092,
      "Transport": 57.683,
      "Waste": 4.4262
     },
     "gases_kt_co2e": {
      "CO2": 197.012,
      "CH4": 9.4546,
      "N2O": 2.8169
     },
     "fuels_kt_co2e": {
      "Electricity": 50.5204,
      "Gas": 80.6523,
      "Transport fuel": 57.683,
      "Livestock, waste & land": 7.1218,
      "Other fuels": 13.1782,
      "Large industrial sites": 0.1279
     },
     "gwp20": {
      "total_kt_co2e": 228.1821,
      "per_capita_t_co2e": 2.7629,
      "sectors_kt_co2e": {
       "Agriculture": 3.8954,
       "Commercial": 25.6729,
       "Domestic": 101.6917,
       "Industry": 16.359,
       "LULUCF": 1.3154,
       "Public Sector": 9.4934,
       "Transport": 58.3163,
       "Waste": 11.438
      },
      "gases_kt_co2e": {
       "CO2": 197.012,
       "CH4": 28.3638,
       "N2O": 2.8062
      },
      "fuels_kt_co2e": {
       "Electricity": 53.6442,
       "Gas": 84.6437,
       "Transport fuel": 58.3163,
       "Livestock, waste & land": 16.4782,
       "Other fuels": 14.9699,
       "Large industrial sites": 0.1298
      }
     }
    },
    "2021": {
     "total_kt_co2e": 215.7588,
     "population_thousands": 82.169,
     "per_capita_t_co2e": 2.6258,
     "sectors_kt_co2e": {
      "Agriculture": 2.3207,
      "Commercial": 27.4878,
      "Domestic": 95.354,
      "Industry": 15.6985,
      "LULUCF": 1.1971,
      "Public Sector": 10.5263,
      "Transport": 58.2583,
      "Waste": 4.9161
     },
     "gases_kt_co2e": {
      "CO2": 202.6714,
      "CH4": 10.1014,
      "N2O": 2.9859
     },
     "fuels_kt_co2e": {
      "Electricity": 53.7794,
      "Gas": 82.0529,
      "Transport fuel": 58.2583,
      "Livestock, waste & land": 8.2505,
      "Other fuels": 13.2909,
      "Large industrial sites": 0.1266
     },
     "gwp20": {
      "total_kt_co2e": 235.9502,
      "per_capita_t_co2e": 2.8715,
      "sectors_kt_co2e": {
       "Agriculture": 5.4539,
       "Commercial": 28.9057,
       "Domestic": 101.1642,
       "Industry": 16.4362,
       "LULUCF": 1.3368,
       "Public Sector": 11.0487,
       "Transport": 58.7904,
       "Waste": 12.8143
      },
      "gases_kt_co2e": {
       "CO2": 202.6714,
       "CH4": 30.3042,
       "N2O": 2.9746
      },
      "fuels_kt_co2e": {
       "Electricity": 56.8603,
       "Gas": 85.6831,
       "Transport fuel": 58.7904,
       "Livestock, waste & land": 19.4195,
       "Other fuels": 15.0686,
       "Large industrial sites": 0.1283
      }
     }
    },
    "2022": {
     "total_kt_co2e": 197.5241,
     "population_thousands": 82.39,
     "per_capita_t_co2e": 2.3974,
     "sectors_kt_co2e": {
      "Agriculture": 2.366,
      "Commercial": 25.7226,
      "Domestic": 81.9464,
      "Industry": 14.7704,
      "LULUCF": 1.2736,
      "Public Sector": 9.7863,
      "Transport": 56.1713,
      "Waste": 5.4875
     },
     "gases_kt_co2e": {
      "CO2": 184.3327,
      "CH4": 10.3842,
      "N2O": 2.8072
     },
     "fuels_kt_co2e": {
      "Electricity": 49.9181,
      "Gas": 69.6508,
      "Transport fuel": 56.1713,
      "Livestock, waste & land": 8.9529,
      "Other fuels": 12.7054,
      "Large industrial sites": 0.1255
     },
     "gwp20": {
      "total_kt_co2e": 218.2819,
      "per_capita_t_co2e": 2.6494,
      "sectors_kt_co2e": {
       "Agriculture": 5.6039,
       "Commercial": 27.0655,
       "Domestic": 87.2196,
       "Industry": 15.459,
       "LULUCF": 1.4143,
       "Public Sector": 10.2845,
       "Transport": 56.6309,
       "Waste": 14.6042
      },
      "gases_kt_co2e": {
       "CO2": 184.3327,
       "CH4": 31.1525,
       "N2O": 2.7966
      },
      "fuels_kt_co2e": {
       "Electricity": 52.7582,
       "Gas": 72.8565,
       "Transport fuel": 56.6309,
       "Livestock, waste & land": 21.4457,
       "Other fuels": 14.4633,
       "Large industrial sites": 0.1271
      }
     }
    },
    "2023": {
     "total_kt_co2e": 184.4614,
     "population_thousands": 82.742,
     "per_capita_t_co2e": 2.2294,
     "sectors_kt_co2e": {
      "Agriculture": 1.3947,
      "Commercial": 22.9132,
      "Domestic": 75.4483,
      "Industry": 13.3459,
      "LULUCF": 1.2601,
      "Public Sector": 7.7981,
      "Transport": 55.0366,
      "Waste": 7.2645
     },
     "gases_kt_co2e": {
      "CO2": 170.9457,
      "CH4": 10.9591,
      "N2O": 2.5565
     },
     "fuels_kt_co2e": {
      "Electricity": 42.4895,
      "Gas": 65.2333,
      "Transport fuel": 55.0366,
      "Livestock, waste & land": 9.7145,
      "Other fuels": 11.8619,
      "Large industrial sites": 0.1254
     },
     "gwp20": {
      "total_kt_co2e": 206.3699,
      "per_capita_t_co2e": 2.4941,
      "sectors_kt_co2e": {
       "Agriculture": 3.1165,
       "Commercial": 24.1179,
       "Domestic": 80.2556,
       "Industry": 13.9751,
       "LULUCF": 1.3993,
       "Public Sector": 8.2022,
       "Transport": 55.4832,
       "Waste": 19.8201
      },
      "gases_kt_co2e": {
       "CO2": 170.9457,
       "CH4": 32.8773,
       "N2O": 2.5469
      },
      "fuels_kt_co2e": {
       "Electricity": 45.0179,
       "Gas": 68.1891,
       "Transport fuel": 55.4832,
       "Livestock, waste & land": 24.1285,
       "Other fuels": 13.4243,
       "Large industrial sites": 0.1269
      }
     }
    },
    "2024": {
     "total_kt_co2e": 177.9353,
     "population_thousands": 82.921,
     "per_capita_t_co2e": 2.1458,
     "sectors_kt_co2e": {
      "Agriculture": 1.2915,
      "Commercial": 21.2739,
      "Domestic": 74.3808,
      "Industry": 12.1128,
      "LULUCF": 1.2882,
      "Public Sector": 7.1109,
      "Transport": 54.1468,
      "Waste": 6.3304
     },
     "gases_kt_co2e": {
      "CO2": 165.4888,
      "CH4": 9.837,
      "N2O": 2.6096
     },
     "fuels_kt_co2e": {
      "Electricity": 35.1253,
      "Gas": 68.5027,
      "Transport fuel": 54.1468,
      "Livestock, waste & land": 8.6892,
      "Other fuels": 11.3466,
      "Large industrial sites": 0.1248
     },
     "gwp20": {
      "total_kt_co2e": 197.5995,
      "per_capita_t_co2e": 2.383,
      "sectors_kt_co2e": {
       "Agriculture": 2.8251,
       "Commercial": 22.441,
       "Domestic": 79.1873,
       "Industry": 12.7641,
       "LULUCF": 1.4274,
       "Public Sector": 7.5007,
       "Transport": 54.5748,
       "Waste": 16.8791
      },
      "gases_kt_co2e": {
       "CO2": 165.4888,
       "CH4": 29.511,
       "N2O": 2.5997
      },
      "fuels_kt_co2e": {
       "Electricity": 37.4545,
       "Gas": 71.5542,
       "Transport fuel": 54.5748,
       "Livestock, waste & land": 20.9075,
       "Other fuels": 12.9822,
       "Large industrial sites": 0.1263
      }
     }
    }
   }
  },
  "havant": {
   "name": "Havant",
   "las": [
    "Havant"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 778.0708,
     "population_thousands": 117.542,
     "per_capita_t_co2e": 6.6195,
     "sectors_kt_co2e": {
      "Agriculture": 6.5261,
      "Commercial": 100.5044,
      "Domestic": 294.5237,
      "Industry": 81.8556,
      "LULUCF": 1.4755,
      "Public Sector": 30.016,
      "Transport": 198.313,
      "Waste": 64.8565
     },
     "gases_kt_co2e": {
      "CO2": 688.742,
      "CH4": 69.8189,
      "N2O": 19.5099
     },
     "fuels_kt_co2e": {
      "Electricity": 265.8578,
      "Gas": 190.1012,
      "Transport fuel": 198.313,
      "Livestock, waste & land": 70.6181,
      "Other fuels": 53.1806,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 917.6348,
      "per_capita_t_co2e": 7.8069,
      "sectors_kt_co2e": {
       "Agriculture": 11.9591,
       "Commercial": 106.5014,
       "Domestic": 314.3088,
       "Industry": 85.4786,
       "LULUCF": 1.4832,
       "Public Sector": 31.7087,
       "Transport": 201.2305,
       "Waste": 164.9645
      },
      "gases_kt_co2e": {
       "CO2": 688.742,
       "CH4": 209.4566,
       "N2O": 19.4363
      },
      "fuels_kt_co2e": {
       "Electricity": 282.1014,
       "Gas": 201.8328,
       "Transport fuel": 201.2305,
       "Livestock, waste & land": 176.0894,
       "Other fuels": 56.3807,
       "Large industrial sites": 0.0
      }
     }
    },
    "2006": {
     "total_kt_co2e": 775.4081,
     "population_thousands": 117.824,
     "per_capita_t_co2e": 6.5811,
     "sectors_kt_co2e": {
      "Agriculture": 6.9633,
      "Commercial": 104.7153,
      "Domestic": 290.2862,
      "Industry": 83.6356,
      "LULUCF": 1.2257,
      "Public Sector": 29.4774,
      "Transport": 194.5986,
      "Waste": 64.506
     },
     "gases_kt_co2e": {
      "CO2": 687.1226,
      "CH4": 68.5942,
      "N2O": 19.6914
     },
     "fuels_kt_co2e": {
      "Electricity": 276.0784,
      "Gas": 182.959,
      "Transport fuel": 194.5986,
      "Livestock, waste & land": 70.4364,
      "Other fuels": 51.3357,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 912.5222,
      "per_capita_t_co2e": 7.7448,
      "sectors_kt_co2e": {
       "Agriculture": 12.8747,
       "Commercial": 110.3705,
       "Domestic": 308.8625,
       "Industry": 87.0241,
       "LULUCF": 1.2323,
       "Public Sector": 31.053,
       "Transport": 197.2753,
       "Waste": 163.8298
      },
      "gases_kt_co2e": {
       "CO2": 687.1226,
       "CH4": 205.7826,
       "N2O": 19.6171
      },
      "fuels_kt_co2e": {
       "Electricity": 291.022,
       "Gas": 194.2508,
       "Transport fuel": 197.2753,
       "Livestock, waste & land": 175.6058,
       "Other fuels": 54.3684,
       "Large industrial sites": 0.0
      }
     }
    },
    "2007": {
     "total_kt_co2e": 747.1782,
     "population_thousands": 118.282,
     "per_capita_t_co2e": 6.3169,
     "sectors_kt_co2e": {
      "Agriculture": 6.2514,
      "Commercial": 102.4896,
      "Domestic": 275.8854,
      "Industry": 82.8685,
      "LULUCF": 1.0741,
      "Public Sector": 29.0727,
      "Transport": 194.2676,
      "Waste": 55.2689
     },
     "gases_kt_co2e": {
      "CO2": 669.9462,
      "CH4": 57.9819,
      "N2O": 19.2501
     },
     "fuels_kt_co2e": {
      "Electricity": 267.3311,
      "Gas": 173.7969,
      "Transport fuel": 194.2676,
      "Livestock, waste & land": 60.4513,
      "Other fuels": 51.3311,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 863.0693,
      "per_capita_t_co2e": 7.2967,
      "sectors_kt_co2e": {
       "Agriculture": 11.6447,
       "Commercial": 107.804,
       "Domestic": 293.0817,
       "Industry": 85.9916,
       "LULUCF": 1.0819,
       "Public Sector": 30.5914,
       "Transport": 196.8817,
       "Waste": 135.9923
      },
      "gases_kt_co2e": {
       "CO2": 669.9462,
       "CH4": 173.9457,
       "N2O": 19.1774
      },
      "fuels_kt_co2e": {
       "Electricity": 281.1559,
       "Gas": 184.3117,
       "Transport fuel": 196.8817,
       "Livestock, waste & land": 146.5074,
       "Other fuels": 54.2126,
       "Large industrial sites": 0.0
      }
     }
    },
    "2008": {
     "total_kt_co2e": 727.1558,
     "population_thousands": 119.039,
     "per_capita_t_co2e": 6.1086,
     "sectors_kt_co2e": {
      "Agriculture": 5.9478,
      "Commercial": 99.191,
      "Domestic": 277.7426,
      "Industry": 75.7492,
      "LULUCF": 0.9612,
      "Public Sector": 28.2884,
      "Transport": 185.0565,
      "Waste": 54.2191
     },
     "gases_kt_co2e": {
      "CO2": 652.3051,
      "CH4": 56.2467,
      "N2O": 18.6038
     },
     "fuels_kt_co2e": {
      "Electricity": 259.5254,
      "Gas": 178.0049,
      "Transport fuel": 185.0565,
      "Livestock, waste & land": 58.8505,
      "Other fuels": 45.7089,
      "Large industrial sites": 0.0095
     },
     "gwp20": {
      "total_kt_co2e": 839.5791,
      "per_capita_t_co2e": 7.053,
      "sectors_kt_co2e": {
       "Agriculture": 10.4965,
       "Commercial": 104.3288,
       "Domestic": 294.4786,
       "Industry": 78.8636,
       "LULUCF": 0.9666,
       "Public Sector": 29.747,
       "Transport": 187.3209,
       "Waste": 133.3771
      },
      "gases_kt_co2e": {
       "CO2": 652.3051,
       "CH4": 168.7401,
       "N2O": 18.5336
      },
      "fuels_kt_co2e": {
       "Electricity": 273.0835,
       "Gas": 188.0485,
       "Transport fuel": 187.3209,
       "Livestock, waste & land": 142.4955,
       "Other fuels": 48.6087,
       "Large industrial sites": 0.0217
      }
     }
    },
    "2009": {
     "total_kt_co2e": 644.8839,
     "population_thousands": 119.394,
     "per_capita_t_co2e": 5.4013,
     "sectors_kt_co2e": {
      "Agriculture": 5.7409,
      "Commercial": 82.8651,
      "Domestic": 250.85,
      "Industry": 66.3308,
      "LULUCF": 0.6293,
      "Public Sector": 24.358,
      "Transport": 180.2805,
      "Waste": 33.8293
     },
     "gases_kt_co2e": {
      "CO2": 591.2869,
      "CH4": 34.9515,
      "N2O": 18.6455
     },
     "fuels_kt_co2e": {
      "Electricity": 223.0032,
      "Gas": 160.5162,
      "Transport fuel": 180.2805,
      "Livestock, waste & land": 38.1308,
      "Other fuels": 42.942,
      "Large industrial sites": 0.0112
     },
     "gwp20": {
      "total_kt_co2e": 714.7166,
      "per_capita_t_co2e": 5.9862,
      "sectors_kt_co2e": {
       "Agriculture": 10.5108,
       "Commercial": 87.5675,
       "Domestic": 267.0231,
       "Industry": 69.3604,
       "LULUCF": 0.6324,
       "Public Sector": 25.7267,
       "Transport": 182.5911,
       "Waste": 71.3046
      },
      "gases_kt_co2e": {
       "CO2": 591.2869,
       "CH4": 104.8545,
       "N2O": 18.5751
      },
      "fuels_kt_co2e": {
       "Electricity": 235.9808,
       "Gas": 169.795,
       "Transport fuel": 182.5911,
       "Livestock, waste & land": 80.3151,
       "Other fuels": 46.009,
       "Large industrial sites": 0.0255
      }
     }
    },
    "2010": {
     "total_kt_co2e": 670.6344,
     "population_thousands": 120.105,
     "per_capita_t_co2e": 5.5837,
     "sectors_kt_co2e": {
      "Agriculture": 6.0695,
      "Commercial": 86.291,
      "Domestic": 268.2973,
      "Industry": 73.2366,
      "LULUCF": 0.5236,
      "Public Sector": 25.708,
      "Transport": 176.9977,
      "Waste": 33.5107
     },
     "gases_kt_co2e": {
      "CO2": 616.9414,
      "CH4": 34.3731,
      "N2O": 19.3199
     },
     "fuels_kt_co2e": {
      "Electricity": 230.978,
      "Gas": 176.0345,
      "Transport fuel": 176.9977,
      "Livestock, waste & land": 38.0142,
      "Other fuels": 48.5974,
      "Large industrial sites": 0.0125
     },
     "gwp20": {
      "total_kt_co2e": 739.3077,
      "per_capita_t_co2e": 6.1555,
      "sectors_kt_co2e": {
       "Agriculture": 11.2731,
       "Commercial": 90.877,
       "Domestic": 285.0458,
       "Industry": 76.2724,
       "LULUCF": 0.5285,
       "Public Sector": 27.1021,
       "Transport": 179.0337,
       "Waste": 69.1751
      },
      "gases_kt_co2e": {
       "CO2": 616.9414,
       "CH4": 103.1192,
       "N2O": 19.247
      },
      "fuels_kt_co2e": {
       "Electricity": 243.3674,
       "Gas": 186.1306,
       "Transport fuel": 179.0337,
       "Livestock, waste & land": 78.8244,
       "Other fuels": 51.9232,
       "Large industrial sites": 0.0283
      }
     }
    },
    "2011": {
     "total_kt_co2e": 618.0777,
     "population_thousands": 120.783,
     "per_capita_t_co2e": 5.1173,
     "sectors_kt_co2e": {
      "Agriculture": 5.6037,
      "Commercial": 77.1124,
      "Domestic": 235.5716,
      "Industry": 66.985,
      "LULUCF": 0.2969,
      "Public Sector": 22.4825,
      "Transport": 175.0732,
      "Waste": 34.9524
     },
     "gases_kt_co2e": {
      "CO2": 563.9366,
      "CH4": 34.9452,
      "N2O": 19.196
     },
     "fuels_kt_co2e": {
      "Electricity": 214.904,
      "Gas": 144.006,
      "Transport fuel": 175.0732,
      "Livestock, waste & land": 39.0377,
      "Other fuels": 45.0453,
      "Large industrial sites": 0.0115
     },
     "gwp20": {
      "total_kt_co2e": 687.8957,
      "per_capita_t_co2e": 5.6953,
      "sectors_kt_co2e": {
       "Agriculture": 10.4805,
       "Commercial": 81.3502,
       "Domestic": 251.1495,
       "Industry": 69.9179,
       "LULUCF": 0.3023,
       "Public Sector": 23.762,
       "Transport": 177.3055,
       "Waste": 73.6278
      },
      "gases_kt_co2e": {
       "CO2": 563.9366,
       "CH4": 104.8356,
       "N2O": 19.1236
      },
      "fuels_kt_co2e": {
       "Electricity": 226.5941,
       "Gas": 153.124,
       "Transport fuel": 177.3055,
       "Livestock, waste & land": 82.5373,
       "Other fuels": 48.3087,
       "Large industrial sites": 0.0261
      }
     }
    },
    "2012": {
     "total_kt_co2e": 650.4466,
     "population_thousands": 120.964,
     "per_capita_t_co2e": 5.3772,
     "sectors_kt_co2e": {
      "Agriculture": 5.7204,
      "Commercial": 82.4192,
      "Domestic": 254.1563,
      "Industry": 71.7144,
      "LULUCF": 0.1949,
      "Public Sector": 22.1482,
      "Transport": 177.4834,
      "Waste": 36.6098
     },
     "gases_kt_co2e": {
      "CO2": 594.0605,
      "CH4": 36.9341,
      "N2O": 19.4519
     },
     "fuels_kt_co2e": {
      "Electricity": 232.2831,
      "Gas": 153.1233,
      "Transport fuel": 177.4834,
      "Livestock, waste & land": 40.4609,
      "Other fuels": 47.085,
      "Large industrial sites": 0.0107
     },
     "gwp20": {
      "total_kt_co2e": 724.2414,
      "per_capita_t_co2e": 5.9872,
      "sectors_kt_co2e": {
       "Agriculture": 10.486,
       "Commercial": 86.4163,
       "Domestic": 270.7406,
       "Industry": 74.4712,
       "LULUCF": 0.1994,
       "Public Sector": 23.3621,
       "Transport": 179.4547,
       "Waste": 79.1111
      },
      "gases_kt_co2e": {
       "CO2": 594.0605,
       "CH4": 110.8023,
       "N2O": 19.3785
      },
      "fuels_kt_co2e": {
       "Electricity": 243.0045,
       "Gas": 163.8077,
       "Transport fuel": 179.4547,
       "Livestock, waste & land": 87.6759,
       "Other fuels": 50.2739,
       "Large industrial sites": 0.0245
      }
     }
    },
    "2013": {
     "total_kt_co2e": 627.7945,
     "population_thousands": 121.105,
     "per_capita_t_co2e": 5.1839,
     "sectors_kt_co2e": {
      "Agriculture": 5.6168,
      "Commercial": 77.0764,
      "Domestic": 245.9813,
      "Industry": 71.8716,
      "LULUCF": 0.0483,
      "Public Sector": 21.2975,
      "Transport": 173.4827,
      "Waste": 32.4199
     },
     "gases_kt_co2e": {
      "CO2": 577.4035,
      "CH4": 30.8867,
      "N2O": 19.5043
     },
     "fuels_kt_co2e": {
      "Electricity": 212.9708,
      "Gas": 155.1888,
      "Transport fuel": 173.4827,
      "Livestock, waste & land": 36.1179,
      "Other fuels": 50.0241,
      "Large industrial sites": 0.0101
     },
     "gwp20": {
      "total_kt_co2e": 689.4942,
      "per_capita_t_co2e": 5.6934,
      "sectors_kt_co2e": {
       "Agriculture": 10.3153,
       "Commercial": 80.2519,
       "Domestic": 260.6514,
       "Industry": 74.1514,
       "LULUCF": 0.0497,
       "Public Sector": 22.3634,
       "Transport": 175.3659,
       "Waste": 66.3452
      },
      "gases_kt_co2e": {
       "CO2": 577.4035,
       "CH4": 92.66,
       "N2O": 19.4307
      },
      "fuels_kt_co2e": {
       "Electricity": 221.1022,
       "Gas": 165.0526,
       "Transport fuel": 175.3659,
       "Livestock, waste & land": 74.6954,
       "Other fuels": 53.255,
       "Large industrial sites": 0.0232
      }
     }
    },
    "2014": {
     "total_kt_co2e": 572.0978,
     "population_thousands": 121.514,
     "per_capita_t_co2e": 4.7081,
     "sectors_kt_co2e": {
      "Agriculture": 5.3421,
      "Commercial": 67.5608,
      "Domestic": 211.034,
      "Industry": 62.1682,
      "LULUCF": 0.0572,
      "Public Sector": 18.8615,
      "Transport": 173.8123,
      "Waste": 33.2617
     },
     "gases_kt_co2e": {
      "CO2": 521.2225,
      "CH4": 31.2371,
      "N2O": 19.6381
     },
     "fuels_kt_co2e": {
      "Electricity": 183.5024,
      "Gas": 131.9191,
      "Transport fuel": 173.8123,
      "Livestock, waste & land": 37.0761,
      "Other fuels": 45.7778,
      "Large industrial sites": 0.0101
     },
     "gwp20": {
      "total_kt_co2e": 634.4978,
      "per_capita_t_co2e": 5.2216,
      "sectors_kt_co2e": {
       "Agriculture": 10.174,
       "Commercial": 70.7874,
       "Domestic": 224.8494,
       "Industry": 64.4853,
       "LULUCF": 0.0613,
       "Public Sector": 19.8928,
       "Transport": 175.62,
       "Waste": 68.6276
      },
      "gases_kt_co2e": {
       "CO2": 521.2225,
       "CH4": 93.7114,
       "N2O": 19.564
      },
      "fuels_kt_co2e": {
       "Electricity": 191.9396,
       "Gas": 140.7845,
       "Transport fuel": 175.62,
       "Livestock, waste & land": 77.2329,
       "Other fuels": 48.8978,
       "Large industrial sites": 0.023
      }
     }
    },
    "2015": {
     "total_kt_co2e": 547.3897,
     "population_thousands": 122.189,
     "per_capita_t_co2e": 4.4799,
     "sectors_kt_co2e": {
      "Agriculture": 5.2688,
      "Commercial": 58.5204,
      "Domestic": 202.5838,
      "Industry": 57.0171,
      "LULUCF": -0.1033,
      "Public Sector": 16.6077,
      "Transport": 173.2618,
      "Waste": 34.2334
     },
     "gases_kt_co2e": {
      "CO2": 496.2902,
      "CH4": 31.2683,
      "N2O": 19.8311
     },
     "fuels_kt_co2e": {
      "Electricity": 155.4314,
      "Gas": 137.1548,
      "Transport fuel": 173.2618,
      "Livestock, waste & land": 37.6194,
      "Other fuels": 43.9112,
      "Large industrial sites": 0.0111
     },
     "gwp20": {
      "total_kt_co2e": 609.8513,
      "per_capita_t_co2e": 4.991,
      "sectors_kt_co2e": {
       "Agriculture": 9.5906,
       "Commercial": 61.4677,
       "Domestic": 216.133,
       "Industry": 59.1624,
       "LULUCF": -0.1008,
       "Public Sector": 17.535,
       "Transport": 175.0065,
       "Waste": 71.0569
      },
      "gases_kt_co2e": {
       "CO2": 496.2902,
       "CH4": 93.8048,
       "N2O": 19.7563
      },
      "fuels_kt_co2e": {
       "Electricity": 163.0519,
       "Gas": 146.0,
       "Transport fuel": 175.0065,
       "Livestock, waste & land": 78.7221,
       "Other fuels": 47.0456,
       "Large industrial sites": 0.0252
      }
     }
    },
    "2016": {
     "total_kt_co2e": 518.9763,
     "population_thousands": 123.043,
     "per_capita_t_co2e": 4.2178,
     "sectors_kt_co2e": {
      "Agriculture": 4.8795,
      "Commercial": 47.7096,
      "Domestic": 191.9583,
      "Industry": 52.7295,
      "LULUCF": -0.0647,
      "Public Sector": 14.0474,
      "Transport": 175.5739,
      "Waste": 32.1428
     },
     "gases_kt_co2e": {
      "CO2": 471.5847,
      "CH4": 27.8109,
      "N2O": 19.5808
     },
     "fuels_kt_co2e": {
      "Electricity": 124.9386,
      "Gas": 140.7603,
      "Transport fuel": 175.5739,
      "Livestock, waste & land": 35.3997,
      "Other fuels": 42.14,
      "Large industrial sites": 0.1638
     },
     "gwp20": {
      "total_kt_co2e": 574.5242,
      "per_capita_t_co2e": 4.6693,
      "sectors_kt_co2e": {
       "Agriculture": 9.0639,
       "Commercial": 50.1439,
       "Domestic": 204.149,
       "Industry": 54.5255,
       "LULUCF": -0.0579,
       "Public Sector": 14.7861,
       "Transport": 177.3036,
       "Waste": 64.6101
      },
      "gases_kt_co2e": {
       "CO2": 471.5847,
       "CH4": 83.4326,
       "N2O": 19.5069
      },
      "fuels_kt_co2e": {
       "Electricity": 131.1723,
       "Gas": 148.7563,
       "Transport fuel": 177.3036,
       "Livestock, waste & land": 72.0186,
       "Other fuels": 45.0858,
       "Large industrial sites": 0.1876
      }
     }
    },
    "2017": {
     "total_kt_co2e": 505.0818,
     "population_thousands": 123.836,
     "per_capita_t_co2e": 4.0786,
     "sectors_kt_co2e": {
      "Agriculture": 4.9301,
      "Commercial": 38.7323,
      "Domestic": 181.8451,
      "Industry": 54.5631,
      "LULUCF": -0.1354,
      "Public Sector": 14.2295,
      "Transport": 176.2686,
      "Waste": 34.6485
     },
     "gases_kt_co2e": {
      "CO2": 455.5703,
      "CH4": 29.5351,
      "N2O": 19.9764
     },
     "fuels_kt_co2e": {
      "Electricity": 108.2346,
      "Gas": 139.5284,
      "Transport fuel": 176.2686,
      "Livestock, waste & land": 37.985,
      "Other fuels": 40.6027,
      "Large industrial sites": 2.4627
     },
     "gwp20": {
      "total_kt_co2e": 564.0765,
      "per_capita_t_co2e": 4.555,
      "sectors_kt_co2e": {
       "Agriculture": 9.2061,
       "Commercial": 40.8337,
       "Domestic": 193.1936,
       "Industry": 56.4358,
       "LULUCF": -0.1329,
       "Public Sector": 15.0138,
       "Transport": 178.1273,
       "Waste": 71.3991
      },
      "gases_kt_co2e": {
       "CO2": 455.5703,
       "CH4": 88.6053,
       "N2O": 19.9011
      },
      "fuels_kt_co2e": {
       "Electricity": 113.8728,
       "Gas": 146.94,
       "Transport fuel": 178.1273,
       "Livestock, waste & land": 78.9726,
       "Other fuels": 43.6536,
       "Large industrial sites": 2.5104
      }
     }
    },
    "2018": {
     "total_kt_co2e": 489.0853,
     "population_thousands": 124.1,
     "per_capita_t_co2e": 3.9411,
     "sectors_kt_co2e": {
      "Agriculture": 4.447,
      "Commercial": 43.6159,
      "Domestic": 176.5449,
      "Industry": 46.6508,
      "LULUCF": -0.1994,
      "Public Sector": 13.5116,
      "Transport": 170.3642,
      "Waste": 34.1503
     },
     "gases_kt_co2e": {
      "CO2": 440.3238,
      "CH4": 29.0001,
      "N2O": 19.7613
     },
     "fuels_kt_co2e": {
      "Electricity": 97.7772,
      "Gas": 139.6847,
      "Transport fuel": 170.3642,
      "Livestock, waste & land": 37.2574,
      "Other fuels": 42.0981,
      "Large industrial sites": 1.9037
     },
     "gwp20": {
      "total_kt_co2e": 547.0109,
      "per_capita_t_co2e": 4.4078,
      "sectors_kt_co2e": {
       "Agriculture": 8.6222,
       "Commercial": 45.9502,
       "Domestic": 187.7719,
       "Industry": 48.3322,
       "LULUCF": -0.195,
       "Public Sector": 14.1952,
       "Transport": 172.3189,
       "Waste": 70.0153
      },
      "gases_kt_co2e": {
       "CO2": 440.3238,
       "CH4": 87.0002,
       "N2O": 19.6867
      },
      "fuels_kt_co2e": {
       "Electricity": 103.0337,
       "Gas": 146.9851,
       "Transport fuel": 172.3189,
       "Livestock, waste & land": 77.2669,
       "Other fuels": 45.4589,
       "Large industrial sites": 1.9472
      }
     }
    },
    "2019": {
     "total_kt_co2e": 458.9776,
     "population_thousands": 124.099,
     "per_capita_t_co2e": 3.6985,
     "sectors_kt_co2e": {
      "Agriculture": 4.4959,
      "Commercial": 32.9385,
      "Domestic": 167.6591,
      "Industry": 46.3333,
      "LULUCF": -0.1703,
      "Public Sector": 11.7316,
      "Transport": 165.4171,
      "Waste": 30.5724
     },
     "gases_kt_co2e": {
      "CO2": 413.9806,
      "CH4": 24.894,
      "N2O": 20.103
     },
     "fuels_kt_co2e": {
      "Electricity": 85.7918,
      "Gas": 133.2183,
      "Transport fuel": 165.4171,
      "Livestock, waste & land": 33.848,
      "Other fuels": 39.4935,
      "Large industrial sites": 1.2088
     },
     "gwp20": {
      "total_kt_co2e": 508.6898,
      "per_capita_t_co2e": 4.0991,
      "sectors_kt_co2e": {
       "Agriculture": 8.6898,
       "Commercial": 34.8852,
       "Domestic": 178.8508,
       "Industry": 48.1301,
       "LULUCF": -0.1669,
       "Public Sector": 12.3724,
       "Transport": 167.2057,
       "Waste": 58.7227
      },
      "gases_kt_co2e": {
       "CO2": 413.9806,
       "CH4": 74.6819,
       "N2O": 20.0272
      },
      "fuels_kt_co2e": {
       "Electricity": 90.9763,
       "Gas": 140.188,
       "Transport fuel": 167.2057,
       "Livestock, waste & land": 66.1618,
       "Other fuels": 42.9153,
       "Large industrial sites": 1.2428
      }
     }
    },
    "2020": {
     "total_kt_co2e": 418.9302,
     "population_thousands": 124.018,
     "per_capita_t_co2e": 3.378,
     "sectors_kt_co2e": {
      "Agriculture": 4.2069,
      "Commercial": 28.3383,
      "Domestic": 166.0976,
      "Industry": 40.1433,
      "LULUCF": -0.1686,
      "Public Sector": 11.9209,
      "Transport": 139.6925,
      "Waste": 28.6993
     },
     "gases_kt_co2e": {
      "CO2": 376.8225,
      "CH4": 22.3113,
      "N2O": 19.7964
     },
     "fuels_kt_co2e": {
      "Electricity": 74.1791,
      "Gas": 134.5064,
      "Transport fuel": 139.6925,
      "Livestock, waste & land": 31.7751,
      "Other fuels": 37.9817,
      "Large industrial sites": 0.7955
     },
     "gwp20": {
      "total_kt_co2e": 463.4781,
      "per_capita_t_co2e": 3.7372,
      "sectors_kt_co2e": {
       "Agriculture": 8.4491,
       "Commercial": 29.9757,
       "Domestic": 176.9791,
       "Industry": 41.6803,
       "LULUCF": -0.1689,
       "Public Sector": 12.5467,
       "Transport": 141.155,
       "Waste": 52.8611
      },
      "gases_kt_co2e": {
       "CO2": 376.8225,
       "CH4": 66.9339,
       "N2O": 19.7217
      },
      "fuels_kt_co2e": {
       "Electricity": 78.7659,
       "Gas": 141.1629,
       "Transport fuel": 141.155,
       "Livestock, waste & land": 60.1499,
       "Other fuels": 41.4198,
       "Large industrial sites": 0.8246
      }
     }
    },
    "2021": {
     "total_kt_co2e": 432.1715,
     "population_thousands": 124.467,
     "per_capita_t_co2e": 3.4722,
     "sectors_kt_co2e": {
      "Agriculture": 4.8814,
      "Commercial": 32.7176,
      "Domestic": 167.7035,
      "Industry": 40.0871,
      "LULUCF": -0.104,
      "Public Sector": 12.6127,
      "Transport": 144.6784,
      "Waste": 29.5948
     },
     "gases_kt_co2e": {
      "CO2": 389.2265,
      "CH4": 22.8505,
      "N2O": 20.0946
     },
     "fuels_kt_co2e": {
      "Electricity": 79.509,
      "Gas": 135.5542,
      "Transport fuel": 144.6784,
      "Livestock, waste & land": 33.1898,
      "Other fuels": 38.4526,
      "Large industrial sites": 0.7876
     },
     "gwp20": {
      "total_kt_co2e": 477.7967,
      "per_capita_t_co2e": 3.8387,
      "sectors_kt_co2e": {
       "Agriculture": 9.4711,
       "Commercial": 34.4894,
       "Domestic": 177.9175,
       "Industry": 41.3814,
       "LULUCF": -0.1001,
       "Public Sector": 13.2275,
       "Transport": 145.9231,
       "Waste": 55.4868
      },
      "gases_kt_co2e": {
       "CO2": 389.2265,
       "CH4": 68.5514,
       "N2O": 20.0187
      },
      "fuels_kt_co2e": {
       "Electricity": 84.0638,
       "Gas": 141.5513,
       "Transport fuel": 145.9231,
       "Livestock, waste & land": 63.6455,
       "Other fuels": 41.7979,
       "Large industrial sites": 0.8152
      }
     }
    },
    "2022": {
     "total_kt_co2e": 402.1046,
     "population_thousands": 124.803,
     "per_capita_t_co2e": 3.2219,
     "sectors_kt_co2e": {
      "Agriculture": 4.4375,
      "Commercial": 36.1413,
      "Domestic": 143.9249,
      "Industry": 31.1981,
      "LULUCF": 0.0526,
      "Public Sector": 9.7574,
      "Transport": 145.806,
      "Waste": 30.7868
     },
     "gases_kt_co2e": {
      "CO2": 359.0539,
      "CH4": 23.114,
      "N2O": 19.9367
     },
     "fuels_kt_co2e": {
      "Electricity": 74.0304,
      "Gas": 114.7573,
      "Transport fuel": 145.806,
      "Livestock, waste & land": 34.2967,
      "Other fuels": 32.4339,
      "Large industrial sites": 0.7803
     },
     "gwp20": {
      "total_kt_co2e": 448.2575,
      "per_capita_t_co2e": 3.5917,
      "sectors_kt_co2e": {
       "Agriculture": 8.9581,
       "Commercial": 38.0952,
       "Domestic": 153.2257,
       "Industry": 32.1724,
       "LULUCF": 0.0589,
       "Public Sector": 10.2667,
       "Transport": 146.9121,
       "Waste": 58.5684
      },
      "gases_kt_co2e": {
       "CO2": 359.0539,
       "CH4": 69.342,
       "N2O": 19.8615
      },
      "fuels_kt_co2e": {
       "Electricity": 78.2425,
       "Gas": 120.0391,
       "Transport fuel": 146.9121,
       "Livestock, waste & land": 66.5775,
       "Other fuels": 35.6805,
       "Large industrial sites": 0.8058
      }
     }
    },
    "2023": {
     "total_kt_co2e": 386.2112,
     "population_thousands": 126.037,
     "per_capita_t_co2e": 3.0643,
     "sectors_kt_co2e": {
      "Agriculture": 4.782,
      "Commercial": 30.4124,
      "Domestic": 133.4446,
      "Industry": 30.0094,
      "LULUCF": -0.0303,
      "Public Sector": 9.0312,
      "Transport": 144.8131,
      "Waste": 33.7488
     },
     "gases_kt_co2e": {
      "CO2": 340.6151,
      "CH4": 25.2901,
      "N2O": 20.3061
     },
     "fuels_kt_co2e": {
      "Electricity": 63.2872,
      "Gas": 107.6324,
      "Transport fuel": 144.8131,
      "Livestock, waste & land": 37.3894,
      "Other fuels": 32.3102,
      "Large industrial sites": 0.7789
     },
     "gwp20": {
      "total_kt_co2e": 436.7149,
      "per_capita_t_co2e": 3.465,
      "sectors_kt_co2e": {
       "Agriculture": 9.4613,
       "Commercial": 32.0859,
       "Domestic": 142.0272,
       "Industry": 30.9707,
       "LULUCF": -0.0301,
       "Public Sector": 9.5045,
       "Transport": 145.9024,
       "Waste": 66.793
      },
      "gases_kt_co2e": {
       "CO2": 340.6151,
       "CH4": 75.8703,
       "N2O": 20.2294
      },
      "fuels_kt_co2e": {
       "Electricity": 67.0534,
       "Gas": 112.5092,
       "Transport fuel": 145.9024,
       "Livestock, waste & land": 75.0863,
       "Other fuels": 35.3602,
       "Large industrial sites": 0.8035
      }
     }
    },
    "2024": {
     "total_kt_co2e": 371.312,
     "population_thousands": 126.985,
     "per_capita_t_co2e": 2.9241,
     "sectors_kt_co2e": {
      "Agriculture": 4.9693,
      "Commercial": 25.8651,
      "Domestic": 133.7632,
      "Industry": 25.5103,
      "LULUCF": 0.0322,
      "Public Sector": 9.0596,
      "Transport": 139.4903,
      "Waste": 32.622
     },
     "gases_kt_co2e": {
      "CO2": 326.393,
      "CH4": 24.2145,
      "N2O": 20.7045
     },
     "fuels_kt_co2e": {
      "Electricity": 52.431,
      "Gas": 114.4558,
      "Transport fuel": 139.4903,
      "Livestock, waste & land": 36.4703,
      "Other fuels": 27.6899,
      "Large industrial sites": 0.7747
     },
     "gwp20": {
      "total_kt_co2e": 419.663,
      "per_capita_t_co2e": 3.3048,
      "sectors_kt_co2e": {
       "Agriculture": 9.849,
       "Commercial": 27.4465,
       "Domestic": 142.3712,
       "Industry": 27.0978,
       "LULUCF": 0.0322,
       "Public Sector": 9.5647,
       "Transport": 140.5117,
       "Waste": 62.7899
      },
      "gases_kt_co2e": {
       "CO2": 326.393,
       "CH4": 72.6436,
       "N2O": 20.6264
      },
      "fuels_kt_co2e": {
       "Electricity": 55.9079,
       "Gas": 119.5543,
       "Transport fuel": 140.5117,
       "Livestock, waste & land": 71.4931,
       "Other fuels": 31.3975,
       "Large industrial sites": 0.7984
      }
     }
    }
   }
  },
  "eastleigh": {
   "name": "Eastleigh",
   "las": [
    "Eastleigh"
   ],
   "years": {
    "2005": {
     "total_kt_co2e": 956.8056,
     "population_thousands": 118.089,
     "per_capita_t_co2e": 8.1024,
     "sectors_kt_co2e": {
      "Agriculture": 14.9628,
      "Commercial": 131.0071,
      "Domestic": 291.1665,
      "Industry": 119.2679,
      "LULUCF": 3.2113,
      "Public Sector": 35.1518,
      "Transport": 309.5548,
      "Waste": 52.4834
     },
     "gases_kt_co2e": {
      "CO2": 868.3851,
      "CH4": 75.3096,
      "N2O": 13.111
     },
     "fuels_kt_co2e": {
      "Electricity": 307.5181,
      "Gas": 211.7267,
      "Transport fuel": 309.5548,
      "Livestock, waste & land": 66.954,
      "Other fuels": 61.052,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1107.3756,
      "per_capita_t_co2e": 9.3775,
      "sectors_kt_co2e": {
       "Agriculture": 30.291,
       "Commercial": 138.7342,
       "Domestic": 310.9024,
       "Industry": 124.6885,
       "LULUCF": 4.3895,
       "Public Sector": 37.1972,
       "Transport": 313.729,
       "Waste": 147.4438
      },
      "gases_kt_co2e": {
       "CO2": 868.3851,
       "CH4": 225.9288,
       "N2O": 13.0615
      },
      "fuels_kt_co2e": {
       "Electricity": 326.307,
       "Gas": 224.7929,
       "Transport fuel": 313.729,
       "Livestock, waste & land": 178.2961,
       "Other fuels": 64.2504,
       "Large industrial sites": 0.0
      }
     }
    },
    "2006": {
     "total_kt_co2e": 943.9964,
     "population_thousands": 119.436,
     "per_capita_t_co2e": 7.9038,
     "sectors_kt_co2e": {
      "Agriculture": 14.1757,
      "Commercial": 131.8018,
      "Domestic": 291.168,
      "Industry": 117.6256,
      "LULUCF": 2.8239,
      "Public Sector": 32.3455,
      "Transport": 302.114,
      "Waste": 51.9419
     },
     "gases_kt_co2e": {
      "CO2": 858.2369,
      "CH4": 72.7049,
      "N2O": 13.0546
     },
     "fuels_kt_co2e": {
      "Electricity": 322.3171,
      "Gas": 197.2753,
      "Transport fuel": 302.114,
      "Livestock, waste & land": 65.3411,
      "Other fuels": 56.9489,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1089.3569,
      "per_capita_t_co2e": 9.1208,
      "sectors_kt_co2e": {
       "Agriculture": 28.1381,
       "Commercial": 138.8455,
       "Domestic": 309.9662,
       "Industry": 122.6494,
       "LULUCF": 3.9989,
       "Public Sector": 34.1168,
       "Transport": 305.9315,
       "Waste": 145.7105
      },
      "gases_kt_co2e": {
       "CO2": 858.2369,
       "CH4": 218.1147,
       "N2O": 13.0054
      },
      "fuels_kt_co2e": {
       "Electricity": 339.7636,
       "Gas": 209.4506,
       "Transport fuel": 305.9315,
       "Livestock, waste & land": 174.1346,
       "Other fuels": 60.0766,
       "Large industrial sites": 0.0
      }
     }
    },
    "2007": {
     "total_kt_co2e": 916.8011,
     "population_thousands": 120.596,
     "per_capita_t_co2e": 7.6023,
     "sectors_kt_co2e": {
      "Agriculture": 15.049,
      "Commercial": 126.0541,
      "Domestic": 280.0245,
      "Industry": 116.1875,
      "LULUCF": 2.5163,
      "Public Sector": 30.1748,
      "Transport": 304.4327,
      "Waste": 42.3622
     },
     "gases_kt_co2e": {
      "CO2": 840.7221,
      "CH4": 63.348,
      "N2O": 12.7311
     },
     "fuels_kt_co2e": {
      "Electricity": 311.7285,
      "Gas": 186.5242,
      "Transport fuel": 304.4327,
      "Livestock, waste & land": 56.7193,
      "Other fuels": 57.3965,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1043.4491,
      "per_capita_t_co2e": 8.6524,
      "sectors_kt_co2e": {
       "Agriculture": 31.4579,
       "Commercial": 132.5177,
       "Domestic": 297.6097,
       "Industry": 120.8381,
       "LULUCF": 3.6933,
       "Public Sector": 31.78,
       "Transport": 308.2017,
       "Waste": 117.3507
      },
      "gases_kt_co2e": {
       "CO2": 840.7221,
       "CH4": 190.0439,
       "N2O": 12.683
      },
      "fuels_kt_co2e": {
       "Electricity": 327.8492,
       "Gas": 197.8089,
       "Transport fuel": 308.2017,
       "Livestock, waste & land": 149.1909,
       "Other fuels": 60.3984,
       "Large industrial sites": 0.0
      }
     }
    },
    "2008": {
     "total_kt_co2e": 892.0289,
     "population_thousands": 121.312,
     "per_capita_t_co2e": 7.3532,
     "sectors_kt_co2e": {
      "Agriculture": 14.9703,
      "Commercial": 128.6954,
      "Domestic": 280.4041,
      "Industry": 108.859,
      "LULUCF": 2.1849,
      "Public Sector": 30.264,
      "Transport": 285.3017,
      "Waste": 41.3495
     },
     "gases_kt_co2e": {
      "CO2": 818.2178,
      "CH4": 61.935,
      "N2O": 11.8761
     },
     "fuels_kt_co2e": {
      "Electricity": 315.5784,
      "Gas": 187.6448,
      "Transport fuel": 285.3017,
      "Livestock, waste & land": 55.0378,
      "Other fuels": 48.4661,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 1015.854,
      "per_capita_t_co2e": 8.3739,
      "sectors_kt_co2e": {
       "Agriculture": 30.8565,
       "Commercial": 135.2733,
       "Domestic": 297.427,
       "Industry": 113.514,
       "LULUCF": 3.3558,
       "Public Sector": 31.8479,
       "Transport": 288.5201,
       "Waste": 115.0594
      },
      "gases_kt_co2e": {
       "CO2": 818.2178,
       "CH4": 185.8049,
       "N2O": 11.8313
      },
      "fuels_kt_co2e": {
       "Electricity": 332.0649,
       "Gas": 198.2323,
       "Transport fuel": 288.5201,
       "Livestock, waste & land": 145.7012,
       "Other fuels": 51.3355,
       "Large industrial sites": 0.0
      }
     }
    },
    "2009": {
     "total_kt_co2e": 812.2027,
     "population_thousands": 122.377,
     "per_capita_t_co2e": 6.6369,
     "sectors_kt_co2e": {
      "Agriculture": 14.2209,
      "Commercial": 112.5252,
      "Domestic": 255.6637,
      "Industry": 94.7925,
      "LULUCF": 1.8908,
      "Public Sector": 26.3713,
      "Transport": 284.3092,
      "Waste": 22.4291
     },
     "gases_kt_co2e": {
      "CO2": 758.4094,
      "CH4": 41.9732,
      "N2O": 11.8201
     },
     "fuels_kt_co2e": {
      "Electricity": 279.9963,
      "Gas": 168.9126,
      "Transport fuel": 284.3092,
      "Livestock, waste & land": 35.3587,
      "Other fuels": 43.626,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 896.1048,
      "per_capita_t_co2e": 7.3225,
      "sectors_kt_co2e": {
       "Agriculture": 29.3383,
       "Commercial": 118.8328,
       "Domestic": 272.2398,
       "Industry": 99.2861,
       "LULUCF": 3.0562,
       "Public Sector": 27.8709,
       "Transport": 287.7441,
       "Waste": 57.7366
      },
      "gases_kt_co2e": {
       "CO2": 758.4094,
       "CH4": 125.9197,
       "N2O": 11.7755
      },
      "fuels_kt_co2e": {
       "Electricity": 296.2904,
       "Gas": 178.6768,
       "Transport fuel": 287.7441,
       "Livestock, waste & land": 86.8478,
       "Other fuels": 46.5457,
       "Large industrial sites": 0.0
      }
     }
    },
    "2010": {
     "total_kt_co2e": 841.5616,
     "population_thousands": 124.24,
     "per_capita_t_co2e": 6.7737,
     "sectors_kt_co2e": {
      "Agriculture": 14.7205,
      "Commercial": 115.6573,
      "Domestic": 272.5238,
      "Industry": 102.3552,
      "LULUCF": 1.8223,
      "Public Sector": 27.9768,
      "Transport": 286.9539,
      "Waste": 19.5518
     },
     "gases_kt_co2e": {
      "CO2": 790.1417,
      "CH4": 38.9645,
      "N2O": 12.4553
     },
     "fuels_kt_co2e": {
      "Electricity": 285.6062,
      "Gas": 186.665,
      "Transport fuel": 286.9539,
      "Livestock, waste & land": 32.9105,
      "Other fuels": 49.4259,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 919.4434,
      "per_capita_t_co2e": 7.4005,
      "sectors_kt_co2e": {
       "Agriculture": 30.414,
       "Commercial": 121.7289,
       "Domestic": 289.6471,
       "Industry": 106.7165,
       "LULUCF": 2.991,
       "Public Sector": 29.5038,
       "Transport": 290.0598,
       "Waste": 48.3823
      },
      "gases_kt_co2e": {
       "CO2": 790.1417,
       "CH4": 116.8935,
       "N2O": 12.4083
      },
      "fuels_kt_co2e": {
       "Electricity": 300.9259,
       "Gas": 197.3707,
       "Transport fuel": 290.0598,
       "Livestock, waste & land": 78.5036,
       "Other fuels": 52.5835,
       "Large industrial sites": 0.0
      }
     }
    },
    "2011": {
     "total_kt_co2e": 789.2843,
     "population_thousands": 125.852,
     "per_capita_t_co2e": 6.2715,
     "sectors_kt_co2e": {
      "Agriculture": 14.3763,
      "Commercial": 106.038,
      "Domestic": 239.8739,
      "Industry": 97.2369,
      "LULUCF": 1.5958,
      "Public Sector": 24.7615,
      "Transport": 282.9049,
      "Waste": 22.497
     },
     "gases_kt_co2e": {
      "CO2": 735.4864,
      "CH4": 41.1858,
      "N2O": 12.612
     },
     "fuels_kt_co2e": {
      "Electricity": 271.5337,
      "Gas": 152.3978,
      "Transport fuel": 282.9049,
      "Livestock, waste & land": 35.7131,
      "Other fuels": 46.7348,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 871.6085,
      "per_capita_t_co2e": 6.9257,
      "sectors_kt_co2e": {
       "Agriculture": 30.201,
       "Commercial": 111.8064,
       "Domestic": 255.8459,
       "Industry": 101.4597,
       "LULUCF": 2.765,
       "Public Sector": 26.1738,
       "Transport": 286.3274,
       "Waste": 57.0293
      },
      "gases_kt_co2e": {
       "CO2": 735.4864,
       "CH4": 123.5575,
       "N2O": 12.5644
      },
      "fuels_kt_co2e": {
       "Electricity": 286.3043,
       "Gas": 162.0471,
       "Transport fuel": 286.3274,
       "Livestock, waste & land": 87.1461,
       "Other fuels": 49.7834,
       "Large industrial sites": 0.0
      }
     }
    },
    "2012": {
     "total_kt_co2e": 813.8477,
     "population_thousands": 126.483,
     "per_capita_t_co2e": 6.4344,
     "sectors_kt_co2e": {
      "Agriculture": 15.0218,
      "Commercial": 113.0125,
      "Domestic": 259.1049,
      "Industry": 97.0013,
      "LULUCF": 1.5075,
      "Public Sector": 26.1928,
      "Transport": 277.9515,
      "Waste": 24.0554
     },
     "gases_kt_co2e": {
      "CO2": 757.5435,
      "CH4": 43.0742,
      "N2O": 13.23
     },
     "fuels_kt_co2e": {
      "Electricity": 288.2137,
      "Gas": 168.1486,
      "Transport fuel": 277.9515,
      "Livestock, waste & land": 37.5103,
      "Other fuels": 42.0236,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 899.9462,
      "per_capita_t_co2e": 7.1152,
      "sectors_kt_co2e": {
       "Agriculture": 31.4315,
       "Commercial": 118.4982,
       "Domestic": 276.149,
       "Industry": 100.885,
       "LULUCF": 2.6741,
       "Public Sector": 27.6391,
       "Transport": 280.8733,
       "Waste": 61.796
      },
      "gases_kt_co2e": {
       "CO2": 757.5435,
       "CH4": 129.2226,
       "N2O": 13.1801
      },
      "fuels_kt_co2e": {
       "Electricity": 301.5165,
       "Gas": 179.8814,
       "Transport fuel": 280.8733,
       "Livestock, waste & land": 92.7347,
       "Other fuels": 44.9403,
       "Large industrial sites": 0.0
      }
     }
    },
    "2013": {
     "total_kt_co2e": 790.0074,
     "population_thousands": 127.248,
     "per_capita_t_co2e": 6.2084,
     "sectors_kt_co2e": {
      "Agriculture": 13.2963,
      "Commercial": 108.2668,
      "Domestic": 251.6441,
      "Industry": 94.0075,
      "LULUCF": 1.3369,
      "Public Sector": 26.362,
      "Transport": 274.4946,
      "Waste": 20.5992
     },
     "gases_kt_co2e": {
      "CO2": 740.6117,
      "CH4": 36.3222,
      "N2O": 13.0735
     },
     "fuels_kt_co2e": {
      "Electricity": 267.0591,
      "Gas": 173.7181,
      "Transport fuel": 274.4946,
      "Livestock, waste & land": 32.2772,
      "Other fuels": 42.4584,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 862.6025,
      "per_capita_t_co2e": 6.7789,
      "sectors_kt_co2e": {
       "Agriculture": 27.1982,
       "Commercial": 112.7852,
       "Domestic": 266.7815,
       "Industry": 97.2014,
       "LULUCF": 2.4929,
       "Public Sector": 27.6833,
       "Transport": 277.3216,
       "Waste": 51.1384
      },
      "gases_kt_co2e": {
       "CO2": 740.6117,
       "CH4": 108.9666,
       "N2O": 13.0242
      },
      "fuels_kt_co2e": {
       "Electricity": 277.2556,
       "Gas": 184.7596,
       "Transport fuel": 277.3216,
       "Livestock, waste & land": 77.792,
       "Other fuels": 45.4736,
       "Large industrial sites": 0.0
      }
     }
    },
    "2014": {
     "total_kt_co2e": 728.8501,
     "population_thousands": 128.255,
     "per_capita_t_co2e": 5.6828,
     "sectors_kt_co2e": {
      "Agriculture": 12.8038,
      "Commercial": 94.0676,
      "Domestic": 214.5282,
      "Industry": 85.0951,
      "LULUCF": 1.3012,
      "Public Sector": 23.0417,
      "Transport": 276.8985,
      "Waste": 21.114
     },
     "gases_kt_co2e": {
      "CO2": 679.4565,
      "CH4": 36.1201,
      "N2O": 13.2735
     },
     "fuels_kt_co2e": {
      "Electricity": 226.41,
      "Gas": 147.7997,
      "Transport fuel": 276.8985,
      "Livestock, waste & land": 32.8622,
      "Other fuels": 44.8798,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 801.0402,
      "per_capita_t_co2e": 6.2457,
      "sectors_kt_co2e": {
       "Agriculture": 26.7376,
       "Commercial": 98.5918,
       "Domestic": 228.6829,
       "Industry": 88.3353,
       "LULUCF": 2.4597,
       "Public Sector": 24.3194,
       "Transport": 279.6289,
       "Waste": 52.2846
      },
      "gases_kt_co2e": {
       "CO2": 679.4565,
       "CH4": 108.3603,
       "N2O": 13.2234
      },
      "fuels_kt_co2e": {
       "Electricity": 236.8202,
       "Gas": 157.7323,
       "Transport fuel": 279.6289,
       "Livestock, waste & land": 79.049,
       "Other fuels": 47.8098,
       "Large industrial sites": 0.0
      }
     }
    },
    "2015": {
     "total_kt_co2e": 700.4087,
     "population_thousands": 128.283,
     "per_capita_t_co2e": 5.4599,
     "sectors_kt_co2e": {
      "Agriculture": 11.5394,
      "Commercial": 80.2176,
      "Domestic": 204.5843,
      "Industry": 78.1897,
      "LULUCF": 1.0803,
      "Public Sector": 20.355,
      "Transport": 281.0484,
      "Waste": 23.394
     },
     "gases_kt_co2e": {
      "CO2": 650.804,
      "CH4": 36.5904,
      "N2O": 13.0142
     },
     "fuels_kt_co2e": {
      "Electricity": 190.5829,
      "Gas": 151.1985,
      "Transport fuel": 281.0484,
      "Livestock, waste & land": 33.4321,
      "Other fuels": 44.1467,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 773.5404,
      "per_capita_t_co2e": 6.03,
      "sectors_kt_co2e": {
       "Agriculture": 23.0351,
       "Commercial": 84.3092,
       "Domestic": 218.3769,
       "Industry": 81.1797,
       "LULUCF": 2.2319,
       "Public Sector": 21.5041,
       "Transport": 283.7317,
       "Waste": 59.1718
      },
      "gases_kt_co2e": {
       "CO2": 650.804,
       "CH4": 109.7713,
       "N2O": 12.9651
      },
      "fuels_kt_co2e": {
       "Electricity": 199.927,
       "Gas": 160.9494,
       "Transport fuel": 283.7317,
       "Livestock, waste & land": 81.7823,
       "Other fuels": 47.1501,
       "Large industrial sites": 0.0
      }
     }
    },
    "2016": {
     "total_kt_co2e": 670.8076,
     "population_thousands": 128.808,
     "per_capita_t_co2e": 5.2078,
     "sectors_kt_co2e": {
      "Agriculture": 10.8218,
      "Commercial": 64.7029,
      "Domestic": 195.8625,
      "Industry": 70.778,
      "LULUCF": 1.2193,
      "Public Sector": 15.8074,
      "Transport": 291.0804,
      "Waste": 20.5353
     },
     "gases_kt_co2e": {
      "CO2": 626.1214,
      "CH4": 32.0362,
      "N2O": 12.6501
     },
     "fuels_kt_co2e": {
      "Electricity": 154.5466,
      "Gas": 153.828,
      "Transport fuel": 291.0804,
      "Livestock, waste & land": 30.1316,
      "Other fuels": 41.221,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 734.8322,
      "per_capita_t_co2e": 5.7049,
      "sectors_kt_co2e": {
       "Agriculture": 21.477,
       "Commercial": 68.0281,
       "Domestic": 208.4388,
       "Industry": 73.4215,
       "LULUCF": 2.3775,
       "Public Sector": 16.6441,
       "Transport": 293.7991,
       "Waste": 50.6461
      },
      "gases_kt_co2e": {
       "CO2": 626.1214,
       "CH4": 96.1085,
       "N2O": 12.6023
      },
      "fuels_kt_co2e": {
       "Electricity": 162.2575,
       "Gas": 162.5664,
       "Transport fuel": 293.7991,
       "Livestock, waste & land": 71.9868,
       "Other fuels": 44.2224,
       "Large industrial sites": 0.0
      }
     }
    },
    "2017": {
     "total_kt_co2e": 650.9649,
     "population_thousands": 129.386,
     "per_capita_t_co2e": 5.0312,
     "sectors_kt_co2e": {
      "Agriculture": 9.6772,
      "Commercial": 55.9019,
      "Domestic": 185.1299,
      "Industry": 69.7183,
      "LULUCF": 1.0151,
      "Public Sector": 16.3414,
      "Transport": 291.7921,
      "Waste": 21.389
     },
     "gases_kt_co2e": {
      "CO2": 607.1226,
      "CH4": 31.5038,
      "N2O": 12.3383
     },
     "fuels_kt_co2e": {
      "Electricity": 137.0464,
      "Gas": 153.3104,
      "Transport fuel": 291.7921,
      "Livestock, waste & land": 29.5355,
      "Other fuels": 39.2804,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 713.9258,
      "per_capita_t_co2e": 5.5178,
      "sectors_kt_co2e": {
       "Agriculture": 18.8586,
       "Commercial": 58.97,
       "Domestic": 196.8791,
       "Industry": 72.4313,
       "LULUCF": 2.1599,
       "Public Sector": 17.2299,
       "Transport": 294.7267,
       "Waste": 52.6703
      },
      "gases_kt_co2e": {
       "CO2": 607.1226,
       "CH4": 94.5113,
       "N2O": 12.2918
      },
      "fuels_kt_co2e": {
       "Electricity": 144.1855,
       "Gas": 161.4542,
       "Transport fuel": 294.7267,
       "Livestock, waste & land": 71.065,
       "Other fuels": 42.4945,
       "Large industrial sites": 0.0
      }
     }
    },
    "2018": {
     "total_kt_co2e": 630.6314,
     "population_thousands": 130.517,
     "per_capita_t_co2e": 4.8318,
     "sectors_kt_co2e": {
      "Agriculture": 9.3485,
      "Commercial": 61.7528,
      "Domestic": 183.6362,
      "Industry": 60.4401,
      "LULUCF": 1.1149,
      "Public Sector": 15.1956,
      "Transport": 277.7616,
      "Waste": 21.3817
     },
     "gases_kt_co2e": {
      "CO2": 586.7258,
      "CH4": 31.7295,
      "N2O": 12.1762
     },
     "fuels_kt_co2e": {
      "Electricity": 125.6356,
      "Gas": 157.525,
      "Transport fuel": 277.7616,
      "Livestock, waste & land": 29.7664,
      "Other fuels": 39.9429,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 694.0446,
      "per_capita_t_co2e": 5.3177,
      "sectors_kt_co2e": {
       "Agriculture": 18.9733,
       "Commercial": 65.1118,
       "Domestic": 195.4305,
       "Industry": 62.8915,
       "LULUCF": 2.2603,
       "Public Sector": 15.9684,
       "Transport": 280.8234,
       "Waste": 52.5854
      },
      "gases_kt_co2e": {
       "CO2": 586.7258,
       "CH4": 95.1885,
       "N2O": 12.1303
      },
      "fuels_kt_co2e": {
       "Electricity": 132.3898,
       "Gas": 165.758,
       "Transport fuel": 280.8234,
       "Livestock, waste & land": 71.6683,
       "Other fuels": 43.4051,
       "Large industrial sites": 0.0
      }
     }
    },
    "2019": {
     "total_kt_co2e": 592.0768,
     "population_thousands": 132.175,
     "per_capita_t_co2e": 4.4795,
     "sectors_kt_co2e": {
      "Agriculture": 9.0889,
      "Commercial": 53.8977,
      "Domestic": 175.0917,
      "Industry": 54.8129,
      "LULUCF": 1.0574,
      "Public Sector": 13.945,
      "Transport": 266.7499,
      "Waste": 17.4333
     },
     "gases_kt_co2e": {
      "CO2": 552.609,
      "CH4": 27.155,
      "N2O": 12.3128
     },
     "fuels_kt_co2e": {
      "Electricity": 113.8435,
      "Gas": 150.6781,
      "Transport fuel": 266.7499,
      "Livestock, waste & land": 25.6681,
      "Other fuels": 35.1373,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 646.3403,
      "per_capita_t_co2e": 4.89,
      "sectors_kt_co2e": {
       "Agriculture": 18.0848,
       "Commercial": 57.1445,
       "Domestic": 186.8646,
       "Industry": 57.2499,
       "LULUCF": 2.1969,
       "Public Sector": 14.6929,
       "Transport": 269.5166,
       "Waste": 40.5901
      },
      "gases_kt_co2e": {
       "CO2": 552.609,
       "CH4": 81.4649,
       "N2O": 12.2663
      },
      "fuels_kt_co2e": {
       "Electricity": 120.723,
       "Gas": 158.5612,
       "Transport fuel": 269.5166,
       "Livestock, waste & land": 58.8954,
       "Other fuels": 38.6441,
       "Large industrial sites": 0.0
      }
     }
    },
    "2020": {
     "total_kt_co2e": 534.5771,
     "population_thousands": 134.09,
     "per_capita_t_co2e": 3.9867,
     "sectors_kt_co2e": {
      "Agriculture": 10.6558,
      "Commercial": 53.0254,
      "Domestic": 174.662,
      "Industry": 49.4853,
      "LULUCF": 0.9799,
      "Public Sector": 13.8508,
      "Transport": 216.1966,
      "Waste": 15.7213
     },
     "gases_kt_co2e": {
      "CO2": 499.0897,
      "CH4": 23.7985,
      "N2O": 11.6889
     },
     "fuels_kt_co2e": {
      "Electricity": 96.6047,
      "Gas": 162.9532,
      "Transport fuel": 216.1966,
      "Livestock, waste & land": 22.5732,
      "Other fuels": 36.2494,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 582.1299,
      "per_capita_t_co2e": 4.3413,
      "sectors_kt_co2e": {
       "Agriculture": 17.8319,
       "Commercial": 56.0987,
       "Domestic": 186.2346,
       "Industry": 51.6048,
       "LULUCF": 2.1082,
       "Public Sector": 14.5636,
       "Transport": 218.3914,
       "Waste": 35.2967
      },
      "gases_kt_co2e": {
       "CO2": 499.0897,
       "CH4": 71.3955,
       "N2O": 11.6448
      },
      "fuels_kt_co2e": {
       "Electricity": 102.5779,
       "Gas": 171.0175,
       "Transport fuel": 218.3914,
       "Livestock, waste & land": 50.2449,
       "Other fuels": 39.8982,
       "Large industrial sites": 0.0
      }
     }
    },
    "2021": {
     "total_kt_co2e": 558.4232,
     "population_thousands": 136.963,
     "per_capita_t_co2e": 4.0772,
     "sectors_kt_co2e": {
      "Agriculture": 9.3203,
      "Commercial": 57.0777,
      "Domestic": 177.2603,
      "Industry": 54.3139,
      "LULUCF": 1.132,
      "Public Sector": 14.9033,
      "Transport": 227.5535,
      "Waste": 16.8622
     },
     "gases_kt_co2e": {
      "CO2": 522.2417,
      "CH4": 24.2525,
      "N2O": 11.929
     },
     "fuels_kt_co2e": {
      "Electricity": 103.4557,
      "Gas": 163.7624,
      "Transport fuel": 227.5535,
      "Livestock, waste & land": 23.7442,
      "Other fuels": 39.9074,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 606.8831,
      "per_capita_t_co2e": 4.431,
      "sectors_kt_co2e": {
       "Agriculture": 16.0689,
       "Commercial": 60.1699,
       "Domestic": 188.1961,
       "Industry": 56.6036,
       "LULUCF": 2.2717,
       "Public Sector": 15.6149,
       "Transport": 229.4318,
       "Waste": 38.5262
      },
      "gases_kt_co2e": {
       "CO2": 522.2417,
       "CH4": 72.7574,
       "N2O": 11.884
      },
      "fuels_kt_co2e": {
       "Electricity": 109.3824,
       "Gas": 171.0073,
       "Transport fuel": 229.4318,
       "Livestock, waste & land": 53.1658,
       "Other fuels": 43.8958,
       "Large industrial sites": 0.0
      }
     }
    },
    "2022": {
     "total_kt_co2e": 529.2507,
     "population_thousands": 139.124,
     "per_capita_t_co2e": 3.8042,
     "sectors_kt_co2e": {
      "Agriculture": 6.7989,
      "Commercial": 53.1172,
      "Domestic": 154.0082,
      "Industry": 47.9171,
      "LULUCF": 1.3327,
      "Public Sector": 15.0474,
      "Transport": 233.0305,
      "Waste": 17.9987
     },
     "gases_kt_co2e": {
      "CO2": 493.5002,
      "CH4": 24.306,
      "N2O": 11.4446
     },
     "fuels_kt_co2e": {
      "Electricity": 98.1093,
      "Gas": 141.1427,
      "Transport fuel": 233.0305,
      "Livestock, waste & land": 24.4477,
      "Other fuels": 32.5206,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 577.8196,
      "per_capita_t_co2e": 4.1533,
      "sectors_kt_co2e": {
       "Agriculture": 12.7167,
       "Commercial": 55.9994,
       "Domestic": 164.0758,
       "Industry": 50.0839,
       "LULUCF": 2.4795,
       "Public Sector": 15.7861,
       "Transport": 234.7142,
       "Waste": 41.964
      },
      "gases_kt_co2e": {
       "CO2": 493.5002,
       "CH4": 72.918,
       "N2O": 11.4014
      },
      "fuels_kt_co2e": {
       "Electricity": 103.6913,
       "Gas": 147.6389,
       "Transport fuel": 234.7142,
       "Livestock, waste & land": 55.422,
       "Other fuels": 36.3532,
       "Large industrial sites": 0.0
      }
     }
    },
    "2023": {
     "total_kt_co2e": 503.1984,
     "population_thousands": 140.997,
     "per_capita_t_co2e": 3.5689,
     "sectors_kt_co2e": {
      "Agriculture": 6.8548,
      "Commercial": 43.1036,
      "Domestic": 142.5212,
      "Industry": 43.7544,
      "LULUCF": 1.1024,
      "Public Sector": 12.6791,
      "Transport": 232.2198,
      "Waste": 20.9631
     },
     "gases_kt_co2e": {
      "CO2": 465.0955,
      "CH4": 26.5566,
      "N2O": 11.5463
     },
     "fuels_kt_co2e": {
      "Electricity": 83.099,
      "Gas": 127.8562,
      "Transport fuel": 232.2198,
      "Livestock, waste & land": 27.4455,
      "Other fuels": 32.578,
      "Large industrial sites": 0.0
     },
     "gwp20": {
      "total_kt_co2e": 556.2681,
      "per_capita_t_co2e": 3.9452,
      "sectors_kt_co2e": {
       "Agriculture": 13.2024,
       "Commercial": 45.5171,
       "Domestic": 151.819,
       "Industry": 45.8195,
       "LULUCF": 2.2365,
       "Public Sector": 13.3022,
       "Transport": 233.8838,
       "Waste": 50.4876
      },
      "gases_kt_co2e": {
       "CO2": 465.0955,
       "CH4": 79.6698,
       "N2O": 11.5027
      },
      "fuels_kt_co2e": {
       "Electricity": 88.0441,
       "Gas": 133.6492,
       "Transport fuel": 233.8838,
       "Livestock, waste & land": 64.4158,
       "Other fuels": 36.2753,
       "Large industrial sites": 0.0
      }
     }
    },
    "2024": {
     "total_kt_co2e": 494.2,
     "population_thousands": 142.933,
     "per_capita_t_co2e": 3.4576,
     "sectors_kt_co2e": {
      "Agriculture": 7.325,
      "Commercial": 39.7934,
      "Domestic": 143.9168,
      "Industry": 41.4869,
      "LULUCF": 1.1445,
      "Public Sector": 11.8685,
      "Transport": 229.2029,
      "Waste": 19.462
     },
     "gases_kt_co2e": {
      "CO2": 457.1902,
      "CH4": 25.2398,
      "N2O": 11.77
     },
     "fuels_kt_co2e": {
      "Electricity": 69.7075,
      "Gas": 137.2189,
      "Transport fuel": 229.2029,
      "Livestock, waste & land": 26.0571,
      "Other fuels": 32.013,
      "Large industrial sites": 0.0006
     },
     "gwp20": {
      "total_kt_co2e": 544.6353,
      "per_capita_t_co2e": 3.8104,
      "sectors_kt_co2e": {
       "Agriculture": 13.9726,
       "Commercial": 42.1605,
       "Domestic": 153.2729,
       "Industry": 43.9576,
       "LULUCF": 2.2792,
       "Public Sector": 12.4775,
       "Transport": 230.7954,
       "Waste": 45.7196
      },
      "gases_kt_co2e": {
       "CO2": 457.1902,
       "CH4": 75.7195,
       "N2O": 11.7256
      },
      "fuels_kt_co2e": {
       "Electricity": 74.33,
       "Gas": 143.3315,
       "Transport fuel": 230.7954,
       "Livestock, waste & land": 60.0409,
       "Other fuels": 36.1369,
       "Large industrial sites": 0.0006
      }
     }
    }
   }
  }
 },
 "uk": {
  "years": {
   "2005": {
    "total_kt_co2e": 655801.6473,
    "population_thousands": 60413.276,
    "per_capita_t_co2e": 10.8553,
    "gwp20": {
     "total_kt_co2e": 849900.3121,
     "per_capita_t_co2e": 14.0681
    }
   },
   "2006": {
    "total_kt_co2e": 650666.0586,
    "population_thousands": 60826.967,
    "per_capita_t_co2e": 10.697,
    "gwp20": {
     "total_kt_co2e": 839072.9989,
     "per_capita_t_co2e": 13.7944
    }
   },
   "2007": {
    "total_kt_co2e": 636308.1219,
    "population_thousands": 61319.075,
    "per_capita_t_co2e": 10.377,
    "gwp20": {
     "total_kt_co2e": 817044.5942,
     "per_capita_t_co2e": 13.3245
    }
   },
   "2008": {
    "total_kt_co2e": 616531.5809,
    "population_thousands": 61823.772,
    "per_capita_t_co2e": 9.9724,
    "gwp20": {
     "total_kt_co2e": 785726.2441,
     "per_capita_t_co2e": 12.7091
    }
   },
   "2009": {
    "total_kt_co2e": 561324.1504,
    "population_thousands": 62260.486,
    "per_capita_t_co2e": 9.0157,
    "gwp20": {
     "total_kt_co2e": 722100.3262,
     "per_capita_t_co2e": 11.5981
    }
   },
   "2010": {
    "total_kt_co2e": 575131.832,
    "population_thousands": 62759.456,
    "per_capita_t_co2e": 9.1641,
    "gwp20": {
     "total_kt_co2e": 726313.3388,
     "per_capita_t_co2e": 11.573
    }
   },
   "2011": {
    "total_kt_co2e": 531443.4476,
    "population_thousands": 63285.145,
    "per_capita_t_co2e": 8.3976,
    "gwp20": {
     "total_kt_co2e": 677253.3773,
     "per_capita_t_co2e": 10.7016
    }
   },
   "2012": {
    "total_kt_co2e": 550346.281,
    "population_thousands": 63710.543,
    "per_capita_t_co2e": 8.6382,
    "gwp20": {
     "total_kt_co2e": 692997.3467,
     "per_capita_t_co2e": 10.8773
    }
   },
   "2013": {
    "total_kt_co2e": 539216.6346,
    "population_thousands": 64138.221,
    "per_capita_t_co2e": 8.4071,
    "gwp20": {
     "total_kt_co2e": 672698.4032,
     "per_capita_t_co2e": 10.4883
    }
   },
   "2014": {
    "total_kt_co2e": 498472.0549,
    "population_thousands": 64618.693,
    "per_capita_t_co2e": 7.7141,
    "gwp20": {
     "total_kt_co2e": 628397.0341,
     "per_capita_t_co2e": 9.7247
    }
   },
   "2015": {
    "total_kt_co2e": 479917.9518,
    "population_thousands": 65086.958,
    "per_capita_t_co2e": 7.3735,
    "gwp20": {
     "total_kt_co2e": 607588.9585,
     "per_capita_t_co2e": 9.335
    }
   },
   "2016": {
    "total_kt_co2e": 451880.2751,
    "population_thousands": 65605.841,
    "per_capita_t_co2e": 6.8878,
    "gwp20": {
     "total_kt_co2e": 575123.5155,
     "per_capita_t_co2e": 8.7663
    }
   },
   "2017": {
    "total_kt_co2e": 441121.6196,
    "population_thousands": 65964.292,
    "per_capita_t_co2e": 6.6873,
    "gwp20": {
     "total_kt_co2e": 565113.6001,
     "per_capita_t_co2e": 8.567
    }
   },
   "2018": {
    "total_kt_co2e": 434671.4965,
    "population_thousands": 66286.727,
    "per_capita_t_co2e": 6.5574,
    "gwp20": {
     "total_kt_co2e": 557612.296,
     "per_capita_t_co2e": 8.4121
    }
   },
   "2019": {
    "total_kt_co2e": 419145.964,
    "population_thousands": 66627.507,
    "per_capita_t_co2e": 6.2909,
    "gwp20": {
     "total_kt_co2e": 541782.7034,
     "per_capita_t_co2e": 8.1315
    }
   },
   "2020": {
    "total_kt_co2e": 383630.7159,
    "population_thousands": 66739.867,
    "per_capita_t_co2e": 5.7481,
    "gwp20": {
     "total_kt_co2e": 501952.9165,
     "per_capita_t_co2e": 7.521
    }
   },
   "2021": {
    "total_kt_co2e": 399853.3836,
    "population_thousands": 66977.988,
    "per_capita_t_co2e": 5.9699,
    "gwp20": {
     "total_kt_co2e": 515763.151,
     "per_capita_t_co2e": 7.7005
    }
   },
   "2022": {
    "total_kt_co2e": 375811.5279,
    "population_thousands": 67636.134,
    "per_capita_t_co2e": 5.5564,
    "gwp20": {
     "total_kt_co2e": 490502.6115,
     "per_capita_t_co2e": 7.2521
    }
   },
   "2023": {
    "total_kt_co2e": 359972.9719,
    "population_thousands": 68526.183,
    "per_capita_t_co2e": 5.2531,
    "gwp20": {
     "total_kt_co2e": 472872.3671,
     "per_capita_t_co2e": 6.9006
    }
   },
   "2024": {
    "total_kt_co2e": 351272.7559,
    "population_thousands": 69281.437,
    "per_capita_t_co2e": 5.0702,
    "gwp20": {
     "total_kt_co2e": 461365.7976,
     "per_capita_t_co2e": 6.6593
    }
   }
  }
 },
 "subsector_detail_latest_year": {
  "year": 2024,
  "hampshire-solent": {
   "Agriculture": {
    "Agriculture Electricity": 12.2101,
    "Agriculture Gas": 28.2702,
    "Agriculture Livestock": 209.6192,
    "Agriculture 'Other'": 137.1688,
    "Agriculture Soils": 158.0949
   },
   "Commercial": {
    "Commercial Electricity": 403.2968,
    "Commercial Gas": 251.371,
    "Commercial 'Other'": 70.6977
   },
   "Domestic": {
    "Domestic Electricity": 473.99,
    "Domestic Gas": 1493.2103,
    "Domestic 'Other'": 226.4608
   },
   "Industry": {
    "Industry Electricity": 121.476,
    "Industry Gas": 114.0161,
    "Industry 'Other'": 244.2,
    "Large Industrial Installations": 62.8313
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0368,
    "Net Emissions: Cropland mineral soils change": 92.218,
    "Net Emissions: Forestry": -472.4611,
    "Net Emissions: Grassland mineral soils change": -113.4329,
    "Net Emissions: Other LULUCF": 3.2496,
    "Net Emissions: Peatland": 53.7742,
    "Net Emissions: Settlements": 58.9594
   },
   "Public Sector": {
    "Public Sector Electricity": 74.5495,
    "Public Sector Gas": 151.3887,
    "Public Sector 'Other'": 39.5381
   },
   "Transport": {
    "Diesel Railways": 37.4009,
    "Road Transport (A roads)": 1213.5952,
    "Road Transport (Minor roads)": 1267.5233,
    "Road Transport (Motorways)": 808.1533,
    "Transport 'Other'": 72.7021
   },
   "Waste": {
    "Landfill": 146.367,
    "Waste 'Other'": 243.8394
   }
  },
  "north-hampshire": {
   "Agriculture": {
    "Agriculture Electricity": 3.5693,
    "Agriculture Gas": 1.2958,
    "Agriculture Livestock": 33.9563,
    "Agriculture 'Other'": 33.5366,
    "Agriculture Soils": 35.9982
   },
   "Commercial": {
    "Commercial Electricity": 100.1802,
    "Commercial Gas": 55.1386,
    "Commercial 'Other'": 15.9243
   },
   "Domestic": {
    "Domestic Electricity": 91.3631,
    "Domestic Gas": 310.4818,
    "Domestic 'Other'": 49.9717
   },
   "Industry": {
    "Industry Electricity": 25.4031,
    "Industry Gas": 11.2249,
    "Industry 'Other'": 45.4426,
    "Large Industrial Installations": 0.6317
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0097,
    "Net Emissions: Cropland mineral soils change": 23.0522,
    "Net Emissions: Forestry": -104.1443,
    "Net Emissions: Grassland mineral soils change": -20.5261,
    "Net Emissions: Other LULUCF": 0.2514,
    "Net Emissions: Peatland": 8.0213,
    "Net Emissions: Settlements": 10.4584
   },
   "Public Sector": {
    "Public Sector Electricity": 9.8147,
    "Public Sector Gas": 20.3863,
    "Public Sector 'Other'": 6.9809
   },
   "Transport": {
    "Diesel Railways": 16.4356,
    "Road Transport (A roads)": 268.04,
    "Road Transport (Minor roads)": 247.7393,
    "Road Transport (Motorways)": 222.5058,
    "Transport 'Other'": 16.1251
   },
   "Waste": {
    "Landfill": 31.4439,
    "Waste 'Other'": 65.5941
   }
  },
  "mid-hampshire": {
   "Agriculture": {
    "Agriculture Electricity": 6.1253,
    "Agriculture Gas": 2.4174,
    "Agriculture Livestock": 130.7592,
    "Agriculture 'Other'": 80.9687,
    "Agriculture Soils": 98.1658
   },
   "Commercial": {
    "Commercial Electricity": 107.3286,
    "Commercial Gas": 55.2363,
    "Commercial 'Other'": 23.2409
   },
   "Domestic": {
    "Domestic Electricity": 138.4438,
    "Domestic Gas": 406.3012,
    "Domestic 'Other'": 114.7335
   },
   "Industry": {
    "Industry Electricity": 32.5547,
    "Industry Gas": 27.2656,
    "Industry 'Other'": 73.5773,
    "Large Industrial Installations": 52.9158
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0222,
    "Net Emissions: Cropland mineral soils change": 55.6264,
    "Net Emissions: Forestry": -303.7909,
    "Net Emissions: Grassland mineral soils change": -69.4056,
    "Net Emissions: Other LULUCF": 2.359,
    "Net Emissions: Peatland": 34.8996,
    "Net Emissions: Settlements": 22.428
   },
   "Public Sector": {
    "Public Sector Electricity": 19.4808,
    "Public Sector Gas": 35.9168,
    "Public Sector 'Other'": 11.2164
   },
   "Transport": {
    "Diesel Railways": 12.915,
    "Road Transport (A roads)": 544.6303,
    "Road Transport (Minor roads)": 496.7838,
    "Road Transport (Motorways)": 273.9989,
    "Transport 'Other'": 19.1101
   },
   "Waste": {
    "Landfill": 33.6464,
    "Waste 'Other'": 56.7967
   }
  },
  "south-east-hampshire": {
   "Agriculture": {
    "Agriculture Electricity": 0.5581,
    "Agriculture Gas": 0.1501,
    "Agriculture Livestock": 12.8088,
    "Agriculture 'Other'": 7.5887,
    "Agriculture Soils": 8.226
   },
   "Commercial": {
    "Commercial Electricity": 96.0368,
    "Commercial Gas": 72.3102,
    "Commercial 'Other'": 14.4656
   },
   "Domestic": {
    "Domestic Electricity": 119.7078,
    "Domestic Gas": 407.7913,
    "Domestic 'Other'": 24.9356
   },
   "Industry": {
    "Industry Electricity": 32.0637,
    "Industry Gas": 40.2735,
    "Industry 'Other'": 68.1065,
    "Large Industrial Installations": 7.0452
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0017,
    "Net Emissions: Cropland mineral soils change": 4.1873,
    "Net Emissions: Forestry": -21.3677,
    "Net Emissions: Grassland mineral soils change": -6.651,
    "Net Emissions: Other LULUCF": 0.1909,
    "Net Emissions: Peatland": 0.7106,
    "Net Emissions: Settlements": 12.8026
   },
   "Public Sector": {
    "Public Sector Electricity": 24.7711,
    "Public Sector Gas": 29.7448,
    "Public Sector 'Other'": 11.7663
   },
   "Transport": {
    "Diesel Railways": 1.9014,
    "Road Transport (A roads)": 218.2045,
    "Road Transport (Minor roads)": 275.707,
    "Road Transport (Motorways)": 164.2929,
    "Transport 'Other'": 9.5291
   },
   "Waste": {
    "Landfill": 39.5675,
    "Waste 'Other'": 63.404
   }
  },
  "south-west-hampshire": {
   "Agriculture": {
    "Agriculture Electricity": 0.4913,
    "Agriculture Gas": 0.4997,
    "Agriculture Livestock": 7.9869,
    "Agriculture 'Other'": 4.4235,
    "Agriculture Soils": 5.7154
   },
   "Commercial": {
    "Commercial Electricity": 74.8888,
    "Commercial Gas": 42.396,
    "Commercial 'Other'": 11.6958
   },
   "Domestic": {
    "Domestic Electricity": 88.6252,
    "Domestic Gas": 264.307,
    "Domestic 'Other'": 19.0949
   },
   "Industry": {
    "Industry Electricity": 26.7536,
    "Industry Gas": 24.8303,
    "Industry 'Other'": 44.0726,
    "Large Industrial Installations": 0.7922
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0011,
    "Net Emissions: Cropland mineral soils change": 2.6648,
    "Net Emissions: Forestry": -13.8977,
    "Net Emissions: Grassland mineral soils change": -3.7059,
    "Net Emissions: Other LULUCF": 0.0878,
    "Net Emissions: Peatland": 8.1592,
    "Net Emissions: Settlements": 7.9376
   },
   "Public Sector": {
    "Public Sector Electricity": 15.1734,
    "Public Sector Gas": 47.6263,
    "Public Sector 'Other'": 7.6228
   },
   "Transport": {
    "Diesel Railways": 6.1488,
    "Road Transport (A roads)": 122.9488,
    "Road Transport (Minor roads)": 198.5643,
    "Road Transport (Motorways)": 147.3557,
    "Transport 'Other'": 26.7035
   },
   "Waste": {
    "Landfill": 17.3973,
    "Waste 'Other'": 45.0625
   }
  },
  "isle-of-wight": {
   "Agriculture": {
    "Agriculture Electricity": 1.4661,
    "Agriculture Gas": 23.9071,
    "Agriculture Livestock": 24.108,
    "Agriculture 'Other'": 10.6513,
    "Agriculture Soils": 9.9896
   },
   "Commercial": {
    "Commercial Electricity": 24.8625,
    "Commercial Gas": 26.2899,
    "Commercial 'Other'": 5.3711
   },
   "Domestic": {
    "Domestic Electricity": 35.8501,
    "Domestic Gas": 104.329,
    "Domestic 'Other'": 17.7251
   },
   "Industry": {
    "Industry Electricity": 4.7009,
    "Industry Gas": 10.4219,
    "Industry 'Other'": 13.0011,
    "Large Industrial Installations": 1.4463
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0023,
    "Net Emissions: Cropland mineral soils change": 6.6873,
    "Net Emissions: Forestry": -29.2605,
    "Net Emissions: Grassland mineral soils change": -13.1443,
    "Net Emissions: Other LULUCF": 0.3605,
    "Net Emissions: Peatland": 1.9836,
    "Net Emissions: Settlements": 5.3328
   },
   "Public Sector": {
    "Public Sector Electricity": 5.3095,
    "Public Sector Gas": 17.7145,
    "Public Sector 'Other'": 1.9518
   },
   "Transport": {
    "Road Transport (A roads)": 59.7716,
    "Road Transport (Minor roads)": 48.7289,
    "Transport 'Other'": 1.2343
   },
   "Waste": {
    "Landfill": 24.312,
    "Waste 'Other'": 12.9821
   }
  },
  "portsmouth": {
   "Agriculture": {
    "Agriculture Electricity": 0.0404,
    "Agriculture Livestock": 1.8448,
    "Agriculture 'Other'": 0.4381,
    "Agriculture Soils": 0.609
   },
   "Commercial": {
    "Commercial Electricity": 45.3531,
    "Commercial Gas": 42.9509,
    "Commercial 'Other'": 6.803
   },
   "Domestic": {
    "Domestic Electricity": 41.3316,
    "Domestic Gas": 139.4848,
    "Domestic 'Other'": 5.81
   },
   "Industry": {
    "Industry Electricity": 10.2384,
    "Industry Gas": 30.3361,
    "Industry 'Other'": 26.1581,
    "Large Industrial Installations": 4.3348
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0,
    "Net Emissions: Cropland mineral soils change": 0.053,
    "Net Emissions: Forestry": 0.0349,
    "Net Emissions: Grassland mineral soils change": -0.6378,
    "Net Emissions: Other LULUCF": -0.0001,
    "Net Emissions: Peatland": 0.0097,
    "Net Emissions: Settlements": 2.9712
   },
   "Public Sector": {
    "Public Sector Electricity": 15.7603,
    "Public Sector Gas": 11.5436,
    "Public Sector 'Other'": 7.2423
   },
   "Transport": {
    "Diesel Railways": 0.8363,
    "Road Transport (A roads)": 81.6255,
    "Road Transport (Minor roads)": 92.9907,
    "Road Transport (Motorways)": 55.6017,
    "Transport 'Other'": 3.3572
   },
   "Waste": {
    "Landfill": 16.925,
    "Waste 'Other'": 8.9037
   }
  },
  "southampton": {
   "Agriculture": {
    "Agriculture Electricity": 0.067,
    "Agriculture Gas": 0.0471,
    "Agriculture Livestock": 0.4294,
    "Agriculture 'Other'": 0.2789,
    "Agriculture Soils": 0.2129
   },
   "Commercial": {
    "Commercial Electricity": 51.7029,
    "Commercial Gas": 25.2183,
    "Commercial 'Other'": 6.9502
   },
   "Domestic": {
    "Domestic Electricity": 54.9675,
    "Domestic Gas": 147.9166,
    "Domestic 'Other'": 7.117
   },
   "Industry": {
    "Industry Electricity": 9.0151,
    "Industry Gas": 16.6498,
    "Industry 'Other'": 24.1651,
    "Large Industrial Installations": 0.6737
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0,
    "Net Emissions: Cropland mineral soils change": 0.0164,
    "Net Emissions: Forestry": -1.9024,
    "Net Emissions: Grassland mineral soils change": -0.2463,
    "Net Emissions: Other LULUCF": -0.0026,
    "Net Emissions: Peatland": 0.3855,
    "Net Emissions: Settlements": 3.9732
   },
   "Public Sector": {
    "Public Sector Electricity": 11.6688,
    "Public Sector Gas": 39.2877,
    "Public Sector 'Other'": 5.8171
   },
   "Transport": {
    "Diesel Railways": 3.522,
    "Road Transport (A roads)": 77.0297,
    "Road Transport (Minor roads)": 113.2791,
    "Road Transport (Motorways)": 16.1667,
    "Transport 'Other'": 19.9237
   },
   "Waste": {
    "Landfill": 10.3227,
    "Waste 'Other'": 29.9324
   }
  },
  "hampshire": {
   "Agriculture": {
    "Agriculture Electricity": 10.6366,
    "Agriculture Gas": 4.3159,
    "Agriculture Livestock": 183.237,
    "Agriculture 'Other'": 125.8006,
    "Agriculture Soils": 147.2834
   },
   "Commercial": {
    "Commercial Electricity": 281.3784,
    "Commercial Gas": 156.9119,
    "Commercial 'Other'": 51.5734
   },
   "Domestic": {
    "Domestic Electricity": 341.8408,
    "Domestic Gas": 1101.4799,
    "Domestic 'Other'": 195.8088
   },
   "Industry": {
    "Industry Electricity": 97.5217,
    "Industry Gas": 56.6084,
    "Industry 'Other'": 180.8757,
    "Large Industrial Installations": 56.3766
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0345,
    "Net Emissions: Cropland mineral soils change": 85.4612,
    "Net Emissions: Forestry": -441.3332,
    "Net Emissions: Grassland mineral soils change": -99.4045,
    "Net Emissions: Other LULUCF": 2.8919,
    "Net Emissions: Peatland": 51.3954,
    "Net Emissions: Settlements": 46.6823
   },
   "Public Sector": {
    "Public Sector Electricity": 41.8108,
    "Public Sector Gas": 82.8428,
    "Public Sector 'Other'": 24.5269
   },
   "Transport": {
    "Diesel Railways": 33.0426,
    "Road Transport (A roads)": 995.1684,
    "Road Transport (Minor roads)": 1012.5245,
    "Road Transport (Motorways)": 736.3848,
    "Transport 'Other'": 48.1869
   },
   "Waste": {
    "Landfill": 94.8074,
    "Waste 'Other'": 192.0213
   }
  },
  "winchester": {
   "Agriculture": {
    "Agriculture Electricity": 1.595,
    "Agriculture Gas": 0.3857,
    "Agriculture Livestock": 49.2684,
    "Agriculture 'Other'": 29.0611,
    "Agriculture Soils": 37.5457
   },
   "Commercial": {
    "Commercial Electricity": 35.07,
    "Commercial Gas": 22.4725,
    "Commercial 'Other'": 5.7461
   },
   "Domestic": {
    "Domestic Electricity": 34.9255,
    "Domestic Gas": 99.8186,
    "Domestic 'Other'": 29.7955
   },
   "Industry": {
    "Industry Electricity": 6.2682,
    "Industry Gas": 1.3307,
    "Industry 'Other'": 25.1599
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0086,
    "Net Emissions: Cropland mineral soils change": 20.2274,
    "Net Emissions: Forestry": -57.9718,
    "Net Emissions: Grassland mineral soils change": -17.5486,
    "Net Emissions: Other LULUCF": 0.773,
    "Net Emissions: Peatland": 8.386,
    "Net Emissions: Settlements": 5.2208
   },
   "Public Sector": {
    "Public Sector Electricity": 7.9375,
    "Public Sector Gas": 15.8865,
    "Public Sector 'Other'": 5.0519
   },
   "Transport": {
    "Diesel Railways": 6.0136,
    "Road Transport (A roads)": 109.0615,
    "Road Transport (Minor roads)": 126.1242,
    "Road Transport (Motorways)": 146.6629,
    "Transport 'Other'": 5.9436
   },
   "Waste": {
    "Landfill": 6.8209,
    "Waste 'Other'": 14.1025
   }
  },
  "east-hampshire": {
   "Agriculture": {
    "Agriculture Electricity": 1.2693,
    "Agriculture Gas": 0.2792,
    "Agriculture Livestock": 25.4181,
    "Agriculture 'Other'": 19.2891,
    "Agriculture Soils": 21.4509
   },
   "Commercial": {
    "Commercial Electricity": 15.8213,
    "Commercial Gas": 10.1105,
    "Commercial 'Other'": 4.6169
   },
   "Domestic": {
    "Domestic Electricity": 34.8847,
    "Domestic Gas": 106.8029,
    "Domestic 'Other'": 24.5095
   },
   "Industry": {
    "Industry Electricity": 6.1497,
    "Industry Gas": 0.814,
    "Industry 'Other'": 16.3282
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.005,
    "Net Emissions: Cropland mineral soils change": 12.5404,
    "Net Emissions: Forestry": -71.9559,
    "Net Emissions: Grassland mineral soils change": -13.8882,
    "Net Emissions: Other LULUCF": 0.335,
    "Net Emissions: Peatland": 0.0,
    "Net Emissions: Settlements": 4.8335
   },
   "Public Sector": {
    "Public Sector Electricity": 2.9836,
    "Public Sector Gas": 7.4395,
    "Public Sector 'Other'": 1.5838
   },
   "Transport": {
    "Diesel Railways": 0.1808,
    "Road Transport (A roads)": 145.7835,
    "Road Transport (Minor roads)": 116.2897,
    "Road Transport (Motorways)": 10.2473,
    "Transport 'Other'": 4.5273
   },
   "Waste": {
    "Landfill": 12.8143,
    "Waste 'Other'": 13.0909
   }
  },
  "new-forest": {
   "Agriculture": {
    "Agriculture Electricity": 2.2495,
    "Agriculture Gas": 1.6413,
    "Agriculture Livestock": 32.7519,
    "Agriculture 'Other'": 13.2482,
    "Agriculture Soils": 12.5781
   },
   "Commercial": {
    "Commercial Electricity": 36.8575,
    "Commercial Gas": 12.0103,
    "Commercial 'Other'": 7.896
   },
   "Domestic": {
    "Domestic Electricity": 45.1331,
    "Domestic Gas": 147.7612,
    "Domestic 'Other'": 25.9697
   },
   "Industry": {
    "Industry Electricity": 10.9042,
    "Industry Gas": 13.8812,
    "Industry 'Other'": 23.0901,
    "Large Industrial Installations": 51.98
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0023,
    "Net Emissions: Cropland mineral soils change": 6.7761,
    "Net Emissions: Forestry": -136.2972,
    "Net Emissions: Grassland mineral soils change": -25.6208,
    "Net Emissions: Other LULUCF": 0.717,
    "Net Emissions: Peatland": 0.2557,
    "Net Emissions: Settlements": 8.9399
   },
   "Public Sector": {
    "Public Sector Electricity": 5.0475,
    "Public Sector Gas": 6.6835,
    "Public Sector 'Other'": 2.7056
   },
   "Transport": {
    "Diesel Railways": 2.3026,
    "Road Transport (A roads)": 174.5633,
    "Road Transport (Minor roads)": 180.3624,
    "Road Transport (Motorways)": 35.6561,
    "Transport 'Other'": 4.8585
   },
   "Waste": {
    "Landfill": 9.0822,
    "Waste 'Other'": 17.932
   }
  },
  "test-valley": {
   "Agriculture": {
    "Agriculture Electricity": 1.4378,
    "Agriculture Gas": 0.1918,
    "Agriculture Livestock": 32.6891,
    "Agriculture 'Other'": 26.4773,
    "Agriculture Soils": 35.2653
   },
   "Commercial": {
    "Commercial Electricity": 26.1623,
    "Commercial Gas": 14.6154,
    "Commercial 'Other'": 6.6955
   },
   "Domestic": {
    "Domestic Electricity": 34.448,
    "Domestic Gas": 82.7274,
    "Domestic 'Other'": 44.5481
   },
   "Industry": {
    "Industry Electricity": 11.8071,
    "Industry Gas": 12.8565,
    "Industry 'Other'": 14.0967,
    "Large Industrial Installations": 1.0538
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0083,
    "Net Emissions: Cropland mineral soils change": 21.1771,
    "Net Emissions: Forestry": -58.4111,
    "Net Emissions: Grassland mineral soils change": -17.177,
    "Net Emissions: Other LULUCF": 0.6892,
    "Net Emissions: Peatland": 29.7838,
    "Net Emissions: Settlements": 4.9829
   },
   "Public Sector": {
    "Public Sector Electricity": 4.7647,
    "Public Sector Gas": 8.5711,
    "Public Sector 'Other'": 2.5628
   },
   "Transport": {
    "Diesel Railways": 5.1658,
    "Road Transport (A roads)": 162.1719,
    "Road Transport (Minor roads)": 110.2034,
    "Road Transport (Motorways)": 97.5403,
    "Transport 'Other'": 5.3299
   },
   "Waste": {
    "Landfill": 8.3295,
    "Waste 'Other'": 16.1647
   }
  },
  "basingstoke-and-deane": {
   "Agriculture": {
    "Agriculture Electricity": 2.8108,
    "Agriculture Gas": 0.5218,
    "Agriculture Livestock": 26.4781,
    "Agriculture 'Other'": 27.3211,
    "Agriculture Soils": 29.7741
   },
   "Commercial": {
    "Commercial Electricity": 40.3129,
    "Commercial Gas": 23.8475,
    "Commercial 'Other'": 7.785
   },
   "Domestic": {
    "Domestic Electricity": 45.673,
    "Domestic Gas": 135.3595,
    "Domestic 'Other'": 37.8374
   },
   "Industry": {
    "Industry Electricity": 13.0728,
    "Industry Gas": 6.11,
    "Industry 'Other'": 23.3218,
    "Large Industrial Installations": 0.5755
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0084,
    "Net Emissions: Cropland mineral soils change": 19.6642,
    "Net Emissions: Forestry": -63.1176,
    "Net Emissions: Grassland mineral soils change": -14.889,
    "Net Emissions: Other LULUCF": 0.2979,
    "Net Emissions: Peatland": 7.1082,
    "Net Emissions: Settlements": 4.7998
   },
   "Public Sector": {
    "Public Sector Electricity": 5.1432,
    "Public Sector Gas": 7.0028,
    "Public Sector 'Other'": 3.7549
   },
   "Transport": {
    "Diesel Railways": 12.5172,
    "Road Transport (A roads)": 176.561,
    "Road Transport (Minor roads)": 130.2018,
    "Road Transport (Motorways)": 119.9231,
    "Transport 'Other'": 6.2068
   },
   "Waste": {
    "Landfill": 14.2012,
    "Waste 'Other'": 39.9016
   }
  },
  "hart": {
   "Agriculture": {
    "Agriculture Electricity": 0.7175,
    "Agriculture Gas": 0.553,
    "Agriculture Livestock": 6.9931,
    "Agriculture 'Other'": 5.988,
    "Agriculture Soils": 5.906
   },
   "Commercial": {
    "Commercial Electricity": 38.4409,
    "Commercial Gas": 12.0277,
    "Commercial 'Other'": 3.5589
   },
   "Domestic": {
    "Domestic Electricity": 25.2032,
    "Domestic Gas": 97.3286,
    "Domestic 'Other'": 8.6246
   },
   "Industry": {
    "Industry Electricity": 2.0022,
    "Industry Gas": 0.8652,
    "Industry 'Other'": 10.3889,
    "Large Industrial Installations": 0.0563
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0013,
    "Net Emissions: Cropland mineral soils change": 3.3309,
    "Net Emissions: Forestry": -36.3852,
    "Net Emissions: Grassland mineral soils change": -5.2528,
    "Net Emissions: Other LULUCF": -0.0336,
    "Net Emissions: Peatland": 0.9131,
    "Net Emissions: Settlements": 3.3863
   },
   "Public Sector": {
    "Public Sector Electricity": 2.012,
    "Public Sector Gas": 6.6889,
    "Public Sector 'Other'": 1.6127
   },
   "Transport": {
    "Diesel Railways": 2.2695,
    "Road Transport (A roads)": 39.3229,
    "Road Transport (Minor roads)": 70.19,
    "Road Transport (Motorways)": 81.6942,
    "Transport 'Other'": 2.7166
   },
   "Waste": {
    "Landfill": 7.4846,
    "Waste 'Other'": 16.9784
   }
  },
  "rushmoor": {
   "Agriculture": {
    "Agriculture Electricity": 0.041,
    "Agriculture Gas": 0.221,
    "Agriculture Livestock": 0.4851,
    "Agriculture 'Other'": 0.2275,
    "Agriculture Soils": 0.318
   },
   "Commercial": {
    "Commercial Electricity": 21.4264,
    "Commercial Gas": 19.2634,
    "Commercial 'Other'": 4.5805
   },
   "Domestic": {
    "Domestic Electricity": 20.4869,
    "Domestic Gas": 77.7936,
    "Domestic 'Other'": 3.5096
   },
   "Industry": {
    "Industry Electricity": 10.3281,
    "Industry Gas": 4.2497,
    "Industry 'Other'": 11.7318
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0,
    "Net Emissions: Cropland mineral soils change": 0.0571,
    "Net Emissions: Forestry": -4.6415,
    "Net Emissions: Grassland mineral soils change": -0.3844,
    "Net Emissions: Other LULUCF": -0.0129,
    "Net Emissions: Settlements": 2.2724
   },
   "Public Sector": {
    "Public Sector Electricity": 2.6594,
    "Public Sector Gas": 6.6946,
    "Public Sector 'Other'": 1.6133
   },
   "Transport": {
    "Diesel Railways": 1.6489,
    "Road Transport (A roads)": 52.1561,
    "Road Transport (Minor roads)": 47.3475,
    "Road Transport (Motorways)": 20.8884,
    "Transport 'Other'": 7.2018
   },
   "Waste": {
    "Landfill": 9.758,
    "Waste 'Other'": 8.7141
   }
  },
  "fareham": {
   "Agriculture": {
    "Agriculture Electricity": 0.0982,
    "Agriculture Gas": 0.0012,
    "Agriculture Livestock": 1.6342,
    "Agriculture 'Other'": 1.878,
    "Agriculture Soils": 1.627
   },
   "Commercial": {
    "Commercial Electricity": 21.9196,
    "Commercial Gas": 9.1884,
    "Commercial 'Other'": 2.5057
   },
   "Domestic": {
    "Domestic Electricity": 25.3824,
    "Domestic Gas": 92.6849,
    "Domestic 'Other'": 5.8608
   },
   "Industry": {
    "Industry Electricity": 9.2374,
    "Industry Gas": 8.0428,
    "Industry 'Other'": 14.7586,
    "Large Industrial Installations": 1.811
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0004,
    "Net Emissions: Cropland mineral soils change": 1.0029,
    "Net Emissions: Forestry": -4.0256,
    "Net Emissions: Grassland mineral soils change": -1.5446,
    "Net Emissions: Other LULUCF": 0.0684,
    "Net Emissions: Peatland": 0.04,
    "Net Emissions: Settlements": 3.8073
   },
   "Public Sector": {
    "Public Sector Electricity": 3.2397,
    "Public Sector Gas": 7.2572,
    "Public Sector 'Other'": 2.2447
   },
   "Transport": {
    "Diesel Railways": 0.8205,
    "Road Transport (A roads)": 42.9844,
    "Road Transport (Minor roads)": 57.668,
    "Road Transport (Motorways)": 78.9336,
    "Transport 'Other'": 2.2266
   },
   "Waste": {
    "Landfill": 11.1462,
    "Waste 'Other'": 21.8931
   }
  },
  "gosport": {
   "Agriculture": {
    "Agriculture Electricity": 0.002,
    "Agriculture Livestock": 0.8698,
    "Agriculture 'Other'": 0.2191,
    "Agriculture Soils": 0.2007
   },
   "Commercial": {
    "Commercial Electricity": 9.1521,
    "Commercial Gas": 10.5314,
    "Commercial 'Other'": 1.5904
   },
   "Domestic": {
    "Domestic Electricity": 17.7411,
    "Domestic Gas": 53.749,
    "Domestic 'Other'": 2.8907
   },
   "Industry": {
    "Industry Electricity": 5.5225,
    "Industry Gas": 0.4269,
    "Industry 'Other'": 6.0385,
    "Large Industrial Installations": 0.1248
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0,
    "Net Emissions: Cropland mineral soils change": 0.0215,
    "Net Emissions: Forestry": -0.587,
    "Net Emissions: Grassland mineral soils change": -0.3819,
    "Net Emissions: Other LULUCF": 0.0101,
    "Net Emissions: Peatland": 0.4701,
    "Net Emissions: Settlements": 1.7555
   },
   "Public Sector": {
    "Public Sector Electricity": 2.7077,
    "Public Sector Gas": 3.7954,
    "Public Sector 'Other'": 0.6079
   },
   "Transport": {
    "Road Transport (A roads)": 10.3785,
    "Road Transport (Minor roads)": 42.4312,
    "Transport 'Other'": 1.3371
   },
   "Waste": {
    "Landfill": 3.5731,
    "Waste 'Other'": 2.7574
   }
  },
  "havant": {
   "Agriculture": {
    "Agriculture Electricity": 0.1522,
    "Agriculture Gas": 0.0897,
    "Agriculture Livestock": 2.7521,
    "Agriculture 'Other'": 0.9114,
    "Agriculture Soils": 1.0639
   },
   "Commercial": {
    "Commercial Electricity": 15.9589,
    "Commercial Gas": 7.3037,
    "Commercial 'Other'": 2.6025
   },
   "Domestic": {
    "Domestic Electricity": 28.1626,
    "Domestic Gas": 100.3273,
    "Domestic 'Other'": 5.2732
   },
   "Industry": {
    "Industry Electricity": 5.8129,
    "Industry Gas": 1.2905,
    "Industry 'Other'": 17.6322,
    "Large Industrial Installations": 0.7747
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0001,
    "Net Emissions: Cropland mineral soils change": 0.3865,
    "Net Emissions: Forestry": -2.4854,
    "Net Emissions: Grassland mineral soils change": -1.1811,
    "Net Emissions: Other LULUCF": 0.0345,
    "Net Emissions: Settlements": 3.2776
   },
   "Public Sector": {
    "Public Sector Electricity": 2.3444,
    "Public Sector Gas": 5.4446,
    "Public Sector 'Other'": 1.2707
   },
   "Transport": {
    "Diesel Railways": 0.0752,
    "Road Transport (A roads)": 54.4256,
    "Road Transport (Minor roads)": 58.7613,
    "Road Transport (Motorways)": 24.5721,
    "Transport 'Other'": 1.656
   },
   "Waste": {
    "Landfill": 5.4554,
    "Waste 'Other'": 27.1666
   }
  },
  "eastleigh": {
   "Agriculture": {
    "Agriculture Electricity": 0.2634,
    "Agriculture Gas": 0.4311,
    "Agriculture Livestock": 3.8971,
    "Agriculture 'Other'": 1.1798,
    "Agriculture Soils": 1.5536
   },
   "Commercial": {
    "Commercial Electricity": 20.2564,
    "Commercial Gas": 15.5411,
    "Commercial 'Other'": 3.9959
   },
   "Domestic": {
    "Domestic Electricity": 29.8003,
    "Domestic Gas": 107.127,
    "Domestic 'Other'": 6.9896
   },
   "Industry": {
    "Industry Electricity": 16.4164,
    "Industry Gas": 6.7409,
    "Industry 'Other'": 18.329,
    "Large Industrial Installations": 0.0006
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": 0.0001,
    "Net Emissions: Cropland mineral soils change": 0.277,
    "Net Emissions: Forestry": -5.4547,
    "Net Emissions: Grassland mineral soils change": -1.5361,
    "Net Emissions: Other LULUCF": 0.0132,
    "Net Emissions: Peatland": 4.4386,
    "Net Emissions: Settlements": 3.4064
   },
   "Public Sector": {
    "Public Sector Electricity": 2.971,
    "Public Sector Gas": 7.3788,
    "Public Sector 'Other'": 1.5187
   },
   "Transport": {
    "Diesel Railways": 2.0484,
    "Road Transport (A roads)": 27.7597,
    "Road Transport (Minor roads)": 72.945,
    "Road Transport (Motorways)": 120.2668,
    "Transport 'Other'": 6.183
   },
   "Waste": {
    "Landfill": 6.1419,
    "Waste 'Other'": 13.3201
   }
  },
  "gwp20": {
   "hampshire-solent": {
    "Agriculture": {
     "Agriculture Electricity": 13.0196,
     "Agriculture Gas": 29.5295,
     "Agriculture Livestock": 576.2668,
     "Agriculture 'Other'": 139.0183,
     "Agriculture Soils": 157.5771
    },
    "Commercial": {
     "Commercial Electricity": 430.0399,
     "Commercial Gas": 262.5687,
     "Commercial 'Other'": 75.3944
    },
    "Domestic": {
     "Domestic Electricity": 505.4208,
     "Domestic Gas": 1559.7274,
     "Domestic 'Other'": 265.2959
    },
    "Industry": {
     "Industry Electricity": 129.5312,
     "Industry Gas": 119.0951,
     "Industry 'Other'": 253.8318,
     "Large Industrial Installations": 64.3375
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0368,
     "Net Emissions: Cropland mineral soils change": 92.2007,
     "Net Emissions: Forestry": -472.2481,
     "Net Emissions: Grassland mineral soils change": -113.4329,
     "Net Emissions: Other LULUCF": 3.2714,
     "Net Emissions: Peatland": 67.4472,
     "Net Emissions: Settlements": 58.9408
    },
    "Public Sector": {
     "Public Sector Electricity": 79.493,
     "Public Sector Gas": 158.1324,
     "Public Sector 'Other'": 41.3132
    },
    "Transport": {
     "Diesel Railways": 37.6173,
     "Road Transport (A roads)": 1221.4532,
     "Road Transport (Minor roads)": 1276.6552,
     "Road Transport (Motorways)": 813.0917,
     "Transport 'Other'": 74.2302
    },
    "Waste": {
     "Landfill": 439.1011,
     "Waste 'Other'": 493.0709
    }
   },
   "north-hampshire": {
    "Agriculture": {
     "Agriculture Electricity": 3.8059,
     "Agriculture Gas": 1.3534,
     "Agriculture Livestock": 92.7447,
     "Agriculture 'Other'": 33.9508,
     "Agriculture Soils": 35.8812
    },
    "Commercial": {
     "Commercial Electricity": 106.8232,
     "Commercial Gas": 57.5948,
     "Commercial 'Other'": 16.9145
    },
    "Domestic": {
     "Domestic Electricity": 97.4215,
     "Domestic Gas": 324.3126,
     "Domestic 'Other'": 57.8016
    },
    "Industry": {
     "Industry Electricity": 27.0876,
     "Industry Gas": 11.7251,
     "Industry 'Other'": 46.7665,
     "Large Industrial Installations": 0.7849
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0097,
     "Net Emissions: Cropland mineral soils change": 23.0481,
     "Net Emissions: Forestry": -104.0971,
     "Net Emissions: Grassland mineral soils change": -20.5261,
     "Net Emissions: Other LULUCF": 0.2514,
     "Net Emissions: Peatland": 9.6265,
     "Net Emissions: Settlements": 10.4551
    },
    "Public Sector": {
     "Public Sector Electricity": 10.4653,
     "Public Sector Gas": 21.2945,
     "Public Sector 'Other'": 7.2642
    },
    "Transport": {
     "Diesel Railways": 16.5311,
     "Road Transport (A roads)": 269.7681,
     "Road Transport (Minor roads)": 249.504,
     "Road Transport (Motorways)": 223.8645,
     "Transport 'Other'": 16.3869
    },
    "Waste": {
     "Landfill": 94.3316,
     "Waste 'Other'": 142.6955
    }
   },
   "mid-hampshire": {
    "Agriculture": {
     "Agriculture Electricity": 6.5314,
     "Agriculture Gas": 2.5252,
     "Agriculture Livestock": 359.7092,
     "Agriculture 'Other'": 82.0648,
     "Agriculture Soils": 97.8421
    },
    "Commercial": {
     "Commercial Electricity": 114.4456,
     "Commercial Gas": 57.6969,
     "Commercial 'Other'": 24.6673
    },
    "Domestic": {
     "Domestic Electricity": 147.6242,
     "Domestic Gas": 424.4005,
     "Domestic 'Other'": 127.9693
    },
    "Industry": {
     "Industry Electricity": 34.7135,
     "Industry Gas": 28.48,
     "Industry 'Other'": 76.7676,
     "Large Industrial Installations": 53.8751
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0222,
     "Net Emissions: Cropland mineral soils change": 55.6159,
     "Net Emissions: Forestry": -303.6538,
     "Net Emissions: Grassland mineral soils change": -69.4057,
     "Net Emissions: Other LULUCF": 2.3768,
     "Net Emissions: Peatland": 44.2885,
     "Net Emissions: Settlements": 22.421
    },
    "Public Sector": {
     "Public Sector Electricity": 20.7727,
     "Public Sector Gas": 37.5167,
     "Public Sector 'Other'": 11.6756
    },
    "Transport": {
     "Diesel Railways": 12.9893,
     "Road Transport (A roads)": 547.9454,
     "Road Transport (Minor roads)": 500.1476,
     "Road Transport (Motorways)": 275.6664,
     "Transport 'Other'": 19.8711
    },
    "Waste": {
     "Landfill": 100.9392,
     "Waste 'Other'": 117.2129
    }
   },
   "south-east-hampshire": {
    "Agriculture": {
     "Agriculture Electricity": 0.5951,
     "Agriculture Gas": 0.1568,
     "Agriculture Livestock": 35.0092,
     "Agriculture 'Other'": 7.6929,
     "Agriculture Soils": 8.1983
    },
    "Commercial": {
     "Commercial Electricity": 102.4051,
     "Commercial Gas": 75.5314,
     "Commercial 'Other'": 15.5286
    },
    "Domestic": {
     "Domestic Electricity": 127.6457,
     "Domestic Gas": 425.9569,
     "Domestic 'Other'": 33.7185
    },
    "Industry": {
     "Industry Electricity": 34.1899,
     "Industry Gas": 42.0674,
     "Industry 'Other'": 70.9103,
     "Large Industrial Installations": 7.3986
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0017,
     "Net Emissions: Cropland mineral soils change": 4.1865,
     "Net Emissions: Forestry": -21.3581,
     "Net Emissions: Grassland mineral soils change": -6.651,
     "Net Emissions: Other LULUCF": 0.1949,
     "Net Emissions: Peatland": 0.9194,
     "Net Emissions: Settlements": 12.7986
    },
    "Public Sector": {
     "Public Sector Electricity": 26.4138,
     "Public Sector Gas": 31.0698,
     "Public Sector 'Other'": 12.3707
    },
    "Transport": {
     "Diesel Railways": 1.9125,
     "Road Transport (A roads)": 219.7186,
     "Road Transport (Minor roads)": 277.8383,
     "Road Transport (Motorways)": 165.3043,
     "Transport 'Other'": 9.7585
    },
    "Waste": {
     "Landfill": 118.7024,
     "Waste 'Other'": 119.2059
    }
   },
   "south-west-hampshire": {
    "Agriculture": {
     "Agriculture Electricity": 0.5239,
     "Agriculture Gas": 0.522,
     "Agriculture Livestock": 21.5517,
     "Agriculture 'Other'": 4.4822,
     "Agriculture Soils": 5.6963
    },
    "Commercial": {
     "Commercial Electricity": 79.8548,
     "Commercial Gas": 44.2846,
     "Commercial 'Other'": 12.6048
    },
    "Domestic": {
     "Domestic Electricity": 94.502,
     "Domestic Gas": 276.0809,
     "Domestic 'Other'": 24.7919
    },
    "Industry": {
     "Industry Electricity": 28.5276,
     "Industry Gas": 25.9364,
     "Industry 'Other'": 45.7317,
     "Large Industrial Installations": 0.8128
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0011,
     "Net Emissions: Cropland mineral soils change": 2.6643,
     "Net Emissions: Forestry": -13.8915,
     "Net Emissions: Grassland mineral soils change": -3.7059,
     "Net Emissions: Other LULUCF": 0.0878,
     "Net Emissions: Peatland": 10.1807,
     "Net Emissions: Settlements": 7.9351
    },
    "Public Sector": {
     "Public Sector Electricity": 16.1796,
     "Public Sector Gas": 49.7478,
     "Public Sector 'Other'": 7.9535
    },
    "Transport": {
     "Diesel Railways": 6.1844,
     "Road Transport (A roads)": 123.848,
     "Road Transport (Minor roads)": 200.096,
     "Road Transport (Motorways)": 148.2565,
     "Transport 'Other'": 26.9403
    },
    "Waste": {
     "Landfill": 52.192,
     "Waste 'Other'": 84.5007
    }
   },
   "isle-of-wight": {
    "Agriculture": {
     "Agriculture Electricity": 1.5633,
     "Agriculture Gas": 24.9721,
     "Agriculture Livestock": 67.2521,
     "Agriculture 'Other'": 10.8276,
     "Agriculture Soils": 9.9591
    },
    "Commercial": {
     "Commercial Electricity": 26.5111,
     "Commercial Gas": 27.461,
     "Commercial 'Other'": 5.6793
    },
    "Domestic": {
     "Domestic Electricity": 38.2273,
     "Domestic Gas": 108.9765,
     "Domestic 'Other'": 21.0146
    },
    "Industry": {
     "Industry Electricity": 5.0126,
     "Industry Gas": 10.8861,
     "Industry 'Other'": 13.6557,
     "Large Industrial Installations": 1.4661
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0023,
     "Net Emissions: Cropland mineral soils change": 6.6859,
     "Net Emissions: Forestry": -29.2475,
     "Net Emissions: Grassland mineral soils change": -13.1443,
     "Net Emissions: Other LULUCF": 0.3605,
     "Net Emissions: Peatland": 2.4321,
     "Net Emissions: Settlements": 5.3311
    },
    "Public Sector": {
     "Public Sector Electricity": 5.6616,
     "Public Sector Gas": 18.5036,
     "Public Sector 'Other'": 2.0491
    },
    "Transport": {
     "Road Transport (A roads)": 60.1731,
     "Road Transport (Minor roads)": 49.0692,
     "Transport 'Other'": 1.2735
    },
    "Waste": {
     "Landfill": 72.936,
     "Waste 'Other'": 29.4558
    }
   },
   "portsmouth": {
    "Agriculture": {
     "Agriculture Electricity": 0.0431,
     "Agriculture Livestock": 5.059,
     "Agriculture 'Other'": 0.4474,
     "Agriculture Soils": 0.6068
    },
    "Commercial": {
     "Commercial Electricity": 48.3605,
     "Commercial Gas": 44.8642,
     "Commercial 'Other'": 7.2876
    },
    "Domestic": {
     "Domestic Electricity": 44.0723,
     "Domestic Gas": 145.6984,
     "Domestic 'Other'": 8.1622
    },
    "Industry": {
     "Industry Electricity": 10.9173,
     "Industry Gas": 31.6874,
     "Industry 'Other'": 27.0426,
     "Large Industrial Installations": 4.646
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0,
     "Net Emissions: Cropland mineral soils change": 0.053,
     "Net Emissions: Forestry": 0.0349,
     "Net Emissions: Grassland mineral soils change": -0.6378,
     "Net Emissions: Other LULUCF": -0.0001,
     "Net Emissions: Peatland": 0.0205,
     "Net Emissions: Settlements": 2.9702
    },
    "Public Sector": {
     "Public Sector Electricity": 16.8054,
     "Public Sector Gas": 12.0579,
     "Public Sector 'Other'": 7.5666
    },
    "Transport": {
     "Diesel Railways": 0.8412,
     "Road Transport (A roads)": 82.1977,
     "Road Transport (Minor roads)": 93.7151,
     "Road Transport (Motorways)": 55.9438,
     "Transport 'Other'": 3.4153
    },
    "Waste": {
     "Landfill": 50.7749,
     "Waste 'Other'": 21.0797
    }
   },
   "southampton": {
    "Agriculture": {
     "Agriculture Electricity": 0.0714,
     "Agriculture Gas": 0.0492,
     "Agriculture Livestock": 1.1104,
     "Agriculture 'Other'": 0.2869,
     "Agriculture Soils": 0.2121
    },
    "Commercial": {
     "Commercial Electricity": 55.1313,
     "Commercial Gas": 26.3417,
     "Commercial 'Other'": 7.4869
    },
    "Domestic": {
     "Domestic Electricity": 58.6125,
     "Domestic Gas": 154.5057,
     "Domestic 'Other'": 9.8171
    },
    "Industry": {
     "Industry Electricity": 9.6128,
     "Industry Gas": 17.3915,
     "Industry 'Other'": 24.6255,
     "Large Industrial Installations": 0.6938
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0,
     "Net Emissions: Cropland mineral soils change": 0.0164,
     "Net Emissions: Forestry": -1.9015,
     "Net Emissions: Grassland mineral soils change": -0.2463,
     "Net Emissions: Other LULUCF": -0.0026,
     "Net Emissions: Peatland": 0.5153,
     "Net Emissions: Settlements": 3.972
    },
    "Public Sector": {
     "Public Sector Electricity": 12.4426,
     "Public Sector Gas": 41.0378,
     "Public Sector 'Other'": 6.0524
    },
    "Transport": {
     "Diesel Railways": 3.5424,
     "Road Transport (A roads)": 77.6186,
     "Road Transport (Minor roads)": 114.1667,
     "Road Transport (Motorways)": 16.2654,
     "Transport 'Other'": 20.0627
    },
    "Waste": {
     "Landfill": 30.9681,
     "Waste 'Other'": 53.3113
    }
   },
   "hampshire": {
    "Agriculture": {
     "Agriculture Electricity": 11.3418,
     "Agriculture Gas": 4.5082,
     "Agriculture Livestock": 502.8453,
     "Agriculture 'Other'": 127.4565,
     "Agriculture Soils": 146.7991
    },
    "Commercial": {
     "Commercial Electricity": 300.0369,
     "Commercial Gas": 163.9017,
     "Commercial 'Other'": 54.9406
    },
    "Domestic": {
     "Domestic Electricity": 364.5087,
     "Domestic Gas": 1150.5468,
     "Domestic 'Other'": 226.302
    },
    "Industry": {
     "Industry Electricity": 103.9884,
     "Industry Gas": 59.13,
     "Industry 'Other'": 188.508,
     "Large Industrial Installations": 57.5316
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0345,
     "Net Emissions: Cropland mineral soils change": 85.4454,
     "Net Emissions: Forestry": -441.1339,
     "Net Emissions: Grassland mineral soils change": -99.4046,
     "Net Emissions: Other LULUCF": 2.9136,
     "Net Emissions: Peatland": 64.4794,
     "Net Emissions: Settlements": 46.6675
    },
    "Public Sector": {
     "Public Sector Electricity": 44.5834,
     "Public Sector Gas": 86.5331,
     "Public Sector 'Other'": 25.6451
    },
    "Transport": {
     "Diesel Railways": 33.2337,
     "Road Transport (A roads)": 1001.4638,
     "Road Transport (Minor roads)": 1019.7041,
     "Road Transport (Motorways)": 740.8825,
     "Transport 'Other'": 49.4788
    },
    "Waste": {
     "Landfill": 284.4222,
     "Waste 'Other'": 389.224
    }
   },
   "winchester": {
    "Agriculture": {
     "Agriculture Electricity": 1.7007,
     "Agriculture Gas": 0.4029,
     "Agriculture Livestock": 136.1221,
     "Agriculture 'Other'": 29.3806,
     "Agriculture Soils": 37.4212
    },
    "Commercial": {
     "Commercial Electricity": 37.3956,
     "Commercial Gas": 23.4736,
     "Commercial 'Other'": 6.2251
    },
    "Domestic": {
     "Domestic Electricity": 37.2414,
     "Domestic Gas": 104.2651,
     "Domestic 'Other'": 32.9817
    },
    "Industry": {
     "Industry Electricity": 6.6839,
     "Industry Gas": 1.3899,
     "Industry 'Other'": 25.6516
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0086,
     "Net Emissions: Cropland mineral soils change": 20.2239,
     "Net Emissions: Forestry": -57.9459,
     "Net Emissions: Grassland mineral soils change": -17.5486,
     "Net Emissions: Other LULUCF": 0.773,
     "Net Emissions: Peatland": 10.541,
     "Net Emissions: Settlements": 5.2192
    },
    "Public Sector": {
     "Public Sector Electricity": 8.4639,
     "Public Sector Gas": 16.5941,
     "Public Sector 'Other'": 5.222
    },
    "Transport": {
     "Diesel Railways": 6.048,
     "Road Transport (A roads)": 109.7133,
     "Road Transport (Minor roads)": 126.9515,
     "Road Transport (Motorways)": 147.5522,
     "Transport 'Other'": 6.1687
    },
    "Waste": {
     "Landfill": 20.4626,
     "Waste 'Other'": 31.9378
    }
   },
   "east-hampshire": {
    "Agriculture": {
     "Agriculture Electricity": 1.3535,
     "Agriculture Gas": 0.2917,
     "Agriculture Livestock": 69.9498,
     "Agriculture 'Other'": 19.5419,
     "Agriculture Soils": 21.38
    },
    "Commercial": {
     "Commercial Electricity": 16.8705,
     "Commercial Gas": 10.5609,
     "Commercial 'Other'": 4.8622
    },
    "Domestic": {
     "Domestic Electricity": 37.198,
     "Domestic Gas": 111.5605,
     "Domestic 'Other'": 27.6646
    },
    "Industry": {
     "Industry Electricity": 6.5575,
     "Industry Gas": 0.8502,
     "Industry 'Other'": 17.3645
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.005,
     "Net Emissions: Cropland mineral soils change": 12.5381,
     "Net Emissions: Forestry": -71.9234,
     "Net Emissions: Grassland mineral soils change": -13.8882,
     "Net Emissions: Other LULUCF": 0.3568,
     "Net Emissions: Peatland": 0.0,
     "Net Emissions: Settlements": 4.832
    },
    "Public Sector": {
     "Public Sector Electricity": 3.1815,
     "Public Sector Gas": 7.7709,
     "Public Sector 'Other'": 1.6747
    },
    "Transport": {
     "Diesel Railways": 0.1818,
     "Road Transport (A roads)": 146.6633,
     "Road Transport (Minor roads)": 117.0878,
     "Road Transport (Motorways)": 10.3105,
     "Transport 'Other'": 4.9075
    },
    "Waste": {
     "Landfill": 38.4429,
     "Waste 'Other'": 25.4298
    }
   },
   "new-forest": {
    "Agriculture": {
     "Agriculture Electricity": 2.3986,
     "Agriculture Gas": 1.7145,
     "Agriculture Livestock": 90.4683,
     "Agriculture 'Other'": 13.5782,
     "Agriculture Soils": 12.5373
    },
    "Commercial": {
     "Commercial Electricity": 39.3015,
     "Commercial Gas": 12.5453,
     "Commercial 'Other'": 8.3305
    },
    "Domestic": {
     "Domestic Electricity": 48.1259,
     "Domestic Gas": 154.3435,
     "Domestic 'Other'": 30.4208
    },
    "Industry": {
     "Industry Electricity": 11.6273,
     "Industry Gas": 14.4995,
     "Industry 'Other'": 24.0236,
     "Large Industrial Installations": 52.936
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0023,
     "Net Emissions: Cropland mineral soils change": 6.7747,
     "Net Emissions: Forestry": -136.2354,
     "Net Emissions: Grassland mineral soils change": -25.6208,
     "Net Emissions: Other LULUCF": 0.717,
     "Net Emissions: Peatland": 1.5245,
     "Net Emissions: Settlements": 8.9371
    },
    "Public Sector": {
     "Public Sector Electricity": 5.3822,
     "Public Sector Gas": 6.9813,
     "Public Sector 'Other'": 2.8271
    },
    "Transport": {
     "Diesel Railways": 2.3157,
     "Road Transport (A roads)": 175.6407,
     "Road Transport (Minor roads)": 181.6081,
     "Road Transport (Motorways)": 35.8762,
     "Transport 'Other'": 4.9793
    },
    "Waste": {
     "Landfill": 27.2466,
     "Waste 'Other'": 34.2678
    }
   },
   "test-valley": {
    "Agriculture": {
     "Agriculture Electricity": 1.5332,
     "Agriculture Gas": 0.2003,
     "Agriculture Livestock": 88.8368,
     "Agriculture 'Other'": 26.755,
     "Agriculture Soils": 35.1491
    },
    "Commercial": {
     "Commercial Electricity": 27.8971,
     "Commercial Gas": 15.2664,
     "Commercial 'Other'": 7.059
    },
    "Domestic": {
     "Domestic Electricity": 36.7323,
     "Domestic Gas": 86.4126,
     "Domestic 'Other'": 48.0225
    },
    "Industry": {
     "Industry Electricity": 12.5901,
     "Industry Gas": 13.4292,
     "Industry 'Other'": 15.1406,
     "Large Industrial Installations": 1.0574
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0083,
     "Net Emissions: Cropland mineral soils change": 21.1729,
     "Net Emissions: Forestry": -58.385,
     "Net Emissions: Grassland mineral soils change": -17.177,
     "Net Emissions: Other LULUCF": 0.6892,
     "Net Emissions: Peatland": 36.5562,
     "Net Emissions: Settlements": 4.9813
    },
    "Public Sector": {
     "Public Sector Electricity": 5.0807,
     "Public Sector Gas": 8.9529,
     "Public Sector 'Other'": 2.672
    },
    "Transport": {
     "Diesel Railways": 5.196,
     "Road Transport (A roads)": 163.1624,
     "Road Transport (Minor roads)": 110.9416,
     "Road Transport (Motorways)": 98.1333,
     "Transport 'Other'": 5.4521
    },
    "Waste": {
     "Landfill": 24.9885,
     "Waste 'Other'": 34.7888
    }
   },
   "basingstoke-and-deane": {
    "Agriculture": {
     "Agriculture Electricity": 2.9971,
     "Agriculture Gas": 0.545,
     "Agriculture Livestock": 72.4057,
     "Agriculture 'Other'": 27.6572,
     "Agriculture Soils": 29.6775
    },
    "Commercial": {
     "Commercial Electricity": 42.9861,
     "Commercial Gas": 24.9098,
     "Commercial 'Other'": 8.2442
    },
    "Domestic": {
     "Domestic Electricity": 48.7017,
     "Domestic Gas": 141.3893,
     "Domestic 'Other'": 41.9908
    },
    "Industry": {
     "Industry Electricity": 13.9397,
     "Industry Gas": 6.3822,
     "Industry 'Other'": 24.0626,
     "Large Industrial Installations": 0.728
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0084,
     "Net Emissions: Cropland mineral soils change": 19.6607,
     "Net Emissions: Forestry": -63.0892,
     "Net Emissions: Grassland mineral soils change": -14.889,
     "Net Emissions: Other LULUCF": 0.2979,
     "Net Emissions: Peatland": 8.4247,
     "Net Emissions: Settlements": 4.7982
    },
    "Public Sector": {
     "Public Sector Electricity": 5.4843,
     "Public Sector Gas": 7.3148,
     "Public Sector 'Other'": 3.8999
    },
    "Transport": {
     "Diesel Railways": 12.5897,
     "Road Transport (A roads)": 177.6592,
     "Road Transport (Minor roads)": 131.1015,
     "Road Transport (Motorways)": 120.6568,
     "Transport 'Other'": 6.3471
    },
    "Waste": {
     "Landfill": 42.6036,
     "Waste 'Other'": 96.2709
    }
   },
   "hart": {
    "Agriculture": {
     "Agriculture Electricity": 0.765,
     "Agriculture Gas": 0.5776,
     "Agriculture Livestock": 19.069,
     "Agriculture 'Other'": 6.0624,
     "Agriculture Soils": 5.8869
    },
    "Commercial": {
     "Commercial Electricity": 40.99,
     "Commercial Gas": 12.5635,
     "Commercial 'Other'": 3.7894
    },
    "Domestic": {
     "Domestic Electricity": 26.8745,
     "Domestic Gas": 101.6643,
     "Domestic 'Other'": 10.7741
    },
    "Industry": {
     "Industry Electricity": 2.135,
     "Industry Gas": 0.9038,
     "Industry 'Other'": 10.7046,
     "Large Industrial Installations": 0.0569
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0013,
     "Net Emissions: Cropland mineral soils change": 3.3302,
     "Net Emissions: Forestry": -36.3684,
     "Net Emissions: Grassland mineral soils change": -5.2528,
     "Net Emissions: Other LULUCF": -0.0336,
     "Net Emissions: Peatland": 1.2018,
     "Net Emissions: Settlements": 3.3852
    },
    "Public Sector": {
     "Public Sector Electricity": 2.1453,
     "Public Sector Gas": 6.9868,
     "Public Sector 'Other'": 1.6802
    },
    "Transport": {
     "Diesel Railways": 2.2828,
     "Road Transport (A roads)": 39.57,
     "Road Transport (Minor roads)": 70.6822,
     "Road Transport (Motorways)": 82.1914,
     "Transport 'Other'": 2.7755
    },
    "Waste": {
     "Landfill": 22.4539,
     "Waste 'Other'": 29.4756
    }
   },
   "rushmoor": {
    "Agriculture": {
     "Agriculture Electricity": 0.0438,
     "Agriculture Gas": 0.2309,
     "Agriculture Livestock": 1.27,
     "Agriculture 'Other'": 0.2313,
     "Agriculture Soils": 0.3169
    },
    "Commercial": {
     "Commercial Electricity": 22.8472,
     "Commercial Gas": 20.1215,
     "Commercial 'Other'": 4.8808
    },
    "Domestic": {
     "Domestic Electricity": 21.8454,
     "Domestic Gas": 81.2591,
     "Domestic 'Other'": 5.0367
    },
    "Industry": {
     "Industry Electricity": 11.013,
     "Industry Gas": 4.4391,
     "Industry 'Other'": 11.9993
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0,
     "Net Emissions: Cropland mineral soils change": 0.0571,
     "Net Emissions: Forestry": -4.6394,
     "Net Emissions: Grassland mineral soils change": -0.3844,
     "Net Emissions: Other LULUCF": -0.0129,
     "Net Emissions: Settlements": 2.2716
    },
    "Public Sector": {
     "Public Sector Electricity": 2.8358,
     "Public Sector Gas": 6.9928,
     "Public Sector 'Other'": 1.6841
    },
    "Transport": {
     "Diesel Railways": 1.6586,
     "Road Transport (A roads)": 52.5388,
     "Road Transport (Minor roads)": 47.7204,
     "Road Transport (Motorways)": 21.0163,
     "Transport 'Other'": 7.2643
    },
    "Waste": {
     "Landfill": 29.2741,
     "Waste 'Other'": 16.9491
    }
   },
   "fareham": {
    "Agriculture": {
     "Agriculture Electricity": 0.1047,
     "Agriculture Gas": 0.0013,
     "Agriculture Livestock": 4.2181,
     "Agriculture 'Other'": 1.9065,
     "Agriculture Soils": 1.6217
    },
    "Commercial": {
     "Commercial Electricity": 23.3731,
     "Commercial Gas": 9.5977,
     "Commercial 'Other'": 2.7402
    },
    "Domestic": {
     "Domestic Electricity": 27.0655,
     "Domestic Gas": 96.8136,
     "Domestic 'Other'": 8.1424
    },
    "Industry": {
     "Industry Electricity": 9.85,
     "Industry Gas": 8.4011,
     "Industry 'Other'": 15.0942,
     "Large Industrial Installations": 1.8279
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0004,
     "Net Emissions: Cropland mineral soils change": 1.0027,
     "Net Emissions: Forestry": -4.0239,
     "Net Emissions: Grassland mineral soils change": -1.5446,
     "Net Emissions: Other LULUCF": 0.0684,
     "Net Emissions: Peatland": 0.0496,
     "Net Emissions: Settlements": 3.8061
    },
    "Public Sector": {
     "Public Sector Electricity": 3.4546,
     "Public Sector Gas": 7.5805,
     "Public Sector 'Other'": 2.3564
    },
    "Transport": {
     "Diesel Railways": 0.8253,
     "Road Transport (A roads)": 43.3004,
     "Road Transport (Minor roads)": 58.1165,
     "Road Transport (Motorways)": 79.419,
     "Transport 'Other'": 2.2753
    },
    "Waste": {
     "Landfill": 33.4386,
     "Waste 'Other'": 40.2269
    }
   },
   "gosport": {
    "Agriculture": {
     "Agriculture Electricity": 0.0021,
     "Agriculture Livestock": 2.401,
     "Agriculture 'Other'": 0.222,
     "Agriculture Soils": 0.2
    },
    "Commercial": {
     "Commercial Electricity": 9.759,
     "Commercial Gas": 11.0005,
     "Commercial 'Other'": 1.6816
    },
    "Domestic": {
     "Domestic Electricity": 18.9176,
     "Domestic Gas": 56.1433,
     "Domestic 'Other'": 4.1264
    },
    "Industry": {
     "Industry Electricity": 5.8887,
     "Industry Gas": 0.446,
     "Industry 'Other'": 6.3032,
     "Large Industrial Installations": 0.1263
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0,
     "Net Emissions: Cropland mineral soils change": 0.0215,
     "Net Emissions: Forestry": -0.5868,
     "Net Emissions: Grassland mineral soils change": -0.3819,
     "Net Emissions: Other LULUCF": 0.0101,
     "Net Emissions: Peatland": 0.6096,
     "Net Emissions: Settlements": 1.7549
    },
    "Public Sector": {
     "Public Sector Electricity": 2.8872,
     "Public Sector Gas": 3.9644,
     "Public Sector 'Other'": 0.6491
    },
    "Transport": {
     "Road Transport (A roads)": 10.4588,
     "Road Transport (Minor roads)": 42.7658,
     "Transport 'Other'": 1.3502
    },
    "Waste": {
     "Landfill": 10.7192,
     "Waste 'Other'": 6.1598
    }
   },
   "havant": {
    "Agriculture": {
     "Agriculture Electricity": 0.1623,
     "Agriculture Gas": 0.0937,
     "Agriculture Livestock": 7.6108,
     "Agriculture 'Other'": 0.922,
     "Agriculture Soils": 1.0602
    },
    "Commercial": {
     "Commercial Electricity": 17.0172,
     "Commercial Gas": 7.629,
     "Commercial 'Other'": 2.8002
    },
    "Domestic": {
     "Domestic Electricity": 30.0301,
     "Domestic Gas": 104.7965,
     "Domestic 'Other'": 7.5446
    },
    "Industry": {
     "Industry Electricity": 6.1984,
     "Industry Gas": 1.3479,
     "Industry 'Other'": 18.753,
     "Large Industrial Installations": 0.7984
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0001,
     "Net Emissions: Cropland mineral soils change": 0.3865,
     "Net Emissions: Forestry": -2.4843,
     "Net Emissions: Grassland mineral soils change": -1.1811,
     "Net Emissions: Other LULUCF": 0.0345,
     "Net Emissions: Settlements": 3.2766
    },
    "Public Sector": {
     "Public Sector Electricity": 2.4999,
     "Public Sector Gas": 5.6872,
     "Public Sector 'Other'": 1.3776
    },
    "Transport": {
     "Diesel Railways": 0.0756,
     "Road Transport (A roads)": 54.7977,
     "Road Transport (Minor roads)": 59.2222,
     "Road Transport (Motorways)": 24.7244,
     "Transport 'Other'": 1.6917
    },
    "Waste": {
     "Landfill": 16.3663,
     "Waste 'Other'": 46.4236
    }
   },
   "eastleigh": {
    "Agriculture": {
     "Agriculture Electricity": 0.2809,
     "Agriculture Gas": 0.4503,
     "Agriculture Livestock": 10.4937,
     "Agriculture 'Other'": 1.1993,
     "Agriculture Soils": 1.5483
    },
    "Commercial": {
     "Commercial Electricity": 21.5996,
     "Commercial Gas": 16.2334,
     "Commercial 'Other'": 4.3274
    },
    "Domestic": {
     "Domestic Electricity": 31.7764,
     "Domestic Gas": 111.8991,
     "Domestic 'Other'": 9.5975
    },
    "Industry": {
     "Industry Electricity": 17.505,
     "Industry Gas": 7.0412,
     "Industry 'Other'": 19.4108,
     "Large Industrial Installations": 0.0006
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": 0.0001,
     "Net Emissions: Cropland mineral soils change": 0.277,
     "Net Emissions: Forestry": -5.4523,
     "Net Emissions: Grassland mineral soils change": -1.5362,
     "Net Emissions: Other LULUCF": 0.0132,
     "Net Emissions: Peatland": 5.572,
     "Net Emissions: Settlements": 3.4053
    },
    "Public Sector": {
     "Public Sector Electricity": 3.1681,
     "Public Sector Gas": 7.7075,
     "Public Sector 'Other'": 1.6019
    },
    "Transport": {
     "Diesel Railways": 2.0602,
     "Road Transport (A roads)": 27.9591,
     "Road Transport (Minor roads)": 73.5065,
     "Road Transport (Motorways)": 121.0025,
     "Transport 'Other'": 6.2671
    },
    "Waste": {
     "Landfill": 18.4258,
     "Waste 'Other'": 27.2939
    }
   }
  }
 },
 "subsector_detail_previous_year": {
  "year": 2023,
  "hampshire-solent": {
   "Agriculture": {
    "Agriculture Electricity": 11.6647,
    "Agriculture Gas": 17.5204,
    "Agriculture Livestock": 214.9376,
    "Agriculture 'Other'": 123.8535,
    "Agriculture Soils": 166.7819
   },
   "Commercial": {
    "Commercial Electricity": 489.4743,
    "Commercial Gas": 248.7174,
    "Commercial 'Other'": 72.8409
   },
   "Domestic": {
    "Domestic Electricity": 562.2093,
    "Domestic Gas": 1386.0605,
    "Domestic 'Other'": 220.7582
   },
   "Industry": {
    "Industry Electricity": 143.6006,
    "Industry Gas": 114.7991,
    "Industry 'Other'": 262.6764,
    "Large Industrial Installations": 67.2341
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.8133,
    "Net Emissions: Cropland mineral soils change": 92.7236,
    "Net Emissions: Forestry": -478.1714,
    "Net Emissions: Grassland mineral soils change": -112.9523,
    "Net Emissions: Other LULUCF": 4.2011,
    "Net Emissions: Peatland": 53.8702,
    "Net Emissions: Settlements": 58.1229
   },
   "Public Sector": {
    "Public Sector Electricity": 84.7777,
    "Public Sector Gas": 151.5188,
    "Public Sector 'Other'": 32.4903
   },
   "Transport": {
    "Diesel Railways": 36.0293,
    "Road Transport (A roads)": 1218.2161,
    "Road Transport (Minor roads)": 1265.1536,
    "Road Transport (Motorways)": 821.3783,
    "Transport 'Other'": 66.4217
   },
   "Waste": {
    "Landfill": 187.076,
    "Waste 'Other'": 241.2022
   }
  },
  "north-hampshire": {
   "Agriculture": {
    "Agriculture Electricity": 3.4317,
    "Agriculture Gas": 0.4576,
    "Agriculture Livestock": 35.313,
    "Agriculture 'Other'": 30.0919,
    "Agriculture Soils": 37.9449
   },
   "Commercial": {
    "Commercial Electricity": 121.0981,
    "Commercial Gas": 53.4417,
    "Commercial 'Other'": 15.1599
   },
   "Domestic": {
    "Domestic Electricity": 107.5869,
    "Domestic Gas": 283.7294,
    "Domestic 'Other'": 48.3574
   },
   "Industry": {
    "Industry Electricity": 24.3864,
    "Industry Gas": 10.2629,
    "Industry 'Other'": 50.3096,
    "Large Industrial Installations": 0.6357
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.2149,
    "Net Emissions: Cropland mineral soils change": 23.1734,
    "Net Emissions: Forestry": -105.3836,
    "Net Emissions: Grassland mineral soils change": -20.44,
    "Net Emissions: Other LULUCF": 0.5067,
    "Net Emissions: Peatland": 8.0388,
    "Net Emissions: Settlements": 10.3755
   },
   "Public Sector": {
    "Public Sector Electricity": 12.4536,
    "Public Sector Gas": 21.5042,
    "Public Sector 'Other'": 4.7298
   },
   "Transport": {
    "Diesel Railways": 15.8088,
    "Road Transport (A roads)": 261.9681,
    "Road Transport (Minor roads)": 247.5583,
    "Road Transport (Motorways)": 229.7906,
    "Transport 'Other'": 14.8332
   },
   "Waste": {
    "Landfill": 35.0608,
    "Waste 'Other'": 64.8695
   }
  },
  "mid-hampshire": {
   "Agriculture": {
    "Agriculture Electricity": 6.0259,
    "Agriculture Gas": 2.0036,
    "Agriculture Livestock": 133.0242,
    "Agriculture 'Other'": 73.3424,
    "Agriculture Soils": 103.3053
   },
   "Commercial": {
    "Commercial Electricity": 133.2889,
    "Commercial Gas": 47.0194,
    "Commercial 'Other'": 22.8289
   },
   "Domestic": {
    "Domestic Electricity": 163.1105,
    "Domestic Gas": 376.8773,
    "Domestic 'Other'": 107.4399
   },
   "Industry": {
    "Industry Electricity": 39.857,
    "Industry Gas": 29.2325,
    "Industry 'Other'": 93.8149,
    "Large Industrial Installations": 56.4646
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.4888,
    "Net Emissions: Cropland mineral soils change": 55.9301,
    "Net Emissions: Forestry": -307.6189,
    "Net Emissions: Grassland mineral soils change": -69.1391,
    "Net Emissions: Other LULUCF": 2.9278,
    "Net Emissions: Peatland": 34.9514,
    "Net Emissions: Settlements": 22.0197
   },
   "Public Sector": {
    "Public Sector Electricity": 22.468,
    "Public Sector Gas": 36.1318,
    "Public Sector 'Other'": 8.5094
   },
   "Transport": {
    "Diesel Railways": 12.4647,
    "Road Transport (A roads)": 545.0753,
    "Road Transport (Minor roads)": 493.1159,
    "Road Transport (Motorways)": 271.4212,
    "Transport 'Other'": 16.6862
   },
   "Waste": {
    "Landfill": 44.8883,
    "Waste 'Other'": 56.181
   }
  },
  "south-east-hampshire": {
   "Agriculture": {
    "Agriculture Electricity": 0.6031,
    "Agriculture Gas": 0.1327,
    "Agriculture Livestock": 12.8142,
    "Agriculture 'Other'": 6.9583,
    "Agriculture Soils": 8.4821
   },
   "Commercial": {
    "Commercial Electricity": 116.2957,
    "Commercial Gas": 75.5761,
    "Commercial 'Other'": 16.4132
   },
   "Domestic": {
    "Domestic Electricity": 143.2634,
    "Domestic Gas": 381.3053,
    "Domestic 'Other'": 27.4371
   },
   "Industry": {
    "Industry Electricity": 39.5472,
    "Industry Gas": 34.6075,
    "Industry 'Other'": 64.1751,
    "Large Industrial Installations": 7.0363
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.0372,
    "Net Emissions: Cropland mineral soils change": 4.2097,
    "Net Emissions: Forestry": -21.583,
    "Net Emissions: Grassland mineral soils change": -6.6259,
    "Net Emissions: Other LULUCF": 0.2328,
    "Net Emissions: Peatland": 0.7152,
    "Net Emissions: Settlements": 12.5976
   },
   "Public Sector": {
    "Public Sector Electricity": 28.0588,
    "Public Sector Gas": 27.6446,
    "Public Sector 'Other'": 11.7287
   },
   "Transport": {
    "Diesel Railways": 1.8152,
    "Road Transport (A roads)": 227.5897,
    "Road Transport (Minor roads)": 276.3782,
    "Road Transport (Motorways)": 170.4096,
    "Transport 'Other'": 8.6519
   },
   "Waste": {
    "Landfill": 46.5526,
    "Waste 'Other'": 62.9654
   }
  },
  "south-west-hampshire": {
   "Agriculture": {
    "Agriculture Electricity": 0.5234,
    "Agriculture Gas": 0.1774,
    "Agriculture Livestock": 7.9587,
    "Agriculture 'Other'": 4.1492,
    "Agriculture Soils": 5.9456
   },
   "Commercial": {
    "Commercial Electricity": 87.6623,
    "Commercial Gas": 43.7575,
    "Commercial 'Other'": 12.2289
   },
   "Domestic": {
    "Domestic Electricity": 105.1626,
    "Domestic Gas": 246.0428,
    "Domestic 'Other'": 20.2779
   },
   "Industry": {
    "Industry Electricity": 33.9798,
    "Industry Gas": 27.363,
    "Industry 'Other'": 43.2436,
    "Large Industrial Installations": 1.6438
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.0221,
    "Net Emissions: Cropland mineral soils change": 2.6804,
    "Net Emissions: Forestry": -14.027,
    "Net Emissions: Grassland mineral soils change": -3.6851,
    "Net Emissions: Other LULUCF": 0.1138,
    "Net Emissions: Peatland": 8.171,
    "Net Emissions: Settlements": 7.8758
   },
   "Public Sector": {
    "Public Sector Electricity": 15.6177,
    "Public Sector Gas": 49.4852,
    "Public Sector 'Other'": 5.6896
   },
   "Transport": {
    "Diesel Railways": 5.9407,
    "Road Transport (A roads)": 122.849,
    "Road Transport (Minor roads)": 199.4013,
    "Road Transport (Motorways)": 149.7569,
    "Transport 'Other'": 25.1822
   },
   "Waste": {
    "Landfill": 32.8471,
    "Waste 'Other'": 44.3596
   }
  },
  "isle-of-wight": {
   "Agriculture": {
    "Agriculture Electricity": 1.0807,
    "Agriculture Gas": 14.7492,
    "Agriculture Livestock": 25.8274,
    "Agriculture 'Other'": 9.3117,
    "Agriculture Soils": 11.1039
   },
   "Commercial": {
    "Commercial Electricity": 31.1293,
    "Commercial Gas": 28.9227,
    "Commercial 'Other'": 6.21
   },
   "Domestic": {
    "Domestic Electricity": 43.0859,
    "Domestic Gas": 98.1058,
    "Domestic 'Other'": 17.246
   },
   "Industry": {
    "Industry Electricity": 5.8302,
    "Industry Gas": 13.3332,
    "Industry 'Other'": 11.1333,
    "Large Industrial Installations": 1.4537
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.0502,
    "Net Emissions: Cropland mineral soils change": 6.7299,
    "Net Emissions: Forestry": -29.559,
    "Net Emissions: Grassland mineral soils change": -13.0622,
    "Net Emissions: Other LULUCF": 0.42,
    "Net Emissions: Peatland": 1.9938,
    "Net Emissions: Settlements": 5.2542
   },
   "Public Sector": {
    "Public Sector Electricity": 6.1797,
    "Public Sector Gas": 16.7529,
    "Public Sector 'Other'": 1.8328
   },
   "Transport": {
    "Road Transport (A roads)": 60.734,
    "Road Transport (Minor roads)": 48.6999,
    "Transport 'Other'": 1.0682
   },
   "Waste": {
    "Landfill": 27.7271,
    "Waste 'Other'": 12.8267
   }
  },
  "portsmouth": {
   "Agriculture": {
    "Agriculture Electricity": 0.0714,
    "Agriculture Gas": 0.0417,
    "Agriculture Livestock": 1.7876,
    "Agriculture 'Other'": 0.4465,
    "Agriculture Soils": 0.3935
   },
   "Commercial": {
    "Commercial Electricity": 55.434,
    "Commercial Gas": 40.2981,
    "Commercial 'Other'": 7.339
   },
   "Domestic": {
    "Domestic Electricity": 49.6794,
    "Domestic Gas": 129.9842,
    "Domestic 'Other'": 6.7071
   },
   "Industry": {
    "Industry Electricity": 13.723,
    "Industry Gas": 30.0812,
    "Industry 'Other'": 24.6201,
    "Large Industrial Installations": 4.3118
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.0004,
    "Net Emissions: Cropland mineral soils change": 0.0534,
    "Net Emissions: Forestry": 0.0359,
    "Net Emissions: Grassland mineral soils change": -0.6347,
    "Net Emissions: Other LULUCF": 0.0003,
    "Net Emissions: Peatland": 0.0097,
    "Net Emissions: Settlements": 2.9334
   },
   "Public Sector": {
    "Public Sector Electricity": 17.1236,
    "Public Sector Gas": 11.4191,
    "Public Sector 'Other'": 6.0527
   },
   "Transport": {
    "Diesel Railways": 0.796,
    "Road Transport (A roads)": 85.9573,
    "Road Transport (Minor roads)": 93.1339,
    "Road Transport (Motorways)": 57.7784,
    "Transport 'Other'": 3.0752
   },
   "Waste": {
    "Landfill": 16.1704,
    "Waste 'Other'": 9.2007
   }
  },
  "southampton": {
   "Agriculture": {
    "Agriculture Electricity": 0.0866,
    "Agriculture Gas": 0.0806,
    "Agriculture Livestock": 0.4286,
    "Agriculture 'Other'": 0.3139,
    "Agriculture Soils": 0.2279
   },
   "Commercial": {
    "Commercial Electricity": 60.0824,
    "Commercial Gas": 27.3342,
    "Commercial 'Other'": 7.2356
   },
   "Domestic": {
    "Domestic Electricity": 65.2016,
    "Domestic Gas": 138.1016,
    "Domestic 'Other'": 7.9502
   },
   "Industry": {
    "Industry Electricity": 12.3938,
    "Industry Gas": 19.7913,
    "Industry 'Other'": 23.5233,
    "Large Industrial Installations": 1.5171
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.0001,
    "Net Emissions: Cropland mineral soils change": 0.0166,
    "Net Emissions: Forestry": -1.9132,
    "Net Emissions: Grassland mineral soils change": -0.2445,
    "Net Emissions: Other LULUCF": -0.0025,
    "Net Emissions: Peatland": 0.3879,
    "Net Emissions: Settlements": 3.9417
   },
   "Public Sector": {
    "Public Sector Electricity": 11.5793,
    "Public Sector Gas": 41.1979,
    "Public Sector 'Other'": 3.5828
   },
   "Transport": {
    "Diesel Railways": 3.3991,
    "Road Transport (A roads)": 76.9533,
    "Road Transport (Minor roads)": 113.9726,
    "Road Transport (Motorways)": 15.5409,
    "Transport 'Other'": 18.8879
   },
   "Waste": {
    "Landfill": 23.3911,
    "Waste 'Other'": 29.3858
   }
  },
  "hampshire": {
   "Agriculture": {
    "Agriculture Electricity": 10.426,
    "Agriculture Gas": 2.6488,
    "Agriculture Livestock": 186.8939,
    "Agriculture 'Other'": 113.7813,
    "Agriculture Soils": 155.0565
   },
   "Commercial": {
    "Commercial Electricity": 342.8285,
    "Commercial Gas": 152.1623,
    "Commercial 'Other'": 52.0564
   },
   "Domestic": {
    "Domestic Electricity": 404.2425,
    "Domestic Gas": 1019.8689,
    "Domestic 'Other'": 188.8549
   },
   "Industry": {
    "Industry Electricity": 111.6536,
    "Industry Gas": 51.5934,
    "Industry 'Other'": 203.3998,
    "Large Industrial Installations": 59.9515
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.7626,
    "Net Emissions: Cropland mineral soils change": 85.9238,
    "Net Emissions: Forestry": -446.7351,
    "Net Emissions: Grassland mineral soils change": -99.0108,
    "Net Emissions: Other LULUCF": 3.7833,
    "Net Emissions: Peatland": 51.4788,
    "Net Emissions: Settlements": 45.9935
   },
   "Public Sector": {
    "Public Sector Electricity": 49.8952,
    "Public Sector Gas": 82.1489,
    "Public Sector 'Other'": 21.022
   },
   "Transport": {
    "Diesel Railways": 31.8342,
    "Road Transport (A roads)": 994.5715,
    "Road Transport (Minor roads)": 1009.3472,
    "Road Transport (Motorways)": 748.059,
    "Transport 'Other'": 43.3904
   },
   "Waste": {
    "Landfill": 119.7874,
    "Waste 'Other'": 189.789
   }
  },
  "winchester": {
   "Agriculture": {
    "Agriculture Electricity": 1.6875,
    "Agriculture Gas": 0.3139,
    "Agriculture Livestock": 48.2561,
    "Agriculture 'Other'": 25.577,
    "Agriculture Soils": 39.7929
   },
   "Commercial": {
    "Commercial Electricity": 42.737,
    "Commercial Gas": 15.9078,
    "Commercial 'Other'": 7.3365
   },
   "Domestic": {
    "Domestic Electricity": 40.638,
    "Domestic Gas": 91.7854,
    "Domestic 'Other'": 27.6834
   },
   "Industry": {
    "Industry Electricity": 7.6136,
    "Industry Gas": 1.7777,
    "Industry 'Other'": 24.0945
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.1916,
    "Net Emissions: Cropland mineral soils change": 20.3244,
    "Net Emissions: Forestry": -58.5495,
    "Net Emissions: Grassland mineral soils change": -17.4987,
    "Net Emissions: Other LULUCF": 1.0008,
    "Net Emissions: Peatland": 8.3951,
    "Net Emissions: Settlements": 5.1324
   },
   "Public Sector": {
    "Public Sector Electricity": 8.4566,
    "Public Sector Gas": 16.1482,
    "Public Sector 'Other'": 2.9716
   },
   "Transport": {
    "Diesel Railways": 5.8554,
    "Road Transport (A roads)": 107.9155,
    "Road Transport (Minor roads)": 123.5913,
    "Road Transport (Motorways)": 146.0303,
    "Transport 'Other'": 5.2263
   },
   "Waste": {
    "Landfill": 8.2311,
    "Waste 'Other'": 14.0197
   }
  },
  "east-hampshire": {
   "Agriculture": {
    "Agriculture Electricity": 1.0004,
    "Agriculture Gas": 0.1918,
    "Agriculture Livestock": 25.9325,
    "Agriculture 'Other'": 17.0972,
    "Agriculture Soils": 23.0598
   },
   "Commercial": {
    "Commercial Electricity": 18.8034,
    "Commercial Gas": 7.1505,
    "Commercial 'Other'": 3.7508
   },
   "Domestic": {
    "Domestic Electricity": 40.8877,
    "Domestic Gas": 98.3267,
    "Domestic 'Other'": 23.0726
   },
   "Industry": {
    "Industry Electricity": 8.1554,
    "Industry Gas": 3.0301,
    "Industry 'Other'": 16.0615
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.1136,
    "Net Emissions: Cropland mineral soils change": 12.609,
    "Net Emissions: Forestry": -72.8051,
    "Net Emissions: Grassland mineral soils change": -13.8351,
    "Net Emissions: Other LULUCF": 0.4566,
    "Net Emissions: Peatland": 0.0,
    "Net Emissions: Settlements": 4.7538
   },
   "Public Sector": {
    "Public Sector Electricity": 4.3281,
    "Public Sector Gas": 7.1338,
    "Public Sector 'Other'": 1.7936
   },
   "Transport": {
    "Diesel Railways": 0.1749,
    "Road Transport (A roads)": 149.0191,
    "Road Transport (Minor roads)": 115.9847,
    "Road Transport (Motorways)": 10.449,
    "Transport 'Other'": 4.0312
   },
   "Waste": {
    "Landfill": 14.0835,
    "Waste 'Other'": 12.8378
   }
  },
  "new-forest": {
   "Agriculture": {
    "Agriculture Electricity": 2.1327,
    "Agriculture Gas": 1.4588,
    "Agriculture Livestock": 34.5486,
    "Agriculture 'Other'": 12.8908,
    "Agriculture Soils": 13.1886
   },
   "Commercial": {
    "Commercial Electricity": 48.0336,
    "Commercial Gas": 12.0481,
    "Commercial 'Other'": 7.4983
   },
   "Domestic": {
    "Domestic Electricity": 54.0485,
    "Domestic Gas": 138.4155,
    "Domestic 'Other'": 25.0615
   },
   "Industry": {
    "Industry Electricity": 12.5947,
    "Industry Gas": 15.3051,
    "Industry 'Other'": 39.3182,
    "Large Industrial Installations": 55.4597
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.051,
    "Net Emissions: Cropland mineral soils change": 6.8183,
    "Net Emissions: Forestry": -138.2748,
    "Net Emissions: Grassland mineral soils change": -25.4729,
    "Net Emissions: Other LULUCF": 0.7777,
    "Net Emissions: Peatland": 0.258,
    "Net Emissions: Settlements": 8.7652
   },
   "Public Sector": {
    "Public Sector Electricity": 5.8458,
    "Public Sector Gas": 7.1939,
    "Public Sector 'Other'": 2.3518
   },
   "Transport": {
    "Diesel Railways": 2.1974,
    "Road Transport (A roads)": 173.8578,
    "Road Transport (Minor roads)": 180.1517,
    "Road Transport (Motorways)": 35.0774,
    "Transport 'Other'": 4.1914
   },
   "Waste": {
    "Landfill": 12.1545,
    "Waste 'Other'": 17.6144
   }
  },
  "test-valley": {
   "Agriculture": {
    "Agriculture Electricity": 1.6039,
    "Agriculture Gas": 0.0911,
    "Agriculture Livestock": 33.8558,
    "Agriculture 'Other'": 24.1488,
    "Agriculture Soils": 36.4076
   },
   "Commercial": {
    "Commercial Electricity": 31.6213,
    "Commercial Gas": 15.2758,
    "Commercial 'Other'": 5.7286
   },
   "Domestic": {
    "Domestic Electricity": 40.3589,
    "Domestic Gas": 76.7801,
    "Domestic 'Other'": 41.0079
   },
   "Industry": {
    "Industry Electricity": 14.795,
    "Industry Gas": 10.9308,
    "Industry 'Other'": 20.0302,
    "Large Industrial Installations": 1.1316
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.1772,
    "Net Emissions: Cropland mineral soils change": 21.3015,
    "Net Emissions: Forestry": -59.0754,
    "Net Emissions: Grassland mineral soils change": -17.1474,
    "Net Emissions: Other LULUCF": 0.8985,
    "Net Emissions: Peatland": 29.8296,
    "Net Emissions: Settlements": 4.8907
   },
   "Public Sector": {
    "Public Sector Electricity": 5.4176,
    "Public Sector Gas": 8.2326,
    "Public Sector 'Other'": 2.0086
   },
   "Transport": {
    "Diesel Railways": 4.9568,
    "Road Transport (A roads)": 161.7424,
    "Road Transport (Minor roads)": 109.3791,
    "Road Transport (Motorways)": 95.7992,
    "Transport 'Other'": 4.5987
   },
   "Waste": {
    "Landfill": 14.806,
    "Waste 'Other'": 16.1537
   }
  },
  "basingstoke-and-deane": {
   "Agriculture": {
    "Agriculture Electricity": 2.9866,
    "Agriculture Gas": 0.0955,
    "Agriculture Livestock": 28.4001,
    "Agriculture 'Other'": 24.3212,
    "Agriculture Soils": 31.549
   },
   "Commercial": {
    "Commercial Electricity": 47.858,
    "Commercial Gas": 21.6675,
    "Commercial 'Other'": 8.2845
   },
   "Domestic": {
    "Domestic Electricity": 53.6631,
    "Domestic Gas": 124.1276,
    "Domestic 'Other'": 35.5047
   },
   "Industry": {
    "Industry Electricity": 16.5294,
    "Industry Gas": 6.8215,
    "Industry 'Other'": 21.9241,
    "Large Industrial Installations": 0.5791
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.1852,
    "Net Emissions: Cropland mineral soils change": 19.7664,
    "Net Emissions: Forestry": -63.8111,
    "Net Emissions: Grassland mineral soils change": -14.8424,
    "Net Emissions: Other LULUCF": 0.5179,
    "Net Emissions: Peatland": 7.1218,
    "Net Emissions: Settlements": 4.7779
   },
   "Public Sector": {
    "Public Sector Electricity": 6.551,
    "Public Sector Gas": 7.7458,
    "Public Sector 'Other'": 2.2255
   },
   "Transport": {
    "Diesel Railways": 12.0684,
    "Road Transport (A roads)": 171.0258,
    "Road Transport (Minor roads)": 129.8634,
    "Road Transport (Motorways)": 123.0961,
    "Transport 'Other'": 5.432
   },
   "Waste": {
    "Landfill": 15.5923,
    "Waste 'Other'": 39.4883
   }
  },
  "hart": {
   "Agriculture": {
    "Agriculture Electricity": 0.4093,
    "Agriculture Gas": 0.2397,
    "Agriculture Livestock": 6.3914,
    "Agriculture 'Other'": 5.4577,
    "Agriculture Soils": 6.2563
   },
   "Commercial": {
    "Commercial Electricity": 43.6062,
    "Commercial Gas": 11.5794,
    "Commercial 'Other'": 3.3008
   },
   "Domestic": {
    "Domestic Electricity": 29.6873,
    "Domestic Gas": 88.4868,
    "Domestic 'Other'": 8.7627
   },
   "Industry": {
    "Industry Electricity": 2.5968,
    "Industry Gas": 0.7548,
    "Industry 'Other'": 14.8672,
    "Large Industrial Installations": 0.0566
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.0293,
    "Net Emissions: Cropland mineral soils change": 3.3495,
    "Net Emissions: Forestry": -36.8813,
    "Net Emissions: Grassland mineral soils change": -5.2173,
    "Net Emissions: Other LULUCF": 0.0012,
    "Net Emissions: Peatland": 0.917,
    "Net Emissions: Settlements": 3.3366
   },
   "Public Sector": {
    "Public Sector Electricity": 2.5914,
    "Public Sector Gas": 6.645,
    "Public Sector 'Other'": 1.1716
   },
   "Transport": {
    "Diesel Railways": 2.1695,
    "Road Transport (A roads)": 39.5821,
    "Road Transport (Minor roads)": 70.1762,
    "Road Transport (Motorways)": 85.7875,
    "Transport 'Other'": 2.4348
   },
   "Waste": {
    "Landfill": 10.51,
    "Waste 'Other'": 16.7896
   }
  },
  "rushmoor": {
   "Agriculture": {
    "Agriculture Electricity": 0.0358,
    "Agriculture Gas": 0.1224,
    "Agriculture Livestock": 0.5216,
    "Agriculture 'Other'": 0.3129,
    "Agriculture Soils": 0.1396
   },
   "Commercial": {
    "Commercial Electricity": 29.634,
    "Commercial Gas": 20.1948,
    "Commercial 'Other'": 3.5746
   },
   "Domestic": {
    "Domestic Electricity": 24.2365,
    "Domestic Gas": 71.1149,
    "Domestic 'Other'": 4.0899
   },
   "Industry": {
    "Industry Electricity": 5.2602,
    "Industry Gas": 2.6867,
    "Industry 'Other'": 13.5183
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.0004,
    "Net Emissions: Cropland mineral soils change": 0.0575,
    "Net Emissions: Forestry": -4.6911,
    "Net Emissions: Grassland mineral soils change": -0.3803,
    "Net Emissions: Other LULUCF": -0.0124,
    "Net Emissions: Settlements": 2.261
   },
   "Public Sector": {
    "Public Sector Electricity": 3.3112,
    "Public Sector Gas": 7.1134,
    "Public Sector 'Other'": 1.3327
   },
   "Transport": {
    "Diesel Railways": 1.5708,
    "Road Transport (A roads)": 51.3601,
    "Road Transport (Minor roads)": 47.5187,
    "Road Transport (Motorways)": 20.907,
    "Transport 'Other'": 6.9664
   },
   "Waste": {
    "Landfill": 8.9585,
    "Waste 'Other'": 8.5916
   }
  },
  "fareham": {
   "Agriculture": {
    "Agriculture Electricity": 0.133,
    "Agriculture Gas": 0.008,
    "Agriculture Livestock": 1.6454,
    "Agriculture 'Other'": 1.7497,
    "Agriculture Soils": 1.7645
   },
   "Commercial": {
    "Commercial Electricity": 26.7034,
    "Commercial Gas": 15.0515,
    "Commercial 'Other'": 3.2716
   },
   "Domestic": {
    "Domestic Electricity": 30.3184,
    "Domestic Gas": 86.9532,
    "Domestic 'Other'": 6.5408
   },
   "Industry": {
    "Industry Electricity": 9.4817,
    "Industry Gas": 2.0663,
    "Industry 'Other'": 10.2276,
    "Large Industrial Installations": 1.8201
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.0092,
    "Net Emissions: Cropland mineral soils change": 1.0079,
    "Net Emissions: Forestry": -4.0496,
    "Net Emissions: Grassland mineral soils change": -1.5385,
    "Net Emissions: Other LULUCF": 0.0793,
    "Net Emissions: Peatland": 0.0409,
    "Net Emissions: Settlements": 3.733
   },
   "Public Sector": {
    "Public Sector Electricity": 3.817,
    "Public Sector Gas": 6.7283,
    "Public Sector 'Other'": 2.4426
   },
   "Transport": {
    "Diesel Railways": 0.7816,
    "Road Transport (A roads)": 43.037,
    "Road Transport (Minor roads)": 57.7303,
    "Road Transport (Motorways)": 81.4001,
    "Transport 'Other'": 1.995
   },
   "Waste": {
    "Landfill": 16.0733,
    "Waste 'Other'": 21.6956
   }
  },
  "gosport": {
   "Agriculture": {
    "Agriculture Electricity": 0.0045,
    "Agriculture Livestock": 0.9684,
    "Agriculture 'Other'": 0.2002,
    "Agriculture Soils": 0.2216
   },
   "Commercial": {
    "Commercial Electricity": 11.0582,
    "Commercial Gas": 10.2235,
    "Commercial 'Other'": 1.6316
   },
   "Domestic": {
    "Domestic Electricity": 21.3198,
    "Domestic Gas": 50.8187,
    "Domestic 'Other'": 3.3097
   },
   "Industry": {
    "Industry Electricity": 6.8772,
    "Industry Gas": 0.4842,
    "Industry 'Other'": 5.8591,
    "Large Industrial Installations": 0.1254
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.0002,
    "Net Emissions: Cropland mineral soils change": 0.0217,
    "Net Emissions: Forestry": -0.5938,
    "Net Emissions: Grassland mineral soils change": -0.3798,
    "Net Emissions: Other LULUCF": 0.0103,
    "Net Emissions: Peatland": 0.4737,
    "Net Emissions: Settlements": 1.7283
   },
   "Public Sector": {
    "Public Sector Electricity": 3.2299,
    "Public Sector Gas": 3.7069,
    "Public Sector 'Other'": 0.8613
   },
   "Transport": {
    "Road Transport (A roads)": 11.0139,
    "Road Transport (Minor roads)": 42.7437,
    "Transport 'Other'": 1.279
   },
   "Waste": {
    "Landfill": 4.6126,
    "Waste 'Other'": 2.6519
   }
  },
  "havant": {
   "Agriculture": {
    "Agriculture Electricity": 0.1753,
    "Agriculture Gas": 0.0412,
    "Agriculture Livestock": 2.6351,
    "Agriculture 'Other'": 0.8946,
    "Agriculture Soils": 1.0358
   },
   "Commercial": {
    "Commercial Electricity": 18.7344,
    "Commercial Gas": 8.3507,
    "Commercial 'Other'": 3.3273
   },
   "Domestic": {
    "Domestic Electricity": 33.6424,
    "Domestic Gas": 93.7163,
    "Domestic 'Other'": 6.0859
   },
   "Industry": {
    "Industry Electricity": 7.8203,
    "Industry Gas": 1.3885,
    "Industry 'Other'": 20.0217,
    "Large Industrial Installations": 0.7789
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.0027,
    "Net Emissions: Cropland mineral soils change": 0.389,
    "Net Emissions: Forestry": -2.5045,
    "Net Emissions: Grassland mineral soils change": -1.178,
    "Net Emissions: Other LULUCF": 0.0377,
    "Net Emissions: Settlements": 3.2283
   },
   "Public Sector": {
    "Public Sector Electricity": 2.9149,
    "Public Sector Gas": 4.1356,
    "Public Sector 'Other'": 1.9808
   },
   "Transport": {
    "Diesel Railways": 0.0728,
    "Road Transport (A roads)": 58.2333,
    "Road Transport (Minor roads)": 59.0271,
    "Road Transport (Motorways)": 26.0235,
    "Transport 'Other'": 1.4564
   },
   "Waste": {
    "Landfill": 6.9675,
    "Waste 'Other'": 26.7814
   }
  },
  "eastleigh": {
   "Agriculture": {
    "Agriculture Electricity": 0.2572,
    "Agriculture Gas": 0.0866,
    "Agriculture Livestock": 3.739,
    "Agriculture 'Other'": 1.1311,
    "Agriculture Soils": 1.6409
   },
   "Commercial": {
    "Commercial Electricity": 24.039,
    "Commercial Gas": 14.7128,
    "Commercial 'Other'": 4.3518
   },
   "Domestic": {
    "Domestic Electricity": 35.4418,
    "Domestic Gas": 99.3436,
    "Domestic 'Other'": 7.7357
   },
   "Industry": {
    "Industry Electricity": 19.9293,
    "Industry Gas": 6.3477,
    "Industry 'Other'": 17.4774
   },
   "LULUCF": {
    "Net Emissions: Bioenergy crops": -0.0022,
    "Net Emissions: Cropland mineral soils change": 0.2786,
    "Net Emissions: Forestry": -5.4987,
    "Net Emissions: Grassland mineral soils change": -1.5204,
    "Net Emissions: Other LULUCF": 0.0157,
    "Net Emissions: Peatland": 4.4429,
    "Net Emissions: Settlements": 3.3865
   },
   "Public Sector": {
    "Public Sector Electricity": 3.4318,
    "Public Sector Gas": 7.3655,
    "Public Sector 'Other'": 1.8818
   },
   "Transport": {
    "Diesel Railways": 1.9865,
    "Road Transport (A roads)": 27.7844,
    "Road Transport (Minor roads)": 73.1809,
    "Road Transport (Motorways)": 123.4888,
    "Transport 'Other'": 5.7793
   },
   "Waste": {
    "Landfill": 7.7981,
    "Waste 'Other'": 13.165
   }
  },
  "gwp20": {
   "hampshire-solent": {
    "Agriculture": {
     "Agriculture Electricity": 12.3587,
     "Agriculture Gas": 18.3141,
     "Agriculture Livestock": 592.0863,
     "Agriculture 'Other'": 125.6074,
     "Agriculture Soils": 166.2417
    },
    "Commercial": {
     "Commercial Electricity": 518.6018,
     "Commercial Gas": 259.9865,
     "Commercial 'Other'": 77.0677
    },
    "Domestic": {
     "Domestic Electricity": 595.6651,
     "Domestic Gas": 1448.8615,
     "Domestic 'Other'": 259.8298
    },
    "Industry": {
     "Industry Electricity": 152.1459,
     "Industry Gas": 120.0007,
     "Industry 'Other'": 269.8907,
     "Large Industrial Installations": 68.7691
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.8133,
     "Net Emissions: Cropland mineral soils change": 92.7062,
     "Net Emissions: Forestry": -477.9137,
     "Net Emissions: Grassland mineral soils change": -112.9524,
     "Net Emissions: Other LULUCF": 4.2011,
     "Net Emissions: Peatland": 67.5431,
     "Net Emissions: Settlements": 58.1045
    },
    "Public Sector": {
     "Public Sector Electricity": 89.8227,
     "Public Sector Gas": 158.384,
     "Public Sector 'Other'": 34.1361
    },
    "Transport": {
     "Diesel Railways": 36.2437,
     "Road Transport (A roads)": 1226.4189,
     "Road Transport (Minor roads)": 1274.5784,
     "Road Transport (Motorways)": 826.6109,
     "Transport 'Other'": 67.6243
    },
    "Waste": {
     "Landfill": 561.228,
     "Waste 'Other'": 489.0965
    }
   },
   "north-hampshire": {
    "Agriculture": {
     "Agriculture Electricity": 3.6359,
     "Agriculture Gas": 0.4783,
     "Agriculture Livestock": 97.0699,
     "Agriculture 'Other'": 30.4688,
     "Agriculture Soils": 37.8231
    },
    "Commercial": {
     "Commercial Electricity": 128.3044,
     "Commercial Gas": 55.8631,
     "Commercial 'Other'": 16.0061
    },
    "Domestic": {
     "Domestic Electricity": 113.9891,
     "Domestic Gas": 296.5848,
     "Domestic 'Other'": 56.2912
    },
    "Industry": {
     "Industry Electricity": 25.8376,
     "Industry Gas": 10.728,
     "Industry 'Other'": 51.4868,
     "Large Industrial Installations": 0.7936
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.2149,
     "Net Emissions: Cropland mineral soils change": 23.1693,
     "Net Emissions: Forestry": -105.3265,
     "Net Emissions: Grassland mineral soils change": -20.44,
     "Net Emissions: Other LULUCF": 0.5067,
     "Net Emissions: Peatland": 9.6444,
     "Net Emissions: Settlements": 10.3722
    },
    "Public Sector": {
     "Public Sector Electricity": 13.1947,
     "Public Sector Gas": 22.4785,
     "Public Sector 'Other'": 4.9804
    },
    "Transport": {
     "Diesel Railways": 15.9033,
     "Road Transport (A roads)": 263.7222,
     "Road Transport (Minor roads)": 249.3826,
     "Road Transport (Motorways)": 231.2529,
     "Transport 'Other'": 15.0724
    },
    "Waste": {
     "Landfill": 105.1825,
     "Waste 'Other'": 141.4312
    }
   },
   "mid-hampshire": {
    "Agriculture": {
     "Agriculture Electricity": 6.3844,
     "Agriculture Gas": 2.0942,
     "Agriculture Livestock": 366.2576,
     "Agriculture 'Other'": 74.4074,
     "Agriculture Soils": 102.9685
    },
    "Commercial": {
     "Commercial Electricity": 141.2207,
     "Commercial Gas": 49.1498,
     "Commercial 'Other'": 24.0907
    },
    "Domestic": {
     "Domestic Electricity": 172.8169,
     "Domestic Gas": 393.9532,
     "Domestic 'Other'": 120.5057
    },
    "Industry": {
     "Industry Electricity": 42.2288,
     "Industry Gas": 30.557,
     "Industry 'Other'": 96.3987,
     "Large Industrial Installations": 57.4545
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.4888,
     "Net Emissions: Cropland mineral soils change": 55.9196,
     "Net Emissions: Forestry": -307.4531,
     "Net Emissions: Grassland mineral soils change": -69.1391,
     "Net Emissions: Other LULUCF": 2.9278,
     "Net Emissions: Peatland": 44.3403,
     "Net Emissions: Settlements": 22.0128
    },
    "Public Sector": {
     "Public Sector Electricity": 23.805,
     "Public Sector Gas": 37.7689,
     "Public Sector 'Other'": 8.9222
    },
    "Transport": {
     "Diesel Railways": 12.5384,
     "Road Transport (A roads)": 548.5403,
     "Road Transport (Minor roads)": 496.5809,
     "Road Transport (Motorways)": 273.1444,
     "Transport 'Other'": 17.2115
    },
    "Waste": {
     "Landfill": 134.665,
     "Waste 'Other'": 116.21
    }
   },
   "south-east-hampshire": {
    "Agriculture": {
     "Agriculture Electricity": 0.6389,
     "Agriculture Gas": 0.1387,
     "Agriculture Livestock": 35.0657,
     "Agriculture 'Other'": 7.0599,
     "Agriculture Soils": 8.4539
    },
    "Commercial": {
     "Commercial Electricity": 123.2162,
     "Commercial Gas": 79.0004,
     "Commercial 'Other'": 17.3925
    },
    "Domestic": {
     "Domestic Electricity": 151.7887,
     "Domestic Gas": 398.5818,
     "Domestic 'Other'": 36.3727
    },
    "Industry": {
     "Industry Electricity": 41.9006,
     "Industry Gas": 36.1756,
     "Industry 'Other'": 66.1761,
     "Large Industrial Installations": 7.3712
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.0372,
     "Net Emissions: Cropland mineral soils change": 4.2089,
     "Net Emissions: Forestry": -21.5714,
     "Net Emissions: Grassland mineral soils change": -6.6259,
     "Net Emissions: Other LULUCF": 0.2328,
     "Net Emissions: Peatland": 0.9241,
     "Net Emissions: Settlements": 12.5936
    },
    "Public Sector": {
     "Public Sector Electricity": 29.7285,
     "Public Sector Gas": 28.8972,
     "Public Sector 'Other'": 12.3182
    },
    "Transport": {
     "Diesel Railways": 1.8261,
     "Road Transport (A roads)": 229.224,
     "Road Transport (Minor roads)": 278.5776,
     "Road Transport (Motorways)": 171.5024,
     "Transport 'Other'": 8.8376
    },
    "Waste": {
     "Landfill": 139.6578,
     "Waste 'Other'": 118.7658
    }
   },
   "south-west-hampshire": {
    "Agriculture": {
     "Agriculture Electricity": 0.5545,
     "Agriculture Gas": 0.1854,
     "Agriculture Livestock": 21.4658,
     "Agriculture 'Other'": 4.2116,
     "Agriculture Soils": 5.926
    },
    "Commercial": {
     "Commercial Electricity": 92.8789,
     "Commercial Gas": 45.7401,
     "Commercial 'Other'": 13.0814
    },
    "Domestic": {
     "Domestic Electricity": 111.4206,
     "Domestic Gas": 257.1907,
     "Domestic 'Other'": 26.1507
    },
    "Industry": {
     "Industry Electricity": 36.0018,
     "Industry Gas": 28.6028,
     "Industry 'Other'": 44.3273,
     "Large Industrial Installations": 1.6758
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.0221,
     "Net Emissions: Cropland mineral soils change": 2.6799,
     "Net Emissions: Forestry": -14.0194,
     "Net Emissions: Grassland mineral soils change": -3.6851,
     "Net Emissions: Other LULUCF": 0.1138,
     "Net Emissions: Peatland": 10.1913,
     "Net Emissions: Settlements": 7.8734
    },
    "Public Sector": {
     "Public Sector Electricity": 16.5471,
     "Public Sector Gas": 51.7274,
     "Public Sector 'Other'": 5.9905
    },
    "Transport": {
     "Diesel Railways": 5.9759,
     "Road Transport (A roads)": 123.7749,
     "Road Transport (Minor roads)": 200.9851,
     "Road Transport (Motorways)": 150.7112,
     "Transport 'Other'": 25.4064
    },
    "Waste": {
     "Landfill": 98.5414,
     "Waste 'Other'": 83.4694
    }
   },
   "isle-of-wight": {
    "Agriculture": {
     "Agriculture Electricity": 1.145,
     "Agriculture Gas": 15.4174,
     "Agriculture Livestock": 72.2273,
     "Agriculture 'Other'": 9.4597,
     "Agriculture Soils": 11.0702
    },
    "Commercial": {
     "Commercial Electricity": 32.9817,
     "Commercial Gas": 30.2332,
     "Commercial 'Other'": 6.497
    },
    "Domestic": {
     "Domestic Electricity": 45.6498,
     "Domestic Gas": 102.5509,
     "Domestic 'Other'": 20.5095
    },
    "Industry": {
     "Industry Electricity": 6.1772,
     "Industry Gas": 13.9373,
     "Industry 'Other'": 11.5018,
     "Large Industrial Installations": 1.4739
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.0502,
     "Net Emissions: Cropland mineral soils change": 6.7285,
     "Net Emissions: Forestry": -29.5433,
     "Net Emissions: Grassland mineral soils change": -13.0622,
     "Net Emissions: Other LULUCF": 0.42,
     "Net Emissions: Peatland": 2.443,
     "Net Emissions: Settlements": 5.2526
    },
    "Public Sector": {
     "Public Sector Electricity": 6.5474,
     "Public Sector Gas": 17.5119,
     "Public Sector 'Other'": 1.9247
    },
    "Transport": {
     "Road Transport (A roads)": 61.1574,
     "Road Transport (Minor roads)": 49.0523,
     "Transport 'Other'": 1.0964
    },
    "Waste": {
     "Landfill": 83.1813,
     "Waste 'Other'": 29.22
    }
   },
   "portsmouth": {
    "Agriculture": {
     "Agriculture Electricity": 0.0756,
     "Agriculture Gas": 0.0436,
     "Agriculture Livestock": 4.9171,
     "Agriculture 'Other'": 0.4545,
     "Agriculture Soils": 0.3921
    },
    "Commercial": {
     "Commercial Electricity": 58.7328,
     "Commercial Gas": 42.124,
     "Commercial 'Other'": 7.7801
    },
    "Domestic": {
     "Domestic Electricity": 52.6357,
     "Domestic Gas": 135.8736,
     "Domestic 'Other'": 9.115
    },
    "Industry": {
     "Industry Electricity": 14.5396,
     "Industry Gas": 31.4442,
     "Industry 'Other'": 25.5598,
     "Large Industrial Installations": 4.6035
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.0004,
     "Net Emissions: Cropland mineral soils change": 0.0534,
     "Net Emissions: Forestry": 0.0359,
     "Net Emissions: Grassland mineral soils change": -0.6347,
     "Net Emissions: Other LULUCF": 0.0003,
     "Net Emissions: Peatland": 0.0205,
     "Net Emissions: Settlements": 2.9325
    },
    "Public Sector": {
     "Public Sector Electricity": 18.1426,
     "Public Sector Gas": 11.9365,
     "Public Sector 'Other'": 6.3551
    },
    "Transport": {
     "Diesel Railways": 0.8008,
     "Road Transport (A roads)": 86.5787,
     "Road Transport (Minor roads)": 93.8803,
     "Road Transport (Motorways)": 58.1496,
     "Transport 'Other'": 3.129
    },
    "Waste": {
     "Landfill": 48.5112,
     "Waste 'Other'": 21.7395
    }
   },
   "southampton": {
    "Agriculture": {
     "Agriculture Electricity": 0.0918,
     "Agriculture Gas": 0.0843,
     "Agriculture Livestock": 1.098,
     "Agriculture 'Other'": 0.3239,
     "Agriculture Soils": 0.2271
    },
    "Commercial": {
     "Commercial Electricity": 63.6578,
     "Commercial Gas": 28.5727,
     "Commercial 'Other'": 7.7357
    },
    "Domestic": {
     "Domestic Electricity": 69.0816,
     "Domestic Gas": 144.3589,
     "Domestic 'Other'": 10.7475
    },
    "Industry": {
     "Industry Electricity": 13.1313,
     "Industry Gas": 20.688,
     "Industry 'Other'": 23.9341,
     "Large Industrial Installations": 1.5487
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.0001,
     "Net Emissions: Cropland mineral soils change": 0.0165,
     "Net Emissions: Forestry": -1.9122,
     "Net Emissions: Grassland mineral soils change": -0.2445,
     "Net Emissions: Other LULUCF": -0.0025,
     "Net Emissions: Peatland": 0.5176,
     "Net Emissions: Settlements": 3.9405
    },
    "Public Sector": {
     "Public Sector Electricity": 12.2684,
     "Public Sector Gas": 43.0645,
     "Public Sector 'Other'": 3.7874
    },
    "Transport": {
     "Diesel Railways": 3.4193,
     "Road Transport (A roads)": 77.5578,
     "Road Transport (Minor roads)": 114.891,
     "Road Transport (Motorways)": 15.6397,
     "Transport 'Other'": 19.0216
    },
    "Waste": {
     "Landfill": 70.1733,
     "Waste 'Other'": 52.4739
    }
   },
   "hampshire": {
    "Agriculture": {
     "Agriculture Electricity": 11.0464,
     "Agriculture Gas": 2.7687,
     "Agriculture Livestock": 513.844,
     "Agriculture 'Other'": 115.3693,
     "Agriculture Soils": 154.5524
    },
    "Commercial": {
     "Commercial Electricity": 363.2295,
     "Commercial Gas": 159.0566,
     "Commercial 'Other'": 55.0549
    },
    "Domestic": {
     "Domestic Electricity": 428.2981,
     "Domestic Gas": 1066.0781,
     "Domestic 'Other'": 219.4578
    },
    "Industry": {
     "Industry Electricity": 118.2978,
     "Industry Gas": 53.9312,
     "Industry 'Other'": 208.895,
     "Large Industrial Installations": 61.1431
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.7626,
     "Net Emissions: Cropland mineral soils change": 85.9078,
     "Net Emissions: Forestry": -446.4941,
     "Net Emissions: Grassland mineral soils change": -99.0109,
     "Net Emissions: Other LULUCF": 3.7833,
     "Net Emissions: Peatland": 64.5619,
     "Net Emissions: Settlements": 45.979
    },
    "Public Sector": {
     "Public Sector Electricity": 52.8644,
     "Public Sector Gas": 85.8711,
     "Public Sector 'Other'": 22.0689
    },
    "Transport": {
     "Diesel Railways": 32.0236,
     "Road Transport (A roads)": 1001.125,
     "Road Transport (Minor roads)": 1016.7549,
     "Road Transport (Motorways)": 752.8216,
     "Transport 'Other'": 44.3774
    },
    "Waste": {
     "Landfill": 359.3622,
     "Waste 'Other'": 385.6631
    }
   },
   "winchester": {
    "Agriculture": {
     "Agriculture Electricity": 1.7879,
     "Agriculture Gas": 0.3281,
     "Agriculture Livestock": 133.4762,
     "Agriculture 'Other'": 25.8585,
     "Agriculture Soils": 39.6622
    },
    "Commercial": {
     "Commercial Electricity": 45.2802,
     "Commercial Gas": 16.6286,
     "Commercial 'Other'": 7.7815
    },
    "Domestic": {
     "Domestic Electricity": 43.0563,
     "Domestic Gas": 95.9442,
     "Domestic 'Other'": 30.8039
    },
    "Industry": {
     "Industry Electricity": 8.0666,
     "Industry Gas": 1.8583,
     "Industry 'Other'": 24.5921
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.1916,
     "Net Emissions: Cropland mineral soils change": 20.3209,
     "Net Emissions: Forestry": -58.5182,
     "Net Emissions: Grassland mineral soils change": -17.4987,
     "Net Emissions: Other LULUCF": 1.0008,
     "Net Emissions: Peatland": 10.55,
     "Net Emissions: Settlements": 5.1308
    },
    "Public Sector": {
     "Public Sector Electricity": 8.9598,
     "Public Sector Gas": 16.8798,
     "Public Sector 'Other'": 3.1093
    },
    "Transport": {
     "Diesel Railways": 5.8898,
     "Road Transport (A roads)": 108.5927,
     "Road Transport (Minor roads)": 124.4346,
     "Road Transport (Motorways)": 146.9532,
     "Transport 'Other'": 5.3871
    },
    "Waste": {
     "Landfill": 24.6932,
     "Waste 'Other'": 31.8629
    }
   },
   "east-hampshire": {
    "Agriculture": {
     "Agriculture Electricity": 1.06,
     "Agriculture Gas": 0.2004,
     "Agriculture Livestock": 71.1559,
     "Agriculture 'Other'": 17.3306,
     "Agriculture Soils": 22.9842
    },
    "Commercial": {
     "Commercial Electricity": 19.9223,
     "Commercial Gas": 7.4745,
     "Commercial 'Other'": 3.9541
    },
    "Domestic": {
     "Domestic Electricity": 43.3209,
     "Domestic Gas": 102.7817,
     "Domestic 'Other'": 26.1687
    },
    "Industry": {
     "Industry Electricity": 8.6407,
     "Industry Gas": 3.1673,
     "Industry 'Other'": 16.8612
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.1136,
     "Net Emissions: Cropland mineral soils change": 12.6067,
     "Net Emissions: Forestry": -72.7658,
     "Net Emissions: Grassland mineral soils change": -13.8351,
     "Net Emissions: Other LULUCF": 0.4566,
     "Net Emissions: Peatland": 0.0,
     "Net Emissions: Settlements": 4.7523
    },
    "Public Sector": {
     "Public Sector Electricity": 4.5856,
     "Public Sector Gas": 7.4571,
     "Public Sector 'Other'": 1.8854
    },
    "Transport": {
     "Diesel Railways": 0.1759,
     "Road Transport (A roads)": 149.9585,
     "Road Transport (Minor roads)": 116.8095,
     "Road Transport (Motorways)": 10.5161,
     "Transport 'Other'": 4.2453
    },
    "Waste": {
     "Landfill": 42.2506,
     "Waste 'Other'": 24.9616
    }
   },
   "new-forest": {
    "Agriculture": {
     "Agriculture Electricity": 2.2596,
     "Agriculture Gas": 1.5248,
     "Agriculture Livestock": 95.7277,
     "Agriculture 'Other'": 13.2056,
     "Agriculture Soils": 13.1465
    },
    "Commercial": {
     "Commercial Electricity": 50.892,
     "Commercial Gas": 12.594,
     "Commercial 'Other'": 7.8723
    },
    "Domestic": {
     "Domestic Electricity": 57.2648,
     "Domestic Gas": 144.687,
     "Domestic 'Other'": 29.4635
    },
    "Industry": {
     "Industry Electricity": 13.3442,
     "Industry Gas": 15.9986,
     "Industry 'Other'": 40.1157,
     "Large Industrial Installations": 56.4463
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.051,
     "Net Emissions: Cropland mineral soils change": 6.8168,
     "Net Emissions: Forestry": -138.1999,
     "Net Emissions: Grassland mineral soils change": -25.473,
     "Net Emissions: Other LULUCF": 0.7777,
     "Net Emissions: Peatland": 1.5276,
     "Net Emissions: Settlements": 8.7624
    },
    "Public Sector": {
     "Public Sector Electricity": 6.1937,
     "Public Sector Gas": 7.5198,
     "Public Sector 'Other'": 2.4662
    },
    "Transport": {
     "Diesel Railways": 2.2103,
     "Road Transport (A roads)": 174.9753,
     "Road Transport (Minor roads)": 181.441,
     "Road Transport (Motorways)": 35.3029,
     "Transport 'Other'": 4.2899
    },
    "Waste": {
     "Landfill": 36.4636,
     "Waste 'Other'": 33.6689
    }
   },
   "test-valley": {
    "Agriculture": {
     "Agriculture Electricity": 1.6992,
     "Agriculture Gas": 0.0952,
     "Agriculture Livestock": 92.087,
     "Agriculture 'Other'": 24.4685,
     "Agriculture Soils": 36.2893
    },
    "Commercial": {
     "Commercial Electricity": 33.503,
     "Commercial Gas": 15.9679,
     "Commercial 'Other'": 6.0509
    },
    "Domestic": {
     "Domestic Electricity": 42.7606,
     "Domestic Gas": 80.2589,
     "Domestic 'Other'": 44.4728
    },
    "Industry": {
     "Industry Electricity": 15.6754,
     "Industry Gas": 11.4261,
     "Industry 'Other'": 20.7564,
     "Large Industrial Installations": 1.1353
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.1772,
     "Net Emissions: Cropland mineral soils change": 21.2973,
     "Net Emissions: Forestry": -59.0438,
     "Net Emissions: Grassland mineral soils change": -17.1474,
     "Net Emissions: Other LULUCF": 0.8985,
     "Net Emissions: Peatland": 36.6011,
     "Net Emissions: Settlements": 4.8892
    },
    "Public Sector": {
     "Public Sector Electricity": 5.74,
     "Public Sector Gas": 8.6056,
     "Public Sector 'Other'": 2.1084
    },
    "Transport": {
     "Diesel Railways": 4.9865,
     "Road Transport (A roads)": 162.7738,
     "Road Transport (Minor roads)": 110.1399,
     "Road Transport (Motorways)": 96.4082,
     "Transport 'Other'": 4.7047
    },
    "Waste": {
     "Landfill": 44.418,
     "Waste 'Other'": 34.8485
    }
   },
   "basingstoke-and-deane": {
    "Agriculture": {
     "Agriculture Electricity": 3.1643,
     "Agriculture Gas": 0.0998,
     "Agriculture Livestock": 78.3263,
     "Agriculture 'Other'": 24.6222,
     "Agriculture Soils": 31.4477
    },
    "Commercial": {
     "Commercial Electricity": 50.7059,
     "Commercial Gas": 22.6493,
     "Commercial 'Other'": 8.7109
    },
    "Domestic": {
     "Domestic Electricity": 56.8565,
     "Domestic Gas": 129.7517,
     "Domestic 'Other'": 39.6657
    },
    "Industry": {
     "Industry Electricity": 17.5131,
     "Industry Gas": 7.1305,
     "Industry 'Other'": 22.5906,
     "Large Industrial Installations": 0.7364
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.1852,
     "Net Emissions: Cropland mineral soils change": 19.7629,
     "Net Emissions: Forestry": -63.7768,
     "Net Emissions: Grassland mineral soils change": -14.8424,
     "Net Emissions: Other LULUCF": 0.5179,
     "Net Emissions: Peatland": 8.4386,
     "Net Emissions: Settlements": 4.7763
    },
    "Public Sector": {
     "Public Sector Electricity": 6.9408,
     "Public Sector Gas": 8.0968,
     "Public Sector 'Other'": 2.3501
    },
    "Transport": {
     "Diesel Railways": 12.1403,
     "Road Transport (A roads)": 172.1343,
     "Road Transport (Minor roads)": 130.7935,
     "Road Transport (Motorways)": 123.8802,
     "Transport 'Other'": 5.5568
    },
    "Waste": {
     "Landfill": 46.7769,
     "Waste 'Other'": 95.4311
    }
   },
   "hart": {
    "Agriculture": {
     "Agriculture Electricity": 0.4337,
     "Agriculture Gas": 0.2506,
     "Agriculture Livestock": 17.3476,
     "Agriculture 'Other'": 5.5281,
     "Agriculture Soils": 6.2363
    },
    "Commercial": {
     "Commercial Electricity": 46.2011,
     "Commercial Gas": 12.104,
     "Commercial 'Other'": 3.4807
    },
    "Domestic": {
     "Domestic Electricity": 31.4539,
     "Domestic Gas": 92.4961,
     "Domestic 'Other'": 10.9312
    },
    "Industry": {
     "Industry Electricity": 2.7513,
     "Industry Gas": 0.789,
     "Industry 'Other'": 15.0857,
     "Large Industrial Installations": 0.0573
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.0293,
     "Net Emissions: Cropland mineral soils change": 3.3489,
     "Net Emissions: Forestry": -36.8611,
     "Net Emissions: Grassland mineral soils change": -5.2173,
     "Net Emissions: Other LULUCF": 0.0012,
     "Net Emissions: Peatland": 1.2058,
     "Net Emissions: Settlements": 3.3356
    },
    "Public Sector": {
     "Public Sector Electricity": 2.7456,
     "Public Sector Gas": 6.9461,
     "Public Sector 'Other'": 1.2324
    },
    "Transport": {
     "Diesel Railways": 2.1826,
     "Road Transport (A roads)": 39.841,
     "Road Transport (Minor roads)": 70.6857,
     "Road Transport (Motorways)": 86.3323,
     "Transport 'Other'": 2.4885
    },
    "Waste": {
     "Landfill": 31.5301,
     "Waste 'Other'": 29.1719
    }
   },
   "rushmoor": {
    "Agriculture": {
     "Agriculture Electricity": 0.038,
     "Agriculture Gas": 0.1279,
     "Agriculture Livestock": 1.396,
     "Agriculture 'Other'": 0.3185,
     "Agriculture Soils": 0.1391
    },
    "Commercial": {
     "Commercial Electricity": 31.3974,
     "Commercial Gas": 21.1098,
     "Commercial 'Other'": 3.8144
    },
    "Domestic": {
     "Domestic Electricity": 25.6788,
     "Domestic Gas": 74.3371,
     "Domestic 'Other'": 5.6943
    },
    "Industry": {
     "Industry Electricity": 5.5732,
     "Industry Gas": 2.8085,
     "Industry 'Other'": 13.8104
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.0004,
     "Net Emissions: Cropland mineral soils change": 0.0574,
     "Net Emissions: Forestry": -4.6886,
     "Net Emissions: Grassland mineral soils change": -0.3803,
     "Net Emissions: Other LULUCF": -0.0124,
     "Net Emissions: Settlements": 2.2603
    },
    "Public Sector": {
     "Public Sector Electricity": 3.5083,
     "Public Sector Gas": 7.4357,
     "Public Sector 'Other'": 1.398
    },
    "Transport": {
     "Diesel Railways": 1.5803,
     "Road Transport (A roads)": 51.7469,
     "Road Transport (Minor roads)": 47.9035,
     "Road Transport (Motorways)": 21.0404,
     "Transport 'Other'": 7.0271
    },
    "Waste": {
     "Landfill": 26.8756,
     "Waste 'Other'": 16.8282
    }
   },
   "fareham": {
    "Agriculture": {
     "Agriculture Electricity": 0.1409,
     "Agriculture Gas": 0.0083,
     "Agriculture Livestock": 4.2914,
     "Agriculture 'Other'": 1.7778,
     "Agriculture Soils": 1.7587
    },
    "Commercial": {
     "Commercial Electricity": 28.2925,
     "Commercial Gas": 15.7335,
     "Commercial 'Other'": 3.4993
    },
    "Domestic": {
     "Domestic Electricity": 32.1226,
     "Domestic Gas": 90.893,
     "Domestic 'Other'": 8.8681
    },
    "Industry": {
     "Industry Electricity": 10.046,
     "Industry Gas": 2.1599,
     "Industry 'Other'": 10.5284,
     "Large Industrial Installations": 1.8374
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.0092,
     "Net Emissions: Cropland mineral soils change": 1.0077,
     "Net Emissions: Forestry": -4.0475,
     "Net Emissions: Grassland mineral soils change": -1.5385,
     "Net Emissions: Other LULUCF": 0.0793,
     "Net Emissions: Peatland": 0.0505,
     "Net Emissions: Settlements": 3.7318
    },
    "Public Sector": {
     "Public Sector Electricity": 4.0442,
     "Public Sector Gas": 7.0331,
     "Public Sector 'Other'": 2.5538
    },
    "Transport": {
     "Diesel Railways": 0.7864,
     "Road Transport (A roads)": 43.3641,
     "Road Transport (Minor roads)": 58.1925,
     "Road Transport (Motorways)": 81.9211,
     "Transport 'Other'": 2.0403
    },
    "Waste": {
     "Landfill": 48.2198,
     "Waste 'Other'": 39.9238
    }
   },
   "gosport": {
    "Agriculture": {
     "Agriculture Electricity": 0.0047,
     "Agriculture Livestock": 2.6884,
     "Agriculture 'Other'": 0.2026,
     "Agriculture Soils": 0.2207
    },
    "Commercial": {
     "Commercial Electricity": 11.7162,
     "Commercial Gas": 10.6867,
     "Commercial 'Other'": 1.7149
    },
    "Domestic": {
     "Domestic Electricity": 22.5885,
     "Domestic Gas": 53.1213,
     "Domestic 'Other'": 4.5459
    },
    "Industry": {
     "Industry Electricity": 7.2865,
     "Industry Gas": 0.5062,
     "Industry 'Other'": 6.0555,
     "Large Industrial Installations": 0.1269
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.0002,
     "Net Emissions: Cropland mineral soils change": 0.0216,
     "Net Emissions: Forestry": -0.5935,
     "Net Emissions: Grassland mineral soils change": -0.3798,
     "Net Emissions: Other LULUCF": 0.0103,
     "Net Emissions: Peatland": 0.6131,
     "Net Emissions: Settlements": 1.7277
    },
    "Public Sector": {
     "Public Sector Electricity": 3.422,
     "Public Sector Gas": 3.8749,
     "Public Sector 'Other'": 0.9053
    },
    "Transport": {
     "Road Transport (A roads)": 11.1014,
     "Road Transport (Minor roads)": 43.0902,
     "Transport 'Other'": 1.2916
    },
    "Waste": {
     "Landfill": 13.8377,
     "Waste 'Other'": 5.9823
    }
   },
   "havant": {
    "Agriculture": {
     "Agriculture Electricity": 0.1857,
     "Agriculture Gas": 0.0431,
     "Agriculture Livestock": 7.2912,
     "Agriculture 'Other'": 0.909,
     "Agriculture Soils": 1.0322
    },
    "Commercial": {
     "Commercial Electricity": 19.8493,
     "Commercial Gas": 8.7291,
     "Commercial 'Other'": 3.5076
    },
    "Domestic": {
     "Domestic Electricity": 35.6444,
     "Domestic Gas": 97.9625,
     "Domestic 'Other'": 8.4204
    },
    "Industry": {
     "Industry Electricity": 8.2856,
     "Industry Gas": 1.4515,
     "Industry 'Other'": 20.4301,
     "Large Industrial Installations": 0.8035
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.0027,
     "Net Emissions: Cropland mineral soils change": 0.3889,
     "Net Emissions: Forestry": -2.5032,
     "Net Emissions: Grassland mineral soils change": -1.178,
     "Net Emissions: Other LULUCF": 0.0377,
     "Net Emissions: Settlements": 3.2272
    },
    "Public Sector": {
     "Public Sector Electricity": 3.0884,
     "Public Sector Gas": 4.323,
     "Public Sector 'Other'": 2.0931
    },
    "Transport": {
     "Diesel Railways": 0.0732,
     "Road Transport (A roads)": 58.6467,
     "Road Transport (Minor roads)": 59.5035,
     "Road Transport (Motorways)": 26.1911,
     "Transport 'Other'": 1.4879
    },
    "Waste": {
     "Landfill": 20.9024,
     "Waste 'Other'": 45.8906
    }
   },
   "eastleigh": {
    "Agriculture": {
     "Agriculture Electricity": 0.2724,
     "Agriculture Gas": 0.0905,
     "Agriculture Livestock": 10.0563,
     "Agriculture 'Other'": 1.1478,
     "Agriculture Soils": 1.6354
    },
    "Commercial": {
     "Commercial Electricity": 25.4695,
     "Commercial Gas": 15.3794,
     "Commercial 'Other'": 4.6682
    },
    "Domestic": {
     "Domestic Electricity": 37.5509,
     "Domestic Gas": 103.8448,
     "Domestic 'Other'": 10.4234
    },
    "Industry": {
     "Industry Electricity": 21.1152,
     "Industry Gas": 6.6353,
     "Industry 'Other'": 18.069
    },
    "LULUCF": {
     "Net Emissions: Bioenergy crops": -0.0022,
     "Net Emissions: Cropland mineral soils change": 0.2786,
     "Net Emissions: Forestry": -5.4957,
     "Net Emissions: Grassland mineral soils change": -1.5204,
     "Net Emissions: Other LULUCF": 0.0157,
     "Net Emissions: Peatland": 5.5752,
     "Net Emissions: Settlements": 3.3854
    },
    "Public Sector": {
     "Public Sector Electricity": 3.636,
     "Public Sector Gas": 7.6992,
     "Public Sector 'Other'": 1.967
    },
    "Transport": {
     "Diesel Railways": 1.9983,
     "Road Transport (A roads)": 27.9904,
     "Road Transport (Minor roads)": 73.761,
     "Road Transport (Motorways)": 124.2761,
     "Transport 'Other'": 5.8581
    },
    "Waste": {
     "Landfill": 23.3943,
     "Waste 'Other'": 27.0933
    }
   }
  }
 }
};
