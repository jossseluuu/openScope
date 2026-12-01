# Puntuación

La puntuación se basa en muchas variables independientes. Se calcula sumando todas las variables después de
multiplicar cada una por su propio factor (de modo que una colisión mortal resta muchos más puntos que un
aterrizaje con viento cruzado, por ejemplo).

## Llegada

Cada aeronave de llegada que aterriza con éxito te da 10 puntos.

## Salida

Cada aeronave de salida que se encamina con éxito fuera del espacio aéreo con la autorización a su ruta de salida
presentada te da 10 puntos.

## Llegada fallida

Pierdes 200 puntos por cada aeronave de llegada que sale de la zona (y por tanto no ha aterrizado).

## Salidas fallidas

Debemos autorizar a todas las aeronaves a la ruta de su plan de vuelo antes de que salgan de nuestro espacio aéreo.
Si salen del espacio aéreo sin haber sido autorizadas a su fijo deseado (normalmente lo hacemos mediante una SID),
pierdes 25 puntos.

## Zonas restringidas

Pierdes 200 puntos cada vez que una aeronave penetra en una zona restringida.

## Aterrizajes con viento

Cuando una aeronave se ve obligada a aterrizar con viento cruzado o de cola, pierdes 2 puntos por nudo,
multiplicados por el ángulo (es decir, si es viento de cara directo, pierdes 0 puntos; si es viento de cola directo
de 10 kt, pierdes 20 puntos).

## Colisiones

Se pierden 1000 puntos cuando dos aeronaves colisionan (a unos 50 pies verticalmente y 165 pies lateralmente) o una
aeronave vuela contra el terreno.

## Incursiones en pista

Pierdes 500 puntos cuando una aeronave aterriza o inicia la carrera de despegue en una pista ocupada por otra
aeronave. Las aeronaves que aterrizan ocupan la pista durante su tiempo de ocupación de pista (de 45 a 70 segundos
según su tamaño); las salidas, hasta que estén en el aire pasado el final de la pista.

## Pérdida de separación

Pierdes 200 puntos cada vez que dos aeronaves bajo tu control pierden la separación radar (3 NM o 1000 ft) o se
acercan más del mínimo en la misma aproximación final. Cada pérdida se cuenta una sola vez, por mucho que dure. A
las aeronaves que entran en tu espacio aéreo ya demasiado cerca se les dan 60 segundos para separarse.

También pierdes 200 puntos cuando una salida inicia su carrera de despegue mientras una llegada está a menos de
2 NM del umbral de la misma pista.

## Estela turbulenta

Pierdes 100 puntos cuando no se respeta la separación por estela turbulenta: distancia entre aeronaves consecutivas
en la misma final, o tiempo entre salidas de la misma pista (o de pistas paralelas a menos de 2500 ft). Los mínimos
dependen del perfil normativo del aeropuerto: RECAT-EU en Europa, FAA JO 7110.65 en EE. UU. y ICAO Doc 4444 en el
resto.

## Altitud mínima de vectorización

En los aeropuertos con datos de terreno, pierdes 150 puntos cada vez que una aeronave que vuela un rumbo asignado
por ti desciende más de 100 ft por debajo de la altitud mínima de vectorización (1000 ft sobre el terreno en un
radio de 3 NM).

## Emergencias

De vez en cuando un vuelo declara una emergencia (squawk 7700) y se dibuja en rojo; la frecuencia se fija con el
ajuste «Emergencies (squawk 7700)» (1 % de los vuelos por defecto). Debe aterrizar antes de su plazo, de al menos 15
a 25 minutos según el tipo de emergencia, más si declara lejos. Ganas 50 puntos (además de los 10 del aterrizaje)
cuando aterriza a tiempo, y pierdes 300 puntos cuando vence el plazo con la aeronave aún en el aire o cuando sale
del espacio aéreo. Ver [emergencias](emergencias.md).

## Frustradas

Pierdes 50 puntos por cada frustrada, la hayas ordenado tú o haya tenido que hacerla el piloto: las aeronaves hacen
la frustrada cuando no están estabilizadas a 1000 ft sobre la pista (no establecidas, o más de 20 kt por encima de
su velocidad de aterrizaje) o cuando la pista está ocupada a 200 ft.

## Despegues cancelados

El comando `abort` cancela un despegue. Pierdes 50 puntos cuando nada lo justificaba: la pista estaba libre, había
pasado el intervalo de estela, ninguna llegada estaba más cerca que la separación llegada-salida más 1 NM y ninguna
aeronave en emergencia iba a aterrizar en esa pista en los 4 minutos siguientes. Una cancelación justificada no
puntúa.

## Despegues con viento

Los despegues más allá del límite de viento de cola (5 kt) o de viento cruzado (20 kt) del perfil normativo cuestan
lo mismo que un aterrizaje con viento de cola o cruzado fuerte.

## ~~Aviso~~

~~Cada vez que se emite un aviso para una aeronave se pierden 5 puntos. El aviso más común es cuando dos aeronaves
están separadas por menos de 3 millas náuticas o menos de 1000 pies de altitud. Sin embargo, hay varias situaciones
en las que las aeronaves pueden estar separadas por menos; para más detalles consulta las
[reglas de separación de aeronaves](../motor/separacion-aeronaves.md)~~

## ~~Rodaje abortado~~

~~Se pierden 2 puntos cada vez que se aborta el rodaje de una aeronave (es decir, cuando quieres asignarle una pista
distinta).~~
