# RJAA - Aeropuerto Internacional de Narita, Tokio

## Sobre esta instalación

El Aeropuerto Internacional de Narita es un aeropuerto japonés situado en la ciudad de Narita, prefectura de Chiba. Se le suele llamar Aeropuerto Internacional de Tokio-Narita por su proximidad a Tokio, y se concibió para absorber el tráfico internacional, a diferencia del Aeropuerto Internacional de Tokio (Haneda), pensado inicialmente para vuelos nacionales.

Inaugurado en 1978, tras años de sangrienta resistencia local que retrasaron su apertura, es hoy el mayor centro de conexiones de Japón con destinos de todo el mundo. Aun así, el plan de construcción original del aeropuerto sigue sin completarse por la resistencia continuada de residentes locales que se niegan a ceder sus tierras.

## Posiciones

|Indicativo            | Frecuencia | Observaciones
|----------------------|:----------:|:----------------------------------------------:|
|"NARITA DELIVERY"     | 121.950MHz | Frecuencia primaria                            |
|                      | 121.650MHz |                                                |
|"NARITA RAMP CONTROL" | 121.600MHz | Carga, zona de mantenimiento, puestos 11-26, 201-232 |
|                      | 121.750MHz | Zonas de pasajeros 27-192, 401-426             |
|"NARITA GROUND"       | 121.950MHz | Frecuencia primaria                            |
|                      | 121.850MHz |                                                |
|"NARITA TOWER"        | 118.200MHz | Frecuencia primaria                            |
|                      | 118.350MHz |                                                |
|                      | 122.700MHz |                                                |
|                      | 126.200MHz |                                                |
|"TOKYO DEPARTURE"     | 126.000MHz | Primaria (lado sur)                            |
|                      | 120.800MHz | Lado norte                                     |
|                      | 127.600MHz |                                                |
|                      | 127.500MHz |                                                |
|                      | 124.200MHz |                                                |
|                      | 119.600MHz |                                                |
|                      | 120.600MHz |                                                |
|                      | 125.525MHz |                                                |  
|"TOKYO APPROACH"      | 119.100MHz | Primaria, lado sur (área de control positivo)  |
|                      | 119.400MHz | Lado norte                                     |
|                      | 119.650MHz | Lado sur                                       |
|                      | 119.700MHz | Área de control positivo                       |
|                      | 125.400MHz |                                                |
|                      | 121.275MHz |                                                |
|                      | 124.400MHz |                                                |
|                      | 125.200MHz |                                                |
|                      | 125.800MHz |                                                |
|                      | 127.700MHz |                                                |
|"TOKYO RADAR"         | 124.000MHz |                                                |
|                      | 126.500MHz |                                                |
|                      | 120.200MHz |                                                |
|                      | 119.025MHz |                                                |
|                      | 120.900MHz |                                                |
|                      | 123.600MHz |                                                |
|                      | 125.100MHz |                                                |
|"TOKYO TCA"           | 121.025MHz | Asesoramiento del área de control terminal (área de RJTT) |
|                      | 119.450MHz | Área de RJAA                                   |
|"NARITA ATIS"         | 128.250MHz |                                                |

## Espacio aéreo

Hay cuatro posiciones de radar en el Área de Control de Aproximación (ACA) de Tokio: Salidas, Aproximación, Radar y TCA, cada una dividida en sectores menores. El ACA de Tokio abarca tanto Tokio Int'l (RJTT) como Narita Int'l (RJAA); sin embargo, por la naturaleza de openScope, las aeronaves solo llegarán y saldrán de Narita Int'l.

Como indica su nombre, las posiciones de Salidas y Aproximación atienden a las aeronaves que salen y llegan en el ACA de Tokio.

La posición de Radar se usa como posición combinada de Salidas y Aproximación, y para asistir a ambas.

Por último, la posición TCA presta servicio de asesoramiento al tráfico VFR en el Área de Control Terminal de Tokio. 

## Procedimientos de instrumentos

###Salidas

Normalmente se asignará a las aeronaves de salida la pista 16R/34L por ser la más larga. Sin embargo, cuando también está en uso el procedimiento de salidas independientes paralelas simultáneas (SPID), ambas pistas pueden usarse a la vez para salidas. Para el SPID, las aeronaves de ambas pistas deben salir con las SID RNAV1, entre ellas BORLO2, GULBO2, OLVAN2, PEDLA1, PIGOK2, REDEK2 y TETRA8.

El escenario de openScope está configurado para operación con viento del sur, en la que se sale por 16L/R, pero en la mayoría de las SID que salen de 34L/R hay una restricción de altitud de 7000 ft. Su finalidad es evitar conflictos con las aeronaves que llegan a Tokio Int'l. En openScope no habrá ese tráfico, por lo que es seguro autorizar de inmediato el ascenso de las aeronaves.

###Llegadas

Tokyo Control asignará las STAR a las aeronaves y dará las instrucciones iniciales de descenso. Las aeronaves cruzarán los fijos de límite GURIP, LESPO y VAGLA a FL150, y MAMAS a FL240.

Tras recibir la transferencia de Tokyo Control, Tokyo Approach es responsable de: 
* emitir nuevas autorizaciones de descenso;
* vectorizar las aeronaves hacia el rumbo de aproximación final;
* emitir la autorización de aproximación;
* garantizar una separación suficiente entre aeronaves;

Todas las aeronaves que lleguen en openScope se dirigirán a NORMA (IAF del ILS Y/Z RWY 16L/R) siguiendo su STAR asignada. Es responsabilidad tuya vectorizar las aeronaves hacia el rumbo de aproximación final.

## Sectores disponibles en openScope
```
Tokyo Depature
Tokyo Approach
```

## Recursos adicionales
<a href="https://aisjapan.mlit.go.jp" target="_blank">Cartas proporcionadas por la Oficina de Aviación Civil de Japón (JCAB)</a> (requiere registro)
