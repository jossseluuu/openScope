# Métodos de spawnPattern

Como mínimo, un flujo de llegadas DEBE tener definidos los parámetros
siguientes. Pueden hacer falta otros si el método de aparición
no es 'random'.

```text
            PARÁMETROS MÍNIMOS:
   PARÁMETRO   OBL      DESCRIPCIÓN DEL PARÁMETRO
+-------------+---+----------------------------------+
| 'airlines'  | * | array ponderado de aerolíneas    |
+-------------+---+----------------------------------+
| 'altitude'  | * | altitud a la que aparecen        |
+-------------+---+----------------------------------+
| 'frequency' | * | ritmo de aparición, aeronaves/h  |
+-------------+---+----------------------------------+
| 'heading'   | * | rumbo a volar al aparecer        |
|    (O)      |   |                                  |
|  'fixes'    | * | array de fijos a los que ir      |
|    (O)      |   |                                  |
|  'route'    | * | ruta con el formato correcto*    |
+-------------+---+----------------------------------+
| 'speed'     | * | velocidad al aparecer (nudos)    |
+-------------+---+----------------------------------+
  * *ver index.md para el formato de ruta (por ejemplo, 'BSR.BSR1.KSFO')*
```

## Random (por defecto)

Si se omite la clave 'type', se usa este método de aparición. Las
aeronaves aparecen a intervalos aleatorios cuya media da el ritmo de
aparición indicado. Así, puedes tener al azar algunas aeronaves seguidas
y algunos huecos enormes en el tráfico, que es lo más probable que ocurra
en la vida real.

```text
       PARÁMETROS ESPECÍFICOS DE 'RANDOM':
+-----------------------------------------------+
| solo hacen falta los «parámetros mínimos»     |
+-----------------------------------------------+
```

## Cyclic

El algoritmo cyclic crea un flujo de densidad variable. Es más
predecible que 'random' y se puede moldear a tu gusto. Básicamente,
defines la 'frequency', que es el ritmo medio de aparición, y un
parámetro adicional 'variation' que añade picos y valles al tráfico. A lo
largo del ciclo, el ritmo de aparición recorre de forma lineal el rango
frequency +/- variation. El ritmo empieza en 'frequency', aumenta
de forma constante hasta ('frequency' + 'variation') y luego disminuye
de forma constante hasta ('frequency' - 'variation').

```text
               PARÁMETROS ESPECÍFICOS DE 'CYCLIC':
   PARÁMETRO   OBL      DESCRIPCIÓN DEL PARÁMETRO         DEFECTO
+-------------+---+----------------------------------------+-------+
| 'offset'    |   | minuto del ciclo en que empezar        | 0     |
+-------------+---+----------------------------------------+-------+
| 'period'    |   | duración de cada ciclo, en minutos     | 30    |
+-------------+---+----------------------------------------+-------+
| 'variation' | * | cantidad a sumar/restar a 'frequency'  | 0     |
+-------------+---+----------------------------------------+-------+
|   (incluye también los «parámetros mínimos»: ver arriba)         |
+------------------------------------------------------------------+
```

## Wave

El algoritmo wave funciona exactamente igual que cyclic, pero, en
lugar de un cambio lineal entre ritmos de llegada, el ritmo de llegada
varía a lo largo de ('frequency' +/- 'variation') con un patrón sinusoidal.
Como resultado, se pasa menos tiempo justo en la media y el flujo
de tráfico tiene cambios en el ritmo de llegadas que llegan algo
antes. En conjunto, es muy parecido a cyclic.

```text
                PARÁMETROS ESPECÍFICOS DE 'WAVE':
   PARÁMETRO   OBL      DESCRIPCIÓN DEL PARÁMETRO         DEFECTO
+-------------+---+----------------------------------------+-------+
| 'offset'    |   | minuto del ciclo en que empezar        | 0     |
+-------------+---+----------------------------------------+-------+
| 'period'    |   | duración de cada ciclo, en minutos     | 30    |
+-------------+---+----------------------------------------+-------+
| 'variation' | * | cantidad a sumar/restar a 'frequency'  | 0     |
+-------------+---+----------------------------------------+-------+
|   (incluye también los «parámetros mínimos»: ver arriba)         |
+------------------------------------------------------------------+
```

## Surge

El algoritmo surge genera un grupo de aeronaves seguidas. En las salidas
la separación es de 10 segundos; en las llegadas, se puede especificar la
distancia entre aeronaves (entrail) dentro y fuera de la «oleada» (surge).
Así, una oleada puede ser suave o extrema, con cualquier ritmo de llegadas.

Ten en cuenta que, si pides algo imposible de cumplir, como...

- "frequency": 50, "entrail": [ 7, 15] <-- aunque todas estén a 7 MIT, son 35 acph
- "frequency": 7,  "entrail": [10, 25] <-- aunque todas estén a 25 MIT, son 10 acph
- Nota: lo anterior supone una velocidad de aparición de 250 kt, a modo de ejemplo

...el simulador lanzará un aviso en la consola indicando que ha
limitado el ritmo de llegadas para ajustarlo a los valores de entrail y
de velocidad, y te dice qué rango de frecuencias puede cumplir matemáticamente.

```text
              PARÁMETROS ESPECÍFICOS DE 'SURGE':
  PARÁMETRO  OBL        DESCRIPCIÓN DEL PARÁMETRO         DEFECTO
+-----------+---+---------------------------------------------+-------+
| 'offset'  |   | minuto del ciclo en que empezar             | 0     |
+-----------+---+---------------------------------------------+-------+
| 'period'  |   | duración de cada ciclo, en minutos          | 30    |
+-----------+---+---------------------------------------------+-------+
|           |   | array de:                                   |       |
| 'entrail' | * | [ millas entre llegadas durante la oleada,  | [5.5, | <-- solo para llegadas
|           |   |   millas entre llegadas durante el valle  ] |  10]  |
+-----------+---+---------------------------------------------+-------+
|      (incluye también los «parámetros mínimos»: ver arriba)         |
+---------------------------------------------------------------------+
```
