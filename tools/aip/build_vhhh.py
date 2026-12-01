"""
Builds assets/airports/vhhh.json and assets/airports/terrain/vhhh.geojson (Hong Kong International)
from the Hong Kong eAIP (Civil Aviation Department), AIRAC amendment effective 24 DEC 2026.

Usage (from the repo root):
    python tools/aip/build_vhhh.py --aip <folder> [--tiles <cache>]

The folder must contain, from https://www.ais.gov.hk/eaip_20261029/2026-12-24-000000/html/eAIP/:
VH-AD-2-VHHH-en-US.html and VH-ENR-4.4-en-US.html saved as ad2.html and enr44.html.
See docs/en/aeropuertos/crear-aeropuerto.md.

The SID and STAR charts of Hong Kong are images: there is no text to extract. The legs below were
transcribed by hand from the "FMC Database Coding Reference" table printed on the back of each chart
(AD 2-VHHH-SID-*-1 and AD 2-VHHH-STAR-*-1). Only the SIDs of the centre runway (07C "C" and 25C "D")
are modelled, because the configurations use the north runway for arrivals and the centre runway for
departures (three-runway system, AD 2.22 para 6).

Written by hand, with their source:
- airspace: HONG KONG CTR (AD 2.17, SFC-9000 ft) and HONG KONG TMA (ENR 2.1): 2000 ft-UNL within 50 NM
  of BIGEX, 8000 ft-UNL beyond. The TMA covers the whole north of the FIR; it is cut at 80 NM from BIGEX
  and at FL250. Its northern edge, the Hong Kong/Guangzhou FIR boundary, is not published as coordinates:
  it is approximated with the vertices of the CTR and of the UCARAs and, further away, 3 NM off the coast.
- minimum vectoring altitudes: AD 2-VHHH-SMAC-1, read off the chart (it has no coordinates)
- runway use: RWY 07 whenever the tailwind is 5 kt or less (AD 2.20 noise abatement para 2.3)
- traffic (airlines and rates): estimate, not from the AIP
"""

import argparse
import math
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from aiplib import (  # noqa: E402
    COORD_PAIR_RE, destination, distance_nm, elevation_grid, openscope_dms, openscope_latlon, parse_coord_pair
)
from airport_builder import (  # noqa: E402
    ROOT, FixBook, build_sid, build_star, coast_rings, leg, map_lines, polygon, runways_json, spawn_patterns,
    terrain_geojson, used_fixes, write_airport
)
from sia_charts import html_text  # noqa: E402

ICAO = 'VHHH'
AIRAC = 2613


def point(text):
    return parse_coord_pair(COORD_PAIR_RE.search(text))


def chart_point(text):
    """'22 15 31.13N 113 44 09.41E' (waypoint lists of the charts) -> (lat, lon)"""
    lat_d, lat_m, lat_s, lon_d, lon_m, lon_s = re.match(
        r'(\d+) (\d+) ([\d.]+)N (\d+) (\d+) ([\d.]+)E', text).groups()
    return point(f'{lat_d}{lat_m}{lat_s}N {lon_d}{lon_m}{lon_s}E')


ARP = point('221832N 1135453E')
ELEVATION_FT = 28
BIGEX = point('221310.35N 1140148.20E')

# AD 2.12 (thresholds) and AD 2.19 (ILS categories)
RUNWAYS = [
    {'name': ['07L', '25R'], 'end': [(point('221917.72N 1135256.26E'), 23), (point('221954.45N 1135450.24E'), 23)],
     'ils': [True, True], 'ilsCategory': ['IIIA', 'I']},
    {'name': ['07C', '25C'], 'end': [(point('221840.58N 1135356.64E'), 22), (point('221912.85N 1135536.78E'), 22)],
     'ils': [True, True], 'ilsCategory': ['II', 'IIIA']},
    {'name': ['07R', '25L'], 'end': [(point('221748.03N 1135357.99E'), 27), (point('221826.75N 1135558.15E'), 27)],
     'ils': [True, True], 'ilsCategory': ['II', 'II']},
]

