# Referencia de comandos de aeronave

## Índice

[Comandos de salida](#comandos-de-salida)

- [Autorizado según plan](#autorizado-según-plan)
- [Ascender según SID](#ascender-según-sid)
- [Despegue](#despegue)
- [Rodaje](#rodaje)

[Comandos de llegada](#comandos-de-llegada)

- [Esperar pista](#esperar-pista)
- [Descender según STAR](#descender-según-star)
- [Frustrada](#frustrada)
- [ILS](#ils)

[Comandos de ruta](#comandos-de-ruta)

- [~~Fijo~~](#fijo)
- [Espera](#espera)
- [Salir de la espera](#salir-de-la-espera)
- [Proceder directo](#proceder-directo)
- [Ruta](#ruta)
- [Reruta](#reruta)
- [SID](#sid)
- [STAR](#star)

[Comandos de instrucción básica de control](#comandos-de-instrucción-básica-de-control)

- [Altitud](#altitud)
- [Volar rumbo actual](#volar-rumbo-actual)
- [Rumbo](#rumbo)
- [Velocidad](#velocidad)

[Comandos condicionales o a discreción del piloto](#comandos-condicionales-o-a-discreción-del-piloto)

- [Cruzar](#cruzar)

[Comandos de consulta a la aeronave](#comandos-de-consulta-a-la-aeronave)

- [Decir altitud](#decir-altitud)
- [Decir altitud asignada](#decir-altitud-asignada)
- [Decir rumbo](#decir-rumbo)
- [Decir rumbo asignado](#decir-rumbo-asignado)
- [Decir velocidad indicada](#decir-velocidad-indicada)
- [Decir velocidad asignada](#decir-velocidad-asignada)

[Comandos varios](#comandos-varios)

- [Abortar](#abortar)
- [Alinear](#alinear)
- [Transpondedor](#transpondedor)

[Comandos del sistema](#comandos-del-sistema)

- [Aeropuerto](#aeropuerto)
- [Emergencia](#emergencia)
- [Pausa](#pausa)
- [Aceleración de tiempo](#aceleración-de-tiempo)
- [Tutorial](#tutorial)

---

## Comandos de salida

Estos comandos los usan las aeronaves de salida.

### Autorizado según plan

_Alias -_ `caf`

_Información -_ Este comando indica a la aeronave que está autorizada a seguir el plan de vuelo que solicitó al
aparecer. Por tanto, cuando una salida aparece en tierra y su ficha muestra que ha presentado una SID concreta, no
hace falta usar el comando `sid`. Basta con autorizarla «según plan» con el comando `caf` y la aeronave se encarga
del resto.

_Sintaxis -_ `AAL123 caf`

### Ascender según SID

_Alias -_ `cvs`

_Información -_ Autoriza a la aeronave a ascender de acuerdo con la SID que figura actualmente en su plan de vuelo.
Ascenderá hasta su altitud de crucero presentada, cumpliendo todas las restricciones de altitud y velocidad
publicadas en el procedimiento. Opcionalmente, puede indicarse una altitud para fijar hasta dónde ascender.

_Sintaxis -_ `AAL123 cvs` o `AAL123 cvs [alt]`

### Despegue

_Alias -_ `takeoff`, `to`, `cto`, `/`

_Tecla rápida -_ `numpad /`

_Información -_ Este comando autoriza a la aeronave indicada a despegar. Ascenderá hasta la altitud para la que
se la autorizó previamente o, si antes se le dijo «ascienda según la SID», de acuerdo con la SID. Si no ha ocurrido
ninguna de las dos cosas, pedirá una asignación de altitud antes de aceptar despegar.

Se puede autorizar a cualquier aeronave que esté esperando antes de la pista, no solo a la primera de la cola, de
modo que las salidas pueden resecuenciarse (por ejemplo, por estela turbulenta o por SID divergentes). La pista debe
estar libre: despegar mientras otra aeronave la ocupa es una incursión en pista.

_Sintaxis -_ `AAL123 cto`

### Rodaje

_Alias -_ `taxi`, `wait`, `w`

_Información -_ Este comando indica a la aeronave que ruede hasta el punto de espera de la pista indicada y se
detenga allí. El rodaje tarda varios minutos (ver `taxiTimes` en el formato de aeropuerto).

_Sintaxis -_ `AAL123 taxi [runway]`

## Comandos de llegada

Estos comandos solo los usan las aeronaves de llegada.

### Esperar pista

_Alias -_ `e`

_Información -_ Informa a la aeronave de la pista que debe esperar para aterrizar. Es útil cuando su ruta depende de
la pista asignada. Si su STAR indica seguir una serie distinta de puntos de recorrido según la pista, podemos usar
este comando para que la aeronave siga la rama deseada de la STAR hacia la pista deseada.

_Sintaxis -_ `AAL123 e [runway]`

### Descender según STAR

_Alias -_ `dvs`

_Información -_ Autoriza a la aeronave a descender de acuerdo con la STAR que figura actualmente en su plan de
vuelo. Descenderá hasta la altitud más baja que exija la STAR y, cuando ya no figuren más restricciones de altitud
y/o velocidad, mantendrá su altitud y velocidad hasta recibir nuevas instrucciones del ATC. Opcionalmente, puede
indicarse una altitud para fijar hasta dónde descender.

_Sintaxis -_ `AAL123 dvs` o `AAL123 dvs [alt]`

### Frustrada

_Alias -_ `ga`, `goaround`

_Información -_ Ordena a una aeronave en aproximación que la interrumpa. La aeronave vuela su rumbo actual y asciende
hasta la altitud de aproximación frustrada (2000 ft sobre el aeropuerto, redondeados a los 1000 ft siguientes), y
necesitará nuevos vectores y una nueva autorización de aproximación. Los pilotos también hacen la frustrada por su
cuenta cuando la aproximación no está estabilizada a 1000 ft sobre la pista o la pista no está libre a 200 ft.

_Sintaxis -_ `AAL123 ga`

### ILS

_Alias -_ `ils`, `i`, `*`

_Tecla rápida -_  `numpad *`

_Información -_ Este comando autoriza una aproximación ILS a una pista. La aeronave continuará con el rumbo
asignado hasta interceptar el localizador y después seguirá automáticamente el eje de pista en dirección al umbral,
descendiendo por la senda de planeo, y aterrizará.

Nota: sustituye al antiguo comando `land` / `l`.

_Sintaxis -_ `AAL123 i [runway]`

## Comandos de ruta

Estos comandos permiten manipular la ruta en el FMS de la aeronave.

### ~~Fijo~~

~~_Alias -_ `f`, `fix`, `track`~~

~~_Sintaxis -_ `AAL123 f [fixname]`~~

*_Este comando está obsoleto_*

### Espera

_Alias -_ `hold`

_Información -_ Este comando ordena a la aeronave entrar en un circuito de espera sobre un fijo concreto hasta
nuevo aviso. (Si no se indica fijo, la intención es que la aeronave espere sobre su posición actual, pero esto
todavía no está implementado.)

Por defecto, la aeronave volará un circuito de espera estándar, es decir, giros a la derecha, tramos de 1 minuto y
usando la marcación recíproca al fijo como radial de salida. Puedes cambiarlo indicando cualquiera de estos
elementos: el sentido de la espera (izquierda/derecha), la longitud del tramo (en minutos o en millas náuticas)
y/o el rumbo del radial de alejamiento.

_Parámetros -_
Indica el fijo sobre el que esperar simplemente con `[fixname]`.  
Opcionalmente, también puedes indicar:

- el sentido de los giros durante la espera con `left`, `l`, `right` o `r`
- la longitud del tramo, como `[time]min` o `[distance]nm`, donde el número indicado es un entero de `1` a `49` o un número con un decimal de `0.1` a `49.9`
- el radial (un rumbo de 3 dígitos, p. ej. `001` a `360`) que define el tramo de alejamiento

Se acepta cualquier combinación de estos argumentos en cualquier orden, siempre que el comando `hold` vaya primero.

Para sacar a la aeronave de la espera puedes usar el comando `exithold` que aparece más abajo, autorizarla
directo a un fijo o asignarle un nuevo rumbo.

Las aeronaves en emergencia (squawk 7700) se niegan a esperar: ver [emergencias](emergencias.md).

_Sintaxis -_ `AAL123 hold [fixname] [left|l|right|r] [leg_time]min|[leg_dist]nm [radial]` ~~o `AAL123 hold`~~

### Salir de la espera

_Alias -_ `cancelhold` `continue` `exithold` `nohold` `xh`

_Información -_ Este comando ordena a la aeronave abandonar un circuito de espera y reanudar su plan de vuelo.

_Parámetros -_ Opcionalmente, puedes indicar el fijo en el que cancelar la espera, poniéndolo al final del
comando: `AAL123 cancelhold [fixname]`. Esto puede ser útil si existen varias esperas.

Si no se indica fijo y la aeronave está ahora mismo en un circuito de espera, saldrá de la espera actual. En caso
contrario, se cancelará la siguiente espera que la aeronave vaya a encontrar en su plan de vuelo actual.

_Sintaxis -_ `AAL123 continue` o `AAL123 xh BOTON`

### Proceder directo

_Alias -_ `direct`, `pd`, `dct`

_Información -_ Este comando ordena a la aeronave ir directa a un fijo de navegación, tomando un atajo. Por ejemplo,
si una aeronave vuela hacia los fijos [A, B, C, D, E, F], el comando «pd D» hará que vaya a D y después a E. Tras
sobrevolar el último fijo, la aeronave pasará a modo rumbo y volará su rumbo actual.

_Sintaxis -_ `AAL123 pd [fixname]`

### Ruta

_Alias -_ `route`

_Información -_ Este comando ordena a las aeronaves seguir una «ruta» proporcionada por el usuario, normalmente
una que discurre por una aerovía, aproximación, SID, STAR, otro procedimiento publicado o una serie de fijos. Es
similar al comando `reroute`/`rr`, pero este comando permite «insertar» una ruta que conecta con la ruta que la
aeronave está volando. Ten en cuenta que la ruta usa el formato de puntos:

>Nota: los datos de entrada deben darse con puntos simples que unan todos los puntos enlazados por procedimiento
(p. ej. KSFO.OFFSH9.SXC o SGD.V87.MOVER), y todos los demás puntos que simplemente van de un fijo directo a otro
deben conectarse con doble punto (p. ej. HLI..SQS..BERRA..JAN..KJAN).

Un ejemplo sería que una aeronave hubiera presentado una aerovía concreta y necesitaras que tomara otra. Además, si
la ruta actual *y* la ruta proporcionada por el usuario comparten un punto común, se considera que las rutas tienen
«continuidad» y el FMS eliminará los fijos intermedios. Se muestra a continuación:
Ruta actual: `BAM..CUTVA..LLC..FMG..BINNZ..HETUX..CHOIR..NEWPI..LKV.HAWKZ4.KSEA`
Comando ejecutado: `AAL123 route FESKO..RUFUS..CHOIR`
Ruta resultante: `FESKO..RUFUS..CHOIR..NEWPI..LKV.HAWKZ4.KSEA`

Así, como las rutas tienen continuidad en CHOIR, podemos dar atajos y/o ampliaciones de ruta sin necesidad de
repetir toda la ruta, como ocurre con el comando `rr`. En el ejemplo anterior, la aeronave giraría de inmediato
directa a `FESKO`, se uniría a la ruta indicada hasta `CHOIR` y continuaría por la última ruta autorizada.

Ejemplo de ruta parcial: `WHITE.J209.ORF` o `FESKO..RUFUS..CHOIR` o `KSEA.MTN7.ELN..HAMUR.J12.DNJ`

_Sintaxis -_ `AAL123 route [route]`

### Reruta

_Alias -_ `reroute`, `rr`

_Información -_ Este comando permite borrar la ruta actual de la aeronave y asignar una nueva ruta de tu elección.
Es similar al comando `route`, pero este permite *cambiar la ruta completa*, mientras que el otro sirve para indicar
una ruta que seguir para unirse a un punto posterior del plan de vuelo de la aeronave. Ten en cuenta que la ruta usa
el formato de puntos:

>Nota: los datos de entrada deben darse con puntos simples que unan todos los puntos enlazados por procedimiento
(p. ej. KSFO.OFFSH9.SXC o SGD.V87.MOVER), y todos los demás puntos que simplemente van de un fijo directo a otro
deben conectarse con doble punto (p. ej. HLI..SQS..BERRA..JAN..KJAN).

Ejemplo de ruta completa: `KSEA.HAROB5.ERAVE.Q1.ETCHY..MLBEC.BDEGA2.KSFO`

_Sintaxis -_ `AAL123 rr [route]`

### SID

_Alias -_ `sid`

_Información -_ Este comando indica a la aeronave una ruta de salida instrumental estándar (SID) que debe seguir.
Cada SID es una lista de fijos que se vuelan en secuencia. Tener una ruta estandarizada suele ayudar a organizar el
tráfico de salida y a mantener la separación con las aeronaves de llegada.

_Sintaxis -_ `AAL123 sid [SID name]`

### STAR

_Alias -_ `star`

_Información -_ Este comando indica a la aeronave que añada o cambie su ruta de llegada normalizada (STAR)
presentada para que coincida con la ruta que indiques. Debe introducirse en formato de puntos e incluir el punto
donde se une la STAR, así como el aeropuerto de destino, por ejemplo: `MLP.GLASR9.KSEA`. Consulta la sección sobre
reruta para más detalle.

_Sintaxis -_ `AAL123 star [transition].[STAR name].[airport]`

## Comandos de instrucción básica de control

Estos comandos controlan las tres formas más básicas de controlar aeronaves, que en conjunto se denominan
«instrucciones básicas de control» del control de tránsito aéreo.

### Altitud

_Alias -_ `climb`, `c`, `descend`, `d`, `altitude`, `a`

_Teclas rápidas -_ `up arrow`, `down arrow` (si el ajuste «Control Method» = «Arrow Keys»)

_Información -_ Este comando indica a la aeronave la altitud, en cientos de pies (niveles de vuelo), a la que debe
dirigirse. Esto significa que al escribir altitudes se omiten los dos últimos ceros. Por ejemplo, 3000 ft = «30»,
8300 ft = «83», 10 000 ft = «100» y FL180 (18 000 ft) = «180». Las aeronaves no descenderán por debajo de 1000 pies
ni de la altitud mínima de seguridad (salvo que estén enganchadas al ILS).

La altitud también acepta un argumento `expedite` o `ex`, que puede usarse como último elemento del comando.

_Sintaxis -_ `AAL123 c [alt]` o `AAL123 c [alt] ex`

### Volar rumbo actual

_Alias -_ `fph`

_Información -_ Este comando hace que la aeronave vuele en línea recta, con independencia de la ruta asignada.

Para las salidas antes del despegue, este comando se interpreta como «vuele rumbo de pista». La aeronave ignorará
cualquier ruta asignada y mantendrá el rumbo de pista tras el despegue, hasta nueva instrucción.

El comando no es válido para aeronaves que están en la puerta o todavía rodando.

_Sintaxis -_ `AAL123 fph`

### Rumbo

_Alias -_ `heading`, `h`, `turn`, `t`, `fh`

_Teclas rápidas -_ `left arrow`, `right arrow` (si el ajuste «Control Method» = «Arrow Keys»)

_Información -_ Este comando indica a la aeronave el rumbo objetivo hacia el que volar: arriba (norte) es 360,
derecha (este) es 090, abajo (sur) es 180 e izquierda (oeste) es 270. Por supuesto, puedes usar cualquier ángulo
intermedio. Si el rumbo se fija antes del despegue, la aeronave girará a ese rumbo tras despegar.

El rumbo objetivo se indica con un rumbo de tres dígitos. Puedes obligar a la aeronave a alcanzar el rumbo girando a
la izquierda o a la derecha insertando `left`, `l`, `right` o `r` antes del nuevo rumbo, como se muestra a
continuación.

Alternativamente, puedes ordenar a una aeronave que gire desde su rumbo actual un ángulo dado indicando el sentido
del giro junto con el cambio de rumbo como un número de uno o dos dígitos de grados.

_Sintaxis -_ `AAL123 fh [hdg]` o `AAL123 (rightarrow) [hdg]` o `AAL123 t r 270` (rumbo objetivo) o `AAL123 t r 45` (cambio de rumbo)

### Velocidad

_Alias -_ `speed`, `slow`, `sp`, `+`, `-`

_Teclas rápidas -_ `numpad +`, `numpad -`

_Información -_ Este comando fija la velocidad objetivo; las aeronaves se mantendrán dentro de sus velocidades
seguras si les dices que vuelen más rápido o más despacio de lo que pueden. Aumentar y reducir la velocidad lleva
tiempo. Recuerda que las asignaciones de velocidad se dan en velocidad indicada, mientras que nuestro radar solo
puede mostrar velocidad sobre el suelo.

_Sintaxis -_ `AAL123 - [spd]` o `AAL123 + [spd]`

## Comandos condicionales o a discreción del piloto

Estos comandos sirven para dar instrucciones en las que los pilotos son libres de decidir cómo manejar la aeronave,
siempre que cumplan las restricciones indicadas.

## Cruzar

_Alias -_ `cross`, `cr`, `x`

_Información -_ Este comando hace que la aeronave cruce un punto concreto de su ruta a una altitud y/o velocidad
determinadas. La altitud debe introducirse en cientos de pies (p. ej. `130` para 13 000 pies). La velocidad debe
introducirse en nudos (p. ej. `210` para 210 nudos).

_Sintaxis -_ `AAL123 x aubrn a[alt] s[spd]`

## Comandos de consulta a la aeronave

Estos comandos sirven para hacer a la aeronave algunas preguntas básicas.

### Decir altitud

_Alias -_ `sa`

_Información -_ Este comando hace que la aeronave comunique su altitud actual.

_Sintaxis -_ `AAL123 sa`

### Decir altitud asignada

_Alias -_ `saa`

_Información -_ Este comando hace que la aeronave comunique su altitud asignada.

_Sintaxis -_ `AAL123 saa`

### Decir rumbo

_Alias -_ `sh`

_Información -_ Este comando hace que la aeronave comunique su rumbo actual, en grados.

_Sintaxis -_ `AAL123 sh`

### Decir rumbo asignado

_Alias -_ `sah`

_Información -_ Este comando hace que la aeronave comunique su rumbo asignado, en grados.

_Sintaxis -_ `AAL123 sah`

### Decir velocidad indicada

_Alias -_ `si`

_Información -_ Este comando hace que la aeronave comunique su velocidad indicada (IAS), en nudos.

_Sintaxis -_ `AAL123 si`

### Decir velocidad asignada

_Alias -_ `sas`

_Información -_ Este comando hace que la aeronave comunique su velocidad asignada, en nudos (IAS).

_Sintaxis -_ `AAL123 sas`

## Comandos varios

Todos los demás comandos se enumeran a continuación.

### Abortar

_Alias -_ `abort`

_Información -_ Cancela un despegue. En el punto de espera, la aeronave pasa al final de la cola y vuelve a estar
lista a los 60 segundos, sin usar la pista. Si está alineada, desaloja la pista. En la carrera de despegue, rechaza
el despegue mientras está por debajo de V1 (90 % de su velocidad de rotación), frena en la pista y la desaloja
(más tiempo por encima de 80 nudos); pasada V1, responde que no puede parar. Desde la pista, rueda de vuelta al final
de la cola. Una cancelación injustificada cuesta puntos, ver [puntuación](puntuacion.md#despegues-cancelados).

_Sintaxis -_ `AAL123 abort`

### Alinear

_Alias -_ `lineup`, `lu`

_Información -_ La siguiente aeronave de la cola entra en la pista y espera allí a `cto`. La pista queda ocupada
desde ese momento. `cto` desde el punto de espera sigue funcionando.

_Sintaxis -_ `AAL123 lineup`

### Transpondedor

_Alias -_ `sq`

_Información -_ Este comando indica a una aeronave que fije el código de su transpondedor, o «squawk», un número de
cuatro dígitos de `0000` a `7777`. Estos códigos identifican de forma única a cada aeronave ante el controlador de
tránsito aéreo. Ciertos códigos tienen un significado especial, como `0033: lanzamiento de paracaidistas en curso` o
`1200: VFR`.

Los códigos de emergencia `7500` (interferencia ilícita), `7600` (fallo de radio) y `7700` (emergencia) no se pueden
asignar. Una aeronave que declara una emergencia pone ella misma `7700` y lo mantiene; ver
[emergencias](emergencias.md).

_Parámetros -_ Un número de cuatro dígitos. Cada dígito debe estar entre `0` y `7`, ambos incluidos. Por ejemplo,
`0736` es un squawk válido y `9416` no.

_Sintaxis -_ `AAL123 squawk ###`

## Comandos del sistema

openScope tiene varios comandos que no cambian la mecánica de la simulación, conocidos como _comandos del sistema_.
Aunque la mayoría pueden ejecutarse desde diversos menús, también pueden introducirse en la barra de comandos si se
desea.

### Aeropuerto

_Información -_ Cambia el aeropuerto actual por el indicado.

_Parámetros -_ El código ICAO (de cuatro letras) del aeropuerto deseado.

_Sintaxis -_ `airport [ICAO]`

### Emergencia

_Alias -_ `emergency`, `mayday`

_Información -_ Hace que una aeronave declare una emergencia ahora, para practicar su gestión. Sin indicativo, se
elige una aeronave en el aire al azar bajo tu control. Las emergencias también ocurren por sí solas, ver el ajuste
«Emergencies (squawk 7700)» y [emergencias](emergencias.md).

_Parámetros -_ Opcionalmente, el indicativo de la aeronave.

_Sintaxis -_ `emergency` o `emergency [callsign]`

### Pausa

_Información -_ Pone la simulación en pausa. Haz clic en cualquier sitio para reanudarla.

_Sintaxis -_ `pause`

### Aceleración de tiempo

_Alias -_ `tw`

_Información -_ Fija la velocidad a la que transcurre el tiempo; la normal es `1`. Aunque el botón de aceleración de
tiempo solo puede fijar la velocidad en `1`, `2` o `5`, el comando timewarp acepta cualquier valor mayor o igual
que 1.

_Parámetros -_ Un número por el que multiplicar la velocidad a la que pasa el tiempo. Omitir el parámetro o ponerlo
a `1` restablece el tiempo normal.

_Sintaxis -_ `timewarp [rate]`

### Tutorial

_Información -_ Abre el tutorial.

_Sintaxis -_ `tutorial`
