# Creating an airport from the AIP

Procedure for adding an airport at the level of LEMD, LEMG and LEPA. The data comes from the current AIP. Whatever can be read from an AIP table is read with a script, so the airport can be regenerated every AIRAC cycle.

## Tools (`tools/aip/`)

| File | What it does |
|---|---|
| `aiplib.py` | AIP coordinates ↔ decimals, geodesy (distance, bearing, destination point, arcs), AWS *terrarium* elevation tiles (downloaded with a cache), contours and coastline of an island. |
| `enaire_airspace.py` | Reads the sectors of a TMA from ENAIRE's ENR 2.1: coordinates, arcs around an ARP and "following the coastline" segments, plus the vertical bands. Neighbouring sectors that cite the same points get the same vertices, so shared borders are welded together. |
| `sia_charts.py` | Reads the French eAIP: text of the HTML pages, TMA/CTR parts with arcs, DATA point lists and RNAV coding tables (SID, STAR, INA) converted with `pdftotext -table`. |
| `enaire_charts.py` | Reads ENAIRE's charts: "WPT COORD" tables, tabular descriptions of RNAV procedures (with their restrictions in openScope format) and the significant points from ENR 4.4. |
| `airport_builder.py` | Shared pieces: fix book with radial/DME points, SID and STAR assembly, spawn patterns, terrain, map and writing. |
| `build_<icao>.py` | One per airport: builds `assets/airports/<icao>.json` and `assets/airports/terrain/<icao>.geojson`. `build_lebl.py` is the template for all-RNAV airports; `build_lepa.py`, for conventional procedures. |

Requirements: Python 3.10+ with `numpy`, `pillow` and `matplotlib` (only `contourpy` from the latter is used), and `pdftotext` (Poppler; on Windows it ships with Git for Windows in `mingw64/bin`).

## Steps

### 1. Download the AIP

On ENAIRE, the documents for an aerodrome are at `https://aip.enaire.es/AIP/contenido_AIP/AD/AD2/<folder>/`. The folder is not always the identifier: Palma is `LEPA_LESJ` (it shares AD 2 with Son Bonet). The full list is on the front page `https://aip.enaire.es/AIP/` (search for `contenido_AIP/AD/AD2/`). You need to download:

- `LE_AD_2_<folder>_en.pdf`: AD 2 text (runways, CTR, navaids, preferential runway use).
- `..._SID_<n>_en.pdf`, `..._STAR_<n>_en.pdf`, `..._IAC_<n>_en.pdf`: charts.
- `contenido_AIP/ENR/LE_ENR_2_1_en.pdf` (TMA and CTR), `LE_ENR_4_1_en.pdf` (navaids) and `LE_ENR_4_4_en.pdf` (significant points).

`curl` needs a browser `User-Agent` header. Each PDF is converted twice: `pdftotext -layout` for reading and `pdftotext -raw` for the scripts (it comes out in reading order and does not mix columns).

### 2. Runways and navaids

From AD 2.12 (thresholds, elevation, displaced thresholds), AD 2.19 (navaids with their station declination and ILS category) and AD 2.20 (preferential configurations: which runway for arrivals and which for departures). They are written by hand in the script, with the source section in a comment.

### 3. Airspace

`parse_sectors(texto_enr21, 'TPAM')` returns the sectors; `sector_polygon()` converts them to polygons. For coastline segments, the island's coast is extracted from the elevation tiles (0.5 m contour, simplified to about 150 m) and followed along the shortest path between the two points. The CTR from AD 2.17 is added. Check by eye by drawing the polygons (matplotlib) and with the validator (AP-008 detects polygons that cross themselves).

### 4. Fixes and procedures

- RNAV procedures: `tabular_procedures()` on each chart.
- Conventional procedures: written by hand from the textual description. Radial/DME points are computed from the position and station declination of the navaid and named `_<VOR><radial>D<distance>` (for example `_JOA236D07`). DME arcs are drawn with one point every 10°.
- STARs end at an IAF. The transition to the IF of each runway comes from the initial legs of the RNP approaches (IAC charts).
- Only the SIDs for the departure runways of each configuration need to be modelled.

### 5. Terrain and map

Contours every 1000 ft from the same elevation tiles, saved in metres like the other airports. The base map carries the coastline and the runway centreline extensions of runways with ILS.