# AD 2.17
CTR = ('222834N 1140054E, 222659N 1140025E, 222551N 1140303E, 222420N 1140410E, 222515N 1140708E, '
       '222440N 1141040E, 222240N 1141320E, 222030N 1141325E, 221515N 1142100E, 220850N 1142100E, '
       '220850N 1141705E, 220820N 1141520E, 220850N 1141410E, 220850N 1141145E, 220640N 1141145E, '
       '215625N 1134800E, 221344N 1133957E, 222434N 1134944E')

# Approximate Hong Kong/Guangzhou FIR boundary, west to east: 3 NM off the coast of Guangdong, then the
# west and north edges of the CTR (AD 2.17) and the northern vertices of the UCARAs (ENR 2.1 para 6)
FIR_BOUNDARY = [
    (21.40, 112.20), (21.62, 112.70), (21.80, 113.05), (21.98, 113.40), (22.10, 113.50),
    # Macao is inside the Hong Kong FIR ("the northern boundary of Macao", ENR 2.1)
    # north of Macao the boundary must leave out the RWY 07 intermediate approach area of AD 2-VHHH-SMAC-1
    (22.215, 113.535), (22.32, 113.635), point('222434N 1134944E'), point('222834N 1140054E'), point('223020N 1140730E'),
    point('223220N 1141230E'), point('223356N 1141634E'), point('223406N 1141959E'), point('223343N 1142602E'),
    point('223242N 1142719E'), (22.45, 114.62), (22.52, 114.95), (22.66, 115.35), (22.78, 115.80),
]

# Waypoint lists of the SID and STAR charts (WGS-84)
CHART_FIXES = {
    'HH302': '22 20 00.43N 113 58 04.56E', 'ROVER': '22 20 35.58N 114 01 39.12E',
    'HH322': '22 15 08.88N 114 05 12.88E', 'RAMEN': '22 09 39.22N 114 05 09.89E',
    'HH381': '22 09 02.10N 114 15 06.66E', 'HH382': '22 11 23.06N 114 26 04.39E',
    'AGOMU': '22 30 15.17N 114 22 29.86E', 'BEKOL': '22 32 36.00N 114 08 00.00E',
    'VEDVO': '22 04 38.19N 114 15 43.05E', 'SEGPO': '21 57 32.77N 114 21 18.59E',
    'DAKIG': '21 50 52.90N 114 26 33.33E', 'DALOL': '21 44 36.90N 114 50 45.34E',
    'LUBMO': '21 57 55.24N 114 31 52.98E', 'LEKEN': '21 53 01.06N 114 54 44.95E',
    'SOSLU': '21 38 44.03N 114 05 18.39E', 'PECAN': '21 26 20.19N 114 02 05.64E',
    'HH421': '22 15 31.13N 113 44 09.41E', 'HH422': '22 12 58.53N 113 42 27.41E',
    'HH423': '22 07 26.10N 113 44 59.40E', 'VANPU': '22 03 57.95N 113 48 03.85E',
    'HH484': '22 02 23.21N 113 56 01.92E', 'HH485': '22 04 19.90N 114 00 35.87E',
    'HH486': '22 06 56.32N 114 06 43.85E', 'HH487': '22 15 17.49N 114 12 46.60E',
    'ANRUX': '22 27 05.73N 114 12 41.76E', 'SUPAD': '22 00 05.99N 114 07 30.72E',
    'HH477': '21 57 29.80N 114 12 54.07E', 'SUGAP': '21 55 57.44N 114 02 01.64E',
    'ABBEY': '22 16 11.00N 114 55 25.92E', 'MUSEL': '22 15 53.99N 114 46 52.13E',
    'HH512': '22 01 21.80N 114 31 56.70E', 'HH511': '21 53 32.24N 114 11 31.99E',
    'LIMES': '22 06 25.60N 113 46 32.60E', 'TEDUR': '22 11 18.77N 114 23 51.26E',
    'RIVMI': '22 24 03.96N 114 19 09.28E', 'BETTY': '21 29 10.82N 114 33 31.92E',
    'MANGO': '21 36 49.00N 114 30 53.00E', 'CANTO': '21 39 02.63N 113 42 25.09E',
    'MURRY': '21 45 28.37N 113 48 41.97E', 'SILVA': '21 51 04.50N 113 54 10.88E',
    'HH623': '21 51 34.24N 114 12 32.62E', 'HH622': '21 57 14.02N 114 26 43.79E',
    'SIERA': '21 59 12.00N 113 33 12.00E', 'BORDA': '21 41 32.37N 113 24 29.01E',
    'ROCCA': '21 31 55.42N 113 34 51.44E', 'TAXIP': '22 00 39.11N 114 11 04.73E',
    'ADNUX': '22 05 03.55N 114 01 56.09E', 'RIDGO': '22 09 11.98N 113 53 19.23E',
    'LUDLA': '22 13 40.79N 114 04 28.75E',
    # ILS RWY 07L, 07C and 07R (AD 2-VHHH-IAC-05A-1, 03A-1 and 01A-1)
    'TUTBA': '22 14 01.82N 113 42 44.92E', 'VH701': '22 16 50.88N 113 45 21.49E',
    'TONIC': '22 12 47.88N 113 43 21.85E', 'VH710': '22 15 58.80N 113 45 35.61E',
    'STELA': '22 11 53.29N 113 43 49.11E', 'VH720': '22 15 05.94N 113 45 39.56E', 'HH631': '22 07 46.57N 114 07 38.63E',
    'HH632': '22 02 30.12N 114 10 28.02E', 'HH633': '21 53 03.75N 114 15 23.47E',
    'HH634': '21 57 44.18N 114 12 57.27E', 'HH635': '21 51 28.24N 114 08 44.19E',
}

