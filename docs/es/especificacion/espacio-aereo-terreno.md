<!-- Página generada por tools/docs/generate-spec.js desde reglas.yaml. No la edites a mano. -->

# Espacio aéreo y terreno

✔︎ = valor comprobado automáticamente contra el código (`test/spec/reglas.spec.js`).

## Espacio aéreo (ASP)

| ID | Regla | Valor | Fuente | Implementado en | Estado |
|---|---|---|---|---|---|
| <a id="asp-001"></a>**ASP-001** | Una aeronave que sale de todos los polígonos de espacio aéreo (lateralmente o por debajo de su suelo) deja de ser controlable y se elimina | AIRSPACE_BUST | Decisión del motor | <code>aircraft/AircraftController.js; game/GameController.js (AIRSPACE_BUST)</code> | implementado |
| <a id="asp-002"></a>**ASP-002** | Entrar en una zona restringida por debajo de su techo | RESTRICTED_AREA_ENTRY | ICAO Anexo 11 2.17 | <code>realism/RealismController.js; game/GameController.js (RESTRICTED_AREA_ENTRY)</code> | implementado |
| <a id="asp-003"></a>**ASP-003** | Un sector con suelo 0 empieza en la superficie (SFC), también en aeropuertos por debajo del nivel del mar | SFC | ICAO Anexo 11 (CTR desde la superficie) | <code>airport/AirspaceModel.js (isPointInside); bot/botGeometry.js (isInsideAirspaceAt)</code> | implementado |

**Notas**

- **ASP-001:** Para una llegada cuenta -200. Por eso los bots respetan los suelos escalonados.
- **ASP-003:** Antes del 2026-11-26 una aeronave en tierra en EHAM (-11 ft) quedaba por debajo del CTR, no era controlable y cada aterrizaje contaba como AIRSPACE_BUST.

## Terreno y altitudes mínimas (TER)

| ID | Regla | Valor | Fuente | Implementado en | Estado |
|---|---|---|---|---|---|
| <a id="ter-001"></a>**TER-001** | Altitud mínima de vectorización (MVA) = terreno más alto en 3 NM alrededor + 1000 ft de franqueamiento | +1000 ft, radio 3 NM | ICAO Doc 8168 Vol II; FAA JO 7210.3 (MVA) | <code>realism/TerrainClearance.js (OBSTACLE_CLEARANCE_FT, MVA_BUFFER_NM)</code> | implementado |
| <a id="ter-002"></a>**TER-002** | Se considera violación de altitud mínima cuando la aeronave está más de 100 ft por debajo de la MVA (resolución del modo C) | 100 ft | Resolución del modo C | <code>realism/RealismController.js (MINIMUM_ALTITUDE_TOLERANCE_FT)</code> | implementado |
| <a id="ter-003"></a>**TER-003** | Si el aeropuerto publica una carta de altitudes mínimas de vigilancia (SMAC/MVA), la MVA es la del primer área publicada que contiene la posición; fuera de todas se aplica TER-001 | campo minimumVectoringAltitudes del JSON del aeropuerto | ICAO Doc 4444 8.6.5.2 (altitudes mínimas publicadas por la autoridad ATS); AIP Hong Kong AD 2-VHHH-SMAC-1 | <code>realism/TerrainClearance.js (getMinimumVectoringAltitude)</code> | implementado |
