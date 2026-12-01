# Referencia de comandos de radar

A continuación se detallan todos los comandos de radar disponibles: qué hacen, cómo usarlos y cómo encajan en el flujo de trabajo de un controlador aéreo.

Salvo mover el bloque de datos o aceptar transferencias, la mayoría de los comandos exigen que el blanco de radar esté bajo el control de tu pantalla.

Ten en cuenta que las palabras entre corchetes (y los propios corchetes) de los ejemplos de sintaxis deben sustituirse por los datos que correspondan. En lugar de escribir a mano el `callsign` (indicativo) en la entrada de comandos, también puedes hacer clic en la aeronave en el radar: se añadirá su indicativo a la entrada y se ejecutará el comando completo.

Aunque en los ejemplos se usa `callsign` para referirse a cada aeronave, también puedes sustituirlo por su código de transpondedor. Se prevé que en el futuro también se pueda referenciar a las aeronaves por su CID.

## Índice

- [~~Aceptar transferencia~~](#aceptar-transferencia)
- [~~Modificar altitud~~](#modificar-altitud)
- [~~Iniciar transferencia~~](#iniciar-transferencia)
- [Mover bloque de datos](#mover-bloque-de-datos)
- [~~Propagar bloque de datos (y notificación de paso)~~](#propagar-bloque-de-datos-y-notificación-de-paso)
- [~~Ruta~~](#ruta)
- [Establecer bloc de notas](#establecer-bloc-de-notas)
- [Activar halo](#activar-halo)

---

### ~~Aceptar transferencia~~

~~_Sintaxis -_ `[callsign]`~~

~~_Descripción -_ Acepta una transferencia _pendiente y entrante_ de otro sector, con lo que el sector receptor asume el control del blanco.~~

**ESTE COMANDO AÚN NO ESTÁ DISPONIBLE**

### ~~Modificar altitud~~

~~_Sintaxis -_ `QZ [FL] [callsign]`~~

~~_Atajo -_ `[F8] [FL] [callsign]`~~

~~_Descripción -_ Acepta una transferencia _pendiente y entrante_ de otro sector, con lo que el sector receptor asume el control del blanco.~~

**ESTE COMANDO AÚN NO ESTÁ DISPONIBLE**

### ~~Iniciar transferencia~~

~~_Sintaxis -_ `[sector handoff code] [callsign]`~~

~~_Descripción -_ Inicia una transferencia a otro sector, que debe aceptarla para traspasar el control del blanco.~~

**ESTE COMANDO AÚN NO ESTÁ DISPONIBLE**

### Mover bloque de datos

_Sintaxis -_ `[direction] [callsign]` o `[direction]/[length] [callsign]` o `/[length] [callsign]`

_Descripción -_ Este comando mueve la línea guía y el bloque de datos del blanco de radar indicado a la dirección y/o longitud especificadas. Ten en cuenta que la dirección se basa en la disposición física de las teclas del teclado numérico de un ordenador estándar (se muestra abajo). Así, la posición `8` es directamente _arriba_, la `1` es abajo a la izquierda, etc. La posición `5` es otra forma de «acortar» el bloque de datos, de modo que quede centrado justo encima del blanco. La posición `0` no se usa. Solo se permiten longitudes de línea guía de 0 a 6.

```text
7 8 9
4 5 6
1 2 3
```

_Más información -_ En los sistemas ATC reales, los controladores a veces mueven el bloque de datos para indicar el estado de la aeronave, según se le haya dicho ya o no que haga algo (por ejemplo, aproximación podría mover hacia abajo todos los bloques de las aeronaves que han pasado a la frecuencia de torre).

### ~~Propagar bloque de datos (y notificación de paso)~~

~~_Sintaxis -_ `QP [callsign]` o `QP [sector handoff code] [callsign]`~~

~~_Atajo -_ `[F10] [callsign]` o `[F10] [sector handoff code] [callsign]`~~

~~_Descripción -_ Controla si el bloque de datos de un blanco se suprime en la pantalla indicada. Si no se especifica código de sector, alterna la supresión del bloque de datos en _tu_ pantalla. También puedes forzar que un bloque de datos aparezca (pero no que desaparezca) en la pantalla de otro controlador incluyendo el código de transferencia del sector. _Ten en cuenta que los blancos no pueden suprimirse en la pantalla que posee la traza._~~

**ESTE COMANDO AÚN NO ESTÁ DISPONIBLE**

### ~~Ruta~~

~~_Sintaxis -_ `QR [callsign]` o `QR [new partial/full route string] [callsign]`~~

~~_Atajo -_ `[F6] [callsign]` o `[F6] [new partial/full route string] [callsign]`~~

~~_Descripción -_ Este comando cumple dos funciones. Si solo se indica el indicativo, se activa o desactiva en pantalla la última ruta conocida del blanco. Y si se indica una cadena de ruta (con o sin continuidad con la ruta anterior), la ruta almacenada en la pantalla para ese vuelo se combina con la indicada o se sustituye por ella.~~

**ESTE COMANDO AÚN NO ESTÁ DISPONIBLE**

### Establecer bloc de notas

_Sintaxis -_ `[scratchpad text] [callsign]`

_Descripción -_ Modifica el valor almacenado en el bloc de notas del bloque de datos del blanco. Este valor puede tener dos o tres caracteres alfanuméricos.

_Más información_ - Para borrar el bloc de notas, ponlo a un punto `. [callsign]`

### Activar halo

_Sintaxis -_ `QP_J [callsign]` o `QP_J [radius] [callsign]`

_Atajo -_ `[F7] [callsign]` o `[F7] [radius] [callsign]`

_Descripción -_ Activa o desactiva un círculo alrededor del centro del blanco de radar, con un radio que puedes indicar en el comando. Si no se indica el radio, se usa el tamaño de halo por defecto (en general 3 NM en terminal y 5 NM en ruta).

_Más información -_ Ten en cuenta que, si existe un halo con otro tamaño, el sistema interpretará `[F7] [callsign]` como `[F7] 3 [callsign]`: el halo se redimensiona a 3 NM, no se elimina. Con el halo de nuevo en 3 NM, introducir `[F7] [callsign]` otra vez lo elimina. Si añades un halo de 10 NM con `[F7] 10 [callsign]`, puede eliminarse en lugar de redimensionarse indicando `[F7] 10 [callsign]`, o con el método anterior de introducir `[F7] [callsign]` dos veces.
