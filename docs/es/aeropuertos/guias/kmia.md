### Sobre esta instalación
ATCT y TRACON de Miami (MIA), Miami, Florida, EE. UU.
1,01 M de operaciones anuales (TRACON) en 2016 (<a href="https://aspm.faa.gov/opsnet/sys/Tracon.asp" target="_blank">FAA ATADS</a>)

El TRACON de Miami, parte de la instalación de la torre de control de tránsito aéreo del Aeropuerto Internacional de Miami, atiende todo el tráfico por debajo de 16.000 ft en las áreas metropolitanas de Miami y Fort Lauderdale. Miami es muy, muy activo, pero tampoco hay que subestimar los aeropuertos satélite de su espacio aéreo. Unos 277.000 movimientos anuales no involucran _ni_ a Miami _ni_ a Fort Lauderdale, lo que significa que incluso los sectores de los satélites pueden ponerte en apuros.

### Espacio aéreo


### Procedimientos de instrumentos
Los procedimientos son bastante manuales: los controladores todavía deben emitir las restricciones de cruce estándar que las cartas indican como "esperadas". Hay algunas divisiones importantes que conviene conocer:

1. Hay dos conjuntos de SID: unas se usan de día (0600-2300 local) y las otras solo de noche, por atenuación de ruido.
SID diurnas (0600-2300):
- EONNS2
- HEDLY2
- MIA6
- MNATE2
- PADUS2
- VALLY2
- WINCO2

SID nocturnas (2300-0600):
- BSTER2 (solo operaciones al oeste)
- DEEEP2 (solo operaciones al oeste)
- HITAG2 (solo operaciones al este)
- JONZI2 (solo operaciones al este)
- POTTR6 (solo operaciones al este)
- SOUBY5 (solo operaciones al este)

### Sectores disponibles en OpenScope
```
V - Final North (default)
----------------------------------------
A - Final South (unavailable)
N - Feeder North (unavailable)
S - Feeder South (unavailable)
D - Departure North (unavailable)
W - Departure South (unavailable)
F - FLL Final North (unavailable)
J - FLL Feeder/Final South (unavailable)
R - FLL North Feeder (unavailable)
Q - FLL Southwest (unavailable)
Z - FLL Southeast (unavailable)
L - FLL North Departure (unavailable)
G - FLL Satellite (unavailable)
H - TMB Arrival (unavailable)
```

### Aeropuertos de interés

#### KMIA (aeropuerto principal)
Miami International
426.474 operaciones anuales

Miami es, por supuesto, el aeropuerto más activo de los atendidos por el TRACON de Miami. Debido a los vientos predominantes del este, las pistas están alineadas este-oeste y con frecuencia se opera en flujo este, con vientos bien orientados. Esto también favorece la atenuación de ruido, ya que las aeronaves despegan de forma natural sobre el mar y no sobre zonas pobladas.

Durante los periodos de mucho volumen de llegadas, Miami utiliza operaciones de aterrizaje y espera corto (LAHSO) para las llegadas a la pista 9 y a la pista 12. Normalmente, las llegadas a la pista 9 mantienen toda la longitud, y los B737/A320 y similares (o más pequeños) aterrizan en la pista 12 con instrucciones de esperar antes de la pista 9. Esta es la forma más habitual de operar, aunque los controladores pueden cambiarla sobre la marcha.

Durante los periodos de mucho volumen de salidas, Miami usa sobre todo la pista 8R, y la pista 9 se utiliza para algunas aeronaves pesadas; la asignación suele depender de la posición de estacionamiento.

MIA no dispone de posiciones de monitor de final y, por tanto, no puede realizar aproximaciones paralelas independientes simultáneas. Si se usan llegadas en paralelo, debe aplicarse separación escalonada.

#### KFLL
Fort Lauderdale / Hollywood International
306.728 operaciones anuales  
18,2 nm al nornoreste de KMIA

En cuanto a espacio aéreo, Fort Lauderdale está a muy poca distancia de Miami, y probablemente solo por ello no tiene su propio TRACON. Es un lugar bastante activo y, debido a la proximidad de otro aeropuerto de gran volumen (Miami), simplemente no hay mucho margen para ser creativo en las zonas entre ambos aeropuertos. Tiene dos pistas paralelas alineadas este-oeste (que son aproximadamente paralelas a las de Miami), 10L y 10R. Hay más tráfico de aviación general en KFLL que en KMIA, pero sigue estando abrumadoramente dominado por las compañías aéreas (para la aviación general, véanse TMB y OPF).

#### KTMB
Miami Executive (Tamiami)
282.066 operaciones anuales
11,8 nm al suroeste de KMIA

Un satélite de MIA cuyo tráfico se compone sobre todo de aviación general itinerante, lo que significa que puede ser un avispero de VFR en las horas punta. Aparte de los chárteres para el "1 %", este aeropuerto existe únicamente para saciar la sed de la gente de tener un lugar donde hacer circuitos de tránsito o al que ir y volver volando los fines de semana. Es el tipo de lugar que da nombre a los "snowbirds" y a los "weekend warriors".

#### KHWO
North Perry
190.955 operaciones anuales
12,6 nm al nornoreste de KMIA

Un satélite de FLL al sur del área de Fort Lauderdale.

#### KPMP
Pompano Beach Airpark
186.534 operaciones anuales
28,7 nm al nornoreste de KMIA

Un satélite de FLL al norte del área de Fort Lauderdale.

#### KFXE
Fort Lauderdale Executive
174.391 operaciones anuales
24,9 nm al nornoreste de KMIA

Un aeropuerto satélite de FLL con tráfico destinado al área de Fort Lauderdale.

#### KPBI
Palm Beach International
148.896 operaciones anuales (aeropuerto)
300.983 operaciones anuales (TRACON)

Nuestros vecinos al norte de Miami: el aeropuerto de Palm Beach y su TRACON de Palm Beach trabajan en estrecha colaboración con el TRACON de Miami. Tiene mucha menos actividad que Miami, pero controla un área bastante grande.

#### KOPF
Miami Opa Locka Executive
141.195 operaciones anuales
6,7 nm al norte de KMIA

Un aeropuerto satélite de FLL con mucha actividad, con la mayoría del tráfico corporativo destinado al área de Miami.

#### KBCT
Boca Raton
88.269 operaciones anuales
36,2 nm al nornoreste de KMIA

Boca aparece en el mapa de vídeo de Miami y está justo en el perímetro norte representado en openScope. Sin embargo, por la estratificación real del espacio aéreo, las altitudes de 4.000 ft e inferiores sobre el aeropuerto de Boca Raton las controla el TRACON de Palm Beach, por lo que el TRACON de Miami transferirá las aeronaves a Palm Beach en lugar de prestar directamente servicios de aproximación y salida en este aeropuerto.

### Recursos adicionales
<a href="https://www.youtube.com/watch?v=zb5nvUY6IRY" target="_blank">Grabación de la aproximación (final) de Miami</a>
<a href="https://www.youtube.com/watch?v=fvD1-SBq0hg" target="_blank">Grabación de la aproximación de Miami durante una caída del radar</a>