# Coding tables, in openScope restriction syntax (A110 = 11000 ft, A157+ = 4800 m or above, S280 = 280 kt)
_SID_07C = [('HH302', None), ('ROVER', 'S205+'), ('HH322', 'S220'), ('RAMEN', 'A60+')]
_SID_07C_SOUTH = _SID_07C + [('VEDVO', 'A110+'), ('SEGPO', 'A140+')]
_SID_25C = [('HH421', 'S205+'), ('HH422', None), ('HH423', 'S230'), ('VANPU', 'A90-'), ('HH484', None)]
_SID_25C_EAST = _SID_25C + [('SUPAD', 'A150+'), ('HH477', 'A160+'), ('DAKIG', None)]
SIDS = {
    'BEKOL1C': ('07C', _SID_07C + [('HH381', None), ('HH382', 'A80-'), ('AGOMU', None), ('BEKOL', 'A157+')]),
    'DALOL1C': ('07C', _SID_07C_SOUTH + [('DAKIG', None), ('DALOL', None)]),
    'LEKEN1C': ('07C', _SID_07C_SOUTH + [('LUBMO', None), ('LEKEN', None)]),
    'PECAN1C': ('07C', _SID_07C_SOUTH + [('SOSLU', None), ('PECAN', None)]),
    'BEKOL1D': ('25C', _SID_25C + [('HH485', 'A130+'), ('HH486', 'A140+'), ('HH487', None), ('ANRUX', None),
                                   ('BEKOL', 'A157+')]),
    'DALOL1D': ('25C', _SID_25C_EAST + [('DALOL', None)]),
    'LEKEN1D': ('25C', _SID_25C_EAST + [('LEKEN', None)]),
    'PECAN1D': ('25C', _SID_25C + [('SUGAP', 'A140+'), ('SOSLU', None), ('PECAN', None)]),
}