The game's MVA comes from the terrain (TER-001: ceiling of the highest 1000 ft band within 3 NM, plus 1000 ft) and is conservative. If the AIP publishes an *ATC Surveillance Minimum Altitude Chart* (SMAC or MVA), it is copied into `minimumVectoringAltitudes` (TER-003): a list of `{ name, altitude, poly }` areas in which the first one containing the position takes precedence, so exceptions go before the general area. It was needed at VHHH: with the terrain-derived MVA (3000 ft next to Lantau) there was no room to intercept ILS 07 inside the airspace, and the chart publishes 1500-2000 ft in that area.

### 6. Traffic

Airlines and fleets that exist in `assets/airlines/` (fleets are case-sensitive). Staggered arrivals with `arrivalSpawn` (`preSpawn: false`). Each departure ends at a fictitious point `_<SID>_X`, 30 NM beyond the exit point, so that it leaves the airspace. The per-route rates are an estimate and are noted as such in the guide.

### 7. Checks

1. `npm run validate:airports -- <icao>`: no errors.
2. Entry in `assets/airports/airportLoadList.json`, guide in `docs/aeropuertos/guias/<icao>.md` and a link in the guide index.
3. `node tools/sim/run-bot.js --bot A --airport <icao> --minutes 60 --seed 4` with both configurations (`--wind`): no losses on spawn and no aircraft leaving the airspace because of their procedure.
4. Test without a bot, the way the user plays (`towerController: 'SYSTEM'`), and in the browser: what is seen at start, labels, maps and performance.
5. Add it to `bots/configs/airports.json` once it flies well.

## Airports made this way

| Airport | AIRAC | Script |
|---|---|---|
| LEPA Palma de Mallorca | 2610 | `tools/aip/build_lepa.py` |
| LEBB Bilbao | 2610 | `tools/aip/build_lebb.py` (charts in Spanish only: the tables are bilingual) |
| EHAM Amsterdam-Schiphol | 2611 | `tools/aip/build_eham.py` (LVNL eAIP: SID tables and abbreviated STAR descriptions in the HTML of AD 2.22; the server requires a browser User-Agent) |
| LFPG Paris-Charles de Gaulle | 2610 | `tools/aip/build_lfpg.py` (France eAIP: HTML + coding tables with `pdftotext -table`, `sia_charts.py` reader) |
| WSSS Singapore-Changi | 2611 | `tools/aip/build_wsss.py` (CAAS eAIP: abbreviated descriptions on the back of each SID/STAR chart, `caas_charts.py` reader) |
| VHHH Hong Kong | 2613 | `tools/aip/build_vhhh.py` (Hong Kong eAIP: the charts are images with no text; the legs were transcribed by hand from the "FMC Database Coding Reference" table on the back of each chart, see below) |
| LEBL Barcelona-El Prat | 2609 | `tools/aip/build_lebl.py` (all RNAV: procedures 100% from the tables) |

LEMD and LEMG were made with the same method, but their scripts were not kept.

## Pending airports and why

| Airport | Status | What is needed |
|---|---|---|
| LSGG Geneva | Not started | The Swiss AIP (skybriefing) requires registration. There is no alternative public source with SID/STAR: create a free account and download the PDFs for AD 2 LSGG, ENR 2.1 and ENR 4.4. |
| RJBB Osaka-Kansai | Old openScope data, disabled | Japan's AIS requires registration (and was not responding from here). Same as LSGG. |
| YSSY Sydney | Not started | Airservices Australia publishes the DAP after accepting terms that only allow viewing it on screen for personal, non-commercial use. Using it for data in a public repository is the project owner's decision. |

With the PDFs downloaded, the procedure is the one on this page. For charts that are only images, see the next section.

## Charts that are only images

If `pdftotext` extracts no text from a chart (Hong Kong), each page is converted to PNG and transcribed by looking at it. With `pypdfium2` (`pip install pypdfium2`, Poppler is not needed):

```python
import pypdfium2 as pdfium
for i, page in enumerate(pdfium.PdfDocument('carta.pdf')):
    page.render(scale=1.6).to_pil().save(f'carta-p{i + 1}.png')
```

What is transcribed is written into the airport's script, with the source chart in a comment, so it can be reviewed in the next AIRAC cycle.
