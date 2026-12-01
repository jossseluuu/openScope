# Seguimiento de eventos de Openscope

> **Configuración en este fork.** Los identificadores de Google Analytics de openScope se han quitado. La analítica es opcional: la plantilla `src/templates/layout.hbs` solo carga Google Analytics 4 si el build recibe la variable de entorno `GA_MEASUREMENT_ID` con un ID de medición GA4 (`G-XXXXXXXXXX`; `tools/tasks/buildMarkup.js` descarta cualquier otro valor). En GitHub Pages se toma de la variable del repositorio del mismo nombre (*Settings → Secrets and variables → Actions → Variables*), que lee `pages.yml`. La analítica también requiere el consentimiento del visitante mediante el banner de cookies; sin consentimiento no se carga ningún script de Google. Sin la variable no se carga ningún script de Google y `EventTracker` no hace nada. Los eventos de la lista de abajo siguen siendo los que se envían cuando está activa.

* Openscope usa [Google Analytics](https://analytics.google.com/analytics/web/) para la analítica básica del sitio
* Openscope registra el uso de la aplicación mediante eventos personalizados

Lo hacemos para entender mejor cómo se usa _realmente_ la aplicación. Somos un equipo de voluntarios y, por tanto, nuestro tiempo es limitado. Queremos asegurarnos de que trabajamos en cosas que usan nuestros usuarios.

## Eventos

_Como referencia, la clase `EventTracker` es la responsable de comunicarse con Google Analytics_

GA espera los eventos personalizados con el siguiente formato:

```text
Category: "Videos"
Action: "Play"
Label: "Baby's First Birthday"
Value: (optional)
```

_véase: [GA Events Developer Guide](https://developers.google.com/analytics/devguides/collection/analyticsjs/events)_

## Seguimiento de eventos

La siguiente es la lista de eventos que registramos, escrita en una notación abreviada de pseudocódigo que equivale a:

```text
category -> action -> label? -> value?
```

### Aeropuertos

Toda esta aplicación se construye sobre aeropuertos. Queremos saber cuáles son populares y cuáles no.

```text
airports -> initial-load
airports -> airport-switcher -> open
airports -> airport-switcher -> `${airport}`
airports -> airport-switcher -> close
```

### Opciones

Se corresponden con los interruptores de opciones al pie del radar. La `v` indica un valor booleano con el estado actual de la opción (activada/desactivada).

```text
options -> fix-runway-labels -> toggle -> v
options -> sids -> toggle -> v
options -> starts -> toggle -> v
options -> terrain -> toggle -> v
options -> restricted -> toggle -> v
options -> tutorial -> toggle -> v
options -> video-map -> toggle -> v
options -> timewarp -> v
options -> timewarp-manual-entry -> v
options -> pause -> v
options -> speech -> v
options -> traffic -> v
options -> tutorial -> v
```

### Tráfico

Permitimos cambiar la frecuencia de los spawn patterns por categoría (llegada, salida, sobrevuelo) o por patrón individual.

```text
change-spawn-pattern -> flight-category -> ${AIRPORT_ICAO}:{CATEGORY}:{NEXT_VALUE}
change-spawn-pattern -> spawn-pattern -> ${AIRPORT_ICAO}:{ROUTE_STRING}:{PREVIOUS_VALUE}:{NEXT_VALUE}
```

### Tutorial

Así empiezan los usuarios nuevos; queremos asegurarnos de que se usa y de que es útil. La `v` indica el paso (índice) del tutorial al que ha pasado el usuario, y cada acción del evento indica la dirección.

```text
tutorial -> next -> v
tutorial -> prev -> v
```

### Ajustes

Tenemos aquí algunas opciones de ajustes heredadas. ¿Se usa alguna alguna vez?

```text
settings -> toggle
settings -> `${option}` -> v
```

### Registro de la interfaz (Ui-Log)

A veces un usuario envía órdenes erróneas a las aeronaves. A veces muchos usuarios envían la misma orden errónea.

```text
ui-log -> error -> ${error}
```