_TO_LIMES = [('LIMES', 'A60-|A30+')]
_TO_RIVMI = [('TEDUR', 'A60-'), ('RIVMI', 'A60-|A45+')]
_CANTO = [('MURRY', 'A130-|A110+'), ('SILVA', None)]
_EAST_OF_SILVA = [('HH623', None), ('HH622', None)]
_RUNWAYS_07 = ['07L', '07C', '07R']
_RUNWAYS_25 = ['25L', '25C', '25R']
STARS = {
    'ABBEY4A': (_RUNWAYS_07, [('ABBEY', None), ('MUSEL', 'A110|S280'), ('HH512', 'A90-'), ('HH511', None)]
                + _TO_LIMES),
    'ABBEY3B': (_RUNWAYS_25, [('ABBEY', None), ('MUSEL', 'A110|S280')] + _TO_RIVMI),
    'BETTY3A': (_RUNWAYS_07, [('BETTY', None), ('MANGO', 'A130|S280'), ('HH511', None)] + _TO_LIMES),
    'BETTY3B': (_RUNWAYS_25, [('BETTY', None), ('MANGO', 'A130|S280')] + _TO_RIVMI),
    'CANTO3A': (_RUNWAYS_07, [('CANTO', 'A130+|S280')] + _CANTO + _TO_LIMES),
    'CANTO3B': (_RUNWAYS_25, [('CANTO', 'A130+|S280')] + _CANTO + _EAST_OF_SILVA + _TO_RIVMI),
    'SIERA7A': (_RUNWAYS_07, [('SIERA', 'S280'), ('CANTO', 'A130+')] + _CANTO + _TO_LIMES),
    'SIERA7B': (_RUNWAYS_25, [('SIERA', 'S280'), ('CANTO', 'A130+')] + _CANTO + _EAST_OF_SILVA + _TO_RIVMI),
    'SIERA7C': (_RUNWAYS_07, [('SIERA', 'S280'), ('BORDA', 'S250'), ('ROCCA', None), ('CANTO', 'A130+')]
                + _CANTO + _TO_LIMES),
    'SIERA7D': (_RUNWAYS_25, [('SIERA', 'S280'), ('BORDA', 'S250'), ('ROCCA', None), ('CANTO', 'A130+')]
                + _CANTO + _EAST_OF_SILVA + _TO_RIVMI),
    # RNAV (GNSS) STARs: to RIDGO (RWY 07R) and to LUDLA, the start of the RNP approaches to RWY 25
    'ABBEY1E': (['07R'], [('ABBEY', None), ('MUSEL', 'A110|S280'), ('HH512', 'A90-'), ('TAXIP', None),
                          ('ADNUX', None), ('RIDGO', 'A30+|S180')]),
    'BETTY1E': (['07R'], [('BETTY', None), ('MANGO', 'A130|S280'), ('HH511', None), ('ADNUX', None),
                          ('RIDGO', 'A30+|S180')]),
    'CANTO1E': (['07R'], [('CANTO', 'A130+|S280')] + _CANTO + [('ADNUX', None), ('RIDGO', 'A30+|S180')]),
    'SIERA1E': (['07R'], [('SIERA', None), ('CANTO', 'A130+|S280')] + _CANTO
                + [('ADNUX', None), ('RIDGO', 'A30+|S180')]),
    'ABBEY2G': (_RUNWAYS_25, [('ABBEY', None), ('MUSEL', 'A110|S280'), ('TEDUR', 'A60-'),
                              ('HH631', 'A60-|A50+|S210'), ('LUDLA', 'A45')]),
    'BETTY2G': (_RUNWAYS_25, [('BETTY', None), ('MANGO', 'A130|S280'), ('HH633', 'A90-'), ('HH632', 'A80-'),
                              ('HH631', 'A60-|A50+|S210'), ('LUDLA', 'A45')]),
    'CANTO2G': (_RUNWAYS_25, [('CANTO', 'A130+|S280')] + _CANTO
                + [('HH635', 'A90-'), ('HH634', None), ('HH632', 'A80-'), ('HH631', 'A60-|A50+|S210'),
                   ('LUDLA', 'A45')]),
    'SIERA2G': (_RUNWAYS_25, [('SIERA', None), ('CANTO', 'A130+|S280')] + _CANTO
                + [('HH635', 'A90-'), ('HH634', None), ('HH632', 'A80-'), ('HH631', 'A60-|A50+|S210'),
                   ('LUDLA', 'A45')]),
}

