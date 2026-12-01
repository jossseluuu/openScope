# Formato de aeronave

## Ejemplo de archivo de aeronave

```javascript
{
    "name": "Boeing 747-400",   - Nombre oficial de la aeronave¹
    "icao": "B744",             - Identificador ICAO de la aeronave¹
    "engines": {
        "number": 4,            - Número de motores¹
        "type": "J"             - Tipo de motores¹ - [J = reactor / T = turbohélice / P = pistón]
    },
    "weightClass": "H",         - categoría de estela turbulenta¹
    "category": {
        "srs": 3,               - Categoría de separación en la misma pista (SRS)²
        "lahso": 10,            - Categoría LAHSO (aterrizar y mantener antes de la intersección)²
        "recat": "B",           - Categoría de la recategorización de estela turbulenta²
        "recatEu": "B",         - Categoría de estela RECAT-EU (de A a F)⁵
        "wakeFaa": "HEAVY"      - Clase de estela FAA JO 7110.65 (SUPER, HEAVY, B757, LARGE, SMALL)⁶
    },
    "ceiling": 45000,           - Techo de servicio³
    "rate": {
        "climb":      1500,     - Régimen de ascenso³
        "descent":    3000,     - Régimen de descenso³
        "accelerate": 4,        - Tasa de aceleración (tu mejor estimación, entre ~1 y 5)
        "decelerate": 2         - Tasa de deceleración (tu mejor estimación, entre ~1 y 5)
    },
    "runway": {
        "takeoff": 3.300,       - Distancia de despegue necesaria³ (km)
        "landing": 2.130        - Distancia de aterrizaje necesaria³ (km)
    },
    "speed":{
        "min":     135,         - Velocidad de pérdida³ (velocidad mínima)
        "landing": 150,         - Velocidad de aterrizaje³ (en el umbral)
        "cruise":  492          - Velocidad de crucero típica³, en nudos (la aeronave volará a la menor de estas velocidades)
        "cruiseM": 0.81,        - Velocidad de crucero típica³, en mach (la aeronave volará a la menor de estas velocidades); si no está disponible, pon null
        "max":     507,         - Velocidad máxima operativa⁴ (Vmo, en nudos)
        "maxM":    0.83         - Mach máximo operativo⁴ (Mmo)
    },
    "capability": {
        "ils": true,            - V/F: si la aeronave tiene equipo ILS
        "fix": true             - V/F: si la aeronave tiene equipo VOR o GPS
    }
}
```

## Notas

Fuentes recomendadas:

1. [https://www.icao.int/publications/DOC8643/Pages/Search.aspx](https://www.icao.int/publications/DOC8643/Pages/Search.aspx)
1. [https://www.faa.gov/documentLibrary/media/Order/2017-03-07_FAA_Order_JO_7360.1B_Aircraft_Type_Designators.pdf](https://www.faa.gov/documentLibrary/media/Order/2017-03-07_FAA_Order_JO_7360.1B_Aircraft_Type_Designators.pdf)
1. [https://contentzone.eurocontrol.int/aircraftperformance/default.aspx](https://contentzone.eurocontrol.int/aircraftperformance/default.aspx)
1. [https://www.easa.europa.eu/document-library/type-certificates](https://www.easa.europa.eu/document-library/type-certificates) o [http://www1.airweb.faa.gov/Regulatory_and_Guidance_Library/rgMakeModel.nsf/MainFrame?OpenFrameSet](http://www1.airweb.faa.gov/Regulatory_and_Guidance_Library/rgMakeModel.nsf/MainFrame?OpenFrameSet)
(Intenta encontrar el PDF correcto y busca «VMO» o «MMO»)
1. [EUROCONTROL RECAT-EU](https://www.eurocontrol.int/publication/european-wake-turbulence-categorisation-and-separation-minima-approach-and-departure):
A super pesada, B pesada superior, C pesada inferior, D media superior (envergadura de 32 m o más), E media inferior, F ligera
1. FAA JO 7110.65 5-5-4: Super (A388, A225), Heavy, B757, Large, Small (masa máxima de despegue de 41 000 lb o menos)

`recatEu` y `wakeFaa` los usa la capa de realismo para la separación por estela turbulenta
(véase [realismo](realismo.md)). Si faltan, se derivan de `weightClass`.