# Initial approach from the end of the STAR to the IF (IAC tabular descriptions). The ILS of the runways 07
# start at LIMES: 338° to TUTBA/TONIC/STELA at 2000 ft or above, then to the IF at 1500-1700 ft, at 180 kt.
# Without them, the terrain of Lantau raises the minimum vectoring altitude of the game (3000 ft) above the
# glide path where the final has room to join it.
TRANSITIONS = {'LIMES': {'07L': [('TUTBA', 'A20+|S180'), ('VH701', 'A15+|S180')],
                         '07C': [('TONIC', 'A20+|S180'), ('VH710', 'A17+|S180')],
                         '07R': [('STELA', 'A20+|S180'), ('VH720', 'A17+|S180')]}}

# ATC Surveillance Minimum Altitude Chart (AD 2-VHHH-SMAC-1), read off the chart (about 0.2 NM): 3000 ft within
# 30 NM of the airport (and 25 NM of Macao), 4500 ft beyond, and the areas around Lantau Island (4100 ft), Castle
# Peak (3100 ft), Tai Mo Shan (4300 ft), Ma On Shan (3500 ft) and the RWY 07 intermediate approach area (1500 and
# 2000 ft). The first area that contains a position applies, so the exceptions go first.
MCU = (22.137, 113.5959)
LANTAU = ((22.2616, 113.9298), 5.4, 22.1806)
CASTLE_PEAK = ((22.3941, 113.9529), 3.2)
TAI_MO_SHAN = [(22.5078, 114.0692), (22.4737, 114.058), (22.4282, 114.0505), (22.3789, 114.0655), (22.3486, 114.0992),
               (22.3425, 114.1105), (22.385, 114.4069), (22.62, 114.42), (22.62, 114.07)]
MA_ON_SHAN = [(22.3425, 114.1105), (22.382, 114.3806), (22.3008, 114.2568), (22.2918, 114.2193), (22.3145, 114.1743)]
INTERMEDIATE_1500 = [(22.3111, 113.6597), (22.3799, 113.8747), (22.3452, 113.8955), (22.3315, 113.8691),
                     (22.3099, 113.8297), (22.2633, 113.7903), (22.2218, 113.7779), (22.1906, 113.7368),
                     (22.1451, 113.7227), (22.1297, 113.6805), (22.2332, 113.6428)]
INTERMEDIATE_2000 = [(22.1297, 113.6805), (22.1451, 113.7227), (22.1906, 113.7368), (22.2218, 113.7779),
                     (22.1155, 113.8156), (22.074, 113.7002)]

HONG_KONG = [['cpa/long', 12], ['cpa/short', 18], ['hke', 10], ['crk/short', 8], ['cpa/cargo', 4],
             ['cca/short', 3], ['ces/short', 3], ['csn/short', 3], ['sia/short', 3], ['jal/short', 2],
             ['ana/short', 2], ['kal/short', 2], ['eva/short', 3], ['cal/short', 3], ['tha/short', 2],
             ['mas/short', 1], ['pal/short', 3], ['gia/short', 1], ['qfa/long', 1], ['uae', 2], ['qtr/long', 2],
             ['baw/long', 1], ['dlh/long', 1], ['afr/long', 1], ['klm/long', 1], ['fdx', 2], ['ups', 2],
             ['axm', 2]]


def boundary_lat(lon):
    """Latitude of the approximate FIR boundary at a longitude"""
    for (lat_a, lon_a), (lat_b, lon_b) in zip(FIR_BOUNDARY, FIR_BOUNDARY[1:]):
        if lon_a <= lon <= lon_b:
            return lat_a + (lat_b - lat_a) * (lon - lon_a) / (lon_b - lon_a)
    return FIR_BOUNDARY[0][0] if lon < FIR_BOUNDARY[0][1] else FIR_BOUNDARY[-1][0]


def tma_part(radius_nm, steps=120):
    """Circle around BIGEX, south of the FIR boundary"""
    lat0, lon0 = BIGEX
    half_width = radius_nm / (60 * math.cos(math.radians(lat0)))
    lons = [lon0 - half_width + 2 * half_width * i / steps for i in range(steps + 1)]
    lons += [lon for _, lon in FIR_BOUNDARY if lons[0] < lon < lons[-1]]
    top, bottom = [], []
    for lon in sorted(lons):
        dx = (lon - lon0) * 60 * math.cos(math.radians(lat0))
        dy = math.sqrt(max(radius_nm ** 2 - dx ** 2, 0)) / 60
        north = min(lat0 + dy, boundary_lat(lon))
        if north > lat0 - dy:
            top.append((round(north, 5), round(lon, 5)))
            bottom.append((round(lat0 - dy, 5), round(lon, 5)))
    return top + bottom[::-1]


def circle(center, radius_nm, south_limit=None, step_deg=10):
    points = [destination(center, bearing, radius_nm) for bearing in range(0, 360, step_deg)]
    if south_limit is not None:
        points = [(max(lat, south_limit), lon) for lat, lon in points]
    return points


def minimum_vectoring_altitudes():
    def area(name, altitude, points):
        return {'name': name, 'altitude': altitude, 'poly': [openscope_latlon(*p) for p in points]}

    center, radius, south = LANTAU
    return [
        area('Lantau Island', 4100, circle(center, radius, south)),
        area('Castle Peak', 3100, circle(*CASTLE_PEAK)),
        area('Tai Mo Shan', 4300, TAI_MO_SHAN),
        area('Ma On Shan', 3500, MA_ON_SHAN),
        area('RWY 07 intermediate approach', 1500, INTERMEDIATE_1500),
        area('RWY 07 intermediate approach', 2000, INTERMEDIATE_2000),
        area('30 NM VHHH', 3000, circle(ARP, 30)),
        area('25 NM MCU', 3000, circle(MCU, 25)),
        area('Hong Kong TMA', 4500, circle(ARP, 120)),
    ]


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n\n')[0])
    parser.add_argument('--aip', required=True)
    parser.add_argument('--tiles', default=os.path.join(ROOT, '.cache', 'terrarium'))
    args = parser.parse_args()

    book = FixBook()
    for match in re.finditer(r'\b([A-Z]{5})#? (\d{6}(?:\.\d+)?[NS]) (\d{7}(?:\.\d+)?[EW])',
                             html_text(os.path.join(args.aip, 'enr44.html'))):
        p = point(match.group(2) + ' ' + match.group(3))
        if distance_nm(ARP, p) < 150:
            book.add(match.group(1), p)
    # AD 2.19: VOR/DME
    book.fixes['SMT'] = point('222015.43N 1135855.46E')
    book.fixes['TD'] = point('221452.42N 1141735.30E')
    for name, text in CHART_FIXES.items():
        book.fixes[name] = chart_point(text)

    sids = {name: build_sid(ICAO, name, runway, [leg(fix, r) for fix, r in legs], legs[-1][0])
            for name, (runway, legs) in SIDS.items()}
    stars = {}
    for name, (runways, legs) in STARS.items():
        transitions = TRANSITIONS.get(legs[-1][0], {})
        stars[name] = build_star(ICAO, name, [leg(fix, r) for fix, r in legs],
                                 {runway: [leg(fix, r) for fix, r in transitions.get(runway, [])]
                                  for runway in runways})

    config_runways = {'east': ('07L', '07C'), 'west': ('25R', '25C')}
    arrival_stars = {'east': {'ABBEY': 'ABBEY4A', 'BETTY': 'BETTY3A', 'CANTO': 'CANTO3A', 'SIERA': 'SIERA7A'},
                     'west': {'ABBEY': 'ABBEY3B', 'BETTY': 'BETTY3B', 'CANTO': 'CANTO3B', 'SIERA': 'SIERA7B'}}
    arrival_flows = {'ABBEY': (4, [13000, 15000], 280, HONG_KONG), 'BETTY': (3, [14000, 16000], 280, HONG_KONG),
                     'CANTO': (4, [14000, 16000], 280, HONG_KONG), 'SIERA': (3, [14000, 16000], 280, HONG_KONG)}
    departure_sids = {config: {name[:5]: name for name, (runway, _) in SIDS.items() if runway == rwys[1]}
                      for config, rwys in config_runways.items()}
    departure_flows = {'BEKOL': (5, HONG_KONG), 'DALOL': (3, HONG_KONG), 'LEKEN': (3, HONG_KONG),
                       'PECAN': (3, HONG_KONG)}
    patterns = spawn_patterns(ICAO, book, sids, arrival_stars, arrival_flows,
                              {c: r[0] for c, r in config_runways.items()}, departure_sids, departure_flows,
                              {c: r[1] for c, r in config_runways.items()}, ARP)
    fixes = used_fixes(book, sids, stars, patterns, ICAO, ARP, nearby_nm=30)

    print('elevation tiles...', file=sys.stderr)
    grid, lats, lons = elevation_grid(21.3, 113.2, 23.0, 115.1, 10, args.tiles)
    airport = {
        'airac': AIRAC,
        'radio': {'twr': 'Hong Kong Tower', 'app': 'Hong Kong Approach', 'dep': 'Hong Kong Departure'},
        'icao': ICAO,
        'iata': 'HKG',
        'magnetic_north': -3,
        'ctr_radius': 80,
        'ctr_ceiling': 25000,
        'initial_alt': 5000,
        'position': openscope_dms(*ARP) + [f'{ELEVATION_FT}ft'],
        'rangeRings': {'enabled': True, 'center': openscope_dms(*ARP), 'radius_nm': 5},
        'has_terrain': True,
        'wind': {'angle': 70, 'speed': 10},
        'arrivalRunway': '07L',
        'departureRunway': '07C',
        'runwayConfigurations': [
            {'name': 'east', 'arrivalRunway': '07L', 'departureRunway': '07C', 'runways': ['07L', '07C']},
            {'name': 'west', 'arrivalRunway': '25R', 'departureRunway': '25C', 'runways': ['25R', '25C']},
        ],
        'taxiTimes': {'07C': 480, '25C': 480, '07L': 420, '25R': 420, '07R': 540, '25L': 540},
        'arrivalSpawn': {'preSpawn': False, 'minimumIntervalSeconds': 90},
        'weather': {'climatology': {'fogPerHour': 0.02, 'thunderstormsPerHour': 0.25, 'temperature': 26}},
        'defaultMaps': ['Base Map'],
        'airspace': [
            polygon(tma_part(80), 8000, 25000, 'A'),
            polygon(tma_part(50), 2000, 25000, 'A'),
            polygon([point(p) for p in CTR.split(', ')], 0, 9000, 'C'),
        ],
        'fixes': fixes,
        'runways': runways_json(RUNWAYS),
        'sids': sids,
        'stars': stars,
        'minimumVectoringAltitudes': minimum_vectoring_altitudes(),
        'spawnPatterns': patterns,
        'maps': [{'name': 'Base Map', 'lines': map_lines(coast_rings(grid, lats, lons, minimum_area=0.0005), RUNWAYS,
                                                       bbox=(lats.min(), lons.min(), lats.max(), lons.max()))}],
    }
    write_airport(ICAO, airport, terrain_geojson('vhhh', grid, lats, lons, levels_ft=(1000, 2000, 3000)))


if __name__ == '__main__':
    main()
