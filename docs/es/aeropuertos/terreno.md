# Índice

- [Índice](#índice)
- [Generación del terreno](#generación-del-terreno)
  * [Introducción](#introducción)
  * [Configuración inicial (QGIS 2.18)](#configuración-inicial-qgis-218)
    + [Instalar QGIS versión 2.18](#instalar-qgis-versión-218)
    + [Instalar el complemento Zonal Statistics](#instalar-el-complemento-zonal-statistics)
    + [Crear una carpeta donde volcar todos los archivos](#crear-una-carpeta-donde-volcar-todos-los-archivos)
    + [Obtener los datos de elevación](#obtener-los-datos-de-elevación)
    + [Obtener las coordenadas del espacio aéreo](#obtener-las-coordenadas-del-espacio-aéreo)
  * [QGIS](#qgis)
    + [Construir el ráster](#construir-el-ráster)
    + [Importar el espacio aéreo](#importar-el-espacio-aéreo)
    + [Recortar el ráster](#recortar-el-ráster)
    + [Construir las curvas de nivel](#construir-las-curvas-de-nivel)
    + [Procesar las curvas de nivel](#procesar-las-curvas-de-nivel)
    + [Preparar la exportación](#preparar-la-exportación)
    + [Exportar el terreno](#exportar-el-terreno)
  * [Últimos pasos](#últimos-pasos)
  * [Enhorabuena](#enhorabuena)
- [Generación del terreno (QGIS 3.4+)](#generación-del-terreno-qgis-34)
  * [Configuración inicial (QGIS 3.4+)](#configuración-inicial-qgis-34)
- [Generación manual de polígonos de agua para ríos](#generación-manual-de-polígonos-de-agua-para-ríos)
  * [Preámbulo](#preámbulo)
  * [Cargar el terreno existente del aeropuerto](#cargar-el-terreno-existente-del-aeropuerto)
  * [Cargar los ríos de WDBII](#cargar-los-ríos-de-wdbii)
  * [Convertir los ríos en polígonos](#convertir-los-ríos-en-polígonos)
  * [Fusionar todos los ríos en la capa de agua](#fusionar-todos-los-ríos-en-la-capa-de-agua)
  * [Limpiar los polígonos generados](#limpiar-los-polígonos-generados)

<small><i><a href='http://ecotrust-canada.github.io/markdown-toc/'>Índice generado con markdown-toc</a></i></small>

# Generación del terreno

## Introducción

Esta guía explica cómo generar un archivo de terreno para cualquier aeropuerto de openScope. Se hace principalmente con QGIS, un sistema de información geográfica libre y de código abierto. El proceso puede ser bastante tedioso y a menudo frustrante, así que, si te atascas en algún punto, puedes [abrir una issue](https://github.com/jossseluuu/openScope/issues/new/choose) en este repositorio.

## Configuración inicial (QGIS 2.18)

### Instalar QGIS versión 2.18

Descarga e instala QGIS desde la [web de QGIS](http://www.qgis.org/en/site/forusers/download.html)

*Nota: QGIS versión 3 no es compatible con el complemento Zonal Statistics.*

### Instalar el complemento Zonal Statistics

* Abre QGIS y ve a `Plugins->Manage and install plugins...`
* Busca `Zonal statistics plugin` y activa el complemento

### Crear una carpeta donde volcar todos los archivos

* La carpeta debe llamarse como el código ICAO del aeropuerto, por ejemplo `~/KSEA/`
*Nota: a lo largo de esta guía se la denomina `~/terrain/`*

### Obtener los datos de elevación

* Ve a [este sitio](http://viewfinderpanoramas.org/Coverage%20map%20viewfinderpanoramas_org3.htm) y descarga todas las teselas que cubran tu aeropuerto y sus alrededores
* Extrae los archivos zip en una carpeta nueva `~/terrain/DEM/`

### Obtener las coordenadas del espacio aéreo

* Copia todas las coordenadas de la clave airspace del archivo de tu aeropuerto
* Convierte las coordenadas al formato correcto con [esta aplicación web](https://jakcharvat.github.io/polygonConverter/) *(¡gracias a @jakcharvat por esta estupenda herramienta!)*
* Copia el resultado y pégalo en un archivo nuevo.
* Guarda el archivo como `~/terrain/airspace.csv/`

## QGIS

### Construir el ráster

* Ve a `Raster->Miscellaneous->Build Virtual Raster(Catalog)...`
* Marca `Choose input directory instead of files`
* En el directorio de entrada selecciona `~/terrain/DEM/`
* Marca `Recurse subdirectories`
* En el archivo de salida selecciona `~/terrain/dem.vrt`
* Marca `Load into canvas when finished`
* Haz clic en `OK`

*Nota: cuando termine, haz clic en `OK` en las ventanas emergentes y en `Close` en la ventana Build Virtual Raster*.

### Importar el espacio aéreo

* En QGIS, ve a `Layer->Add Layer->Add Delimited Text Layer...`
* En `File Name` busca `~/terrain/airspace.csv/`
* En `File Format` marca `Custom Delimiters`
* En `Geometry Definition` marca `Well Known Text (WKT)`
* Haz clic en `OK`

* Ve a `Vector->Geometry Tools->Polygons to Lines...`
* Capa de entrada: `airspace`
* Haz clic en `Run`
* En el panel de capas, renombra `Lines from polygons` a `perimeter`

### Recortar el ráster

* Ve a `Vector->Geoprocessing Tools->Fixed distance buffer`
* Capa de entrada: `airspace`
* Distancia: `0.005`
* Haz clic en `Run`

* Ve a `Processing->Toolbox`
* Busca `Clip raster by mask layer`
* Capa de entrada: `dem`
* Capa de máscara: `Buffer`
* Haz clic en `Run`

*Nota: QGIS puede parecer bloqueado mientras se ejecuta el algoritmo, pero sigue trabajando. Intenta no hacer clic en ningún sitio del programa para que no se cierre.*

* Ve a `Vector->Geometry Tools->Polygons to Lines`
* Capa de entrada: `Buffer`
* Haz clic en `Run`

* En el panel de capas, renombra la capa `Lines from Polygons` a `clipping`
* Elimina la capa `Buffer`

### Construir las curvas de nivel

* Ve a `Raster->Extraction->Contour...`
* Entrada: `Clipped (mask)`
* Salida: `~/terrain/contours.shp/`
* Intervalo entre curvas de nivel: `304.8` *(1000 ft en metros)*
* Haz clic en `OK`

*Nota: cuando termine, haz clic en `OK` en las ventanas emergentes y en `Close` en la ventana Contour*.

* Ve a `Vector->Geometry Tools->Simplify geometries`
* Capa de entrada: `contours`
* Tolerancia: `0.002`
* Haz clic en `Run`

* En el panel de capas, elimina la capa `contours`
* Renombra la capa `Simplified` a `contours`

### Procesar las curvas de nivel

* Ve a `Vector->Data Management Tools->Merge Vector Layers`
* Capas a fusionar: `perimeter` y `contours`
* Haz clic en `Run`

* En la caja de herramientas de Processing, busca la herramienta `Polygonize`
* Entrada: `Merged`
* Haz clic en `Run`

* Ve a `Vector->Geoprocessing Tools->Clip`
* Entrada: `Polygons from Lines`
* Recorte: `airspace`
* Haz clic en `Run`

* En el panel de capas, elimina la capa `Polygons from Lines`
* Ve a `Vector->Geoprocessing tools->Eliminate Sliver Polygons`
* Capa de entrada: `Clipped`
* Atributo de selección: `area`  *(Nota: puede hacer falta cambiar la capa de entrada a `airspace` y volver a `Clipped`)*
* Comparación: `<=`
* Valor: `0.00005`
* Fusionar la selección: `Largest common boundary`
* Haz clic en `Run`

*Nota: este paso a veces tarda en completarse.*

### Preparar la exportación

* Ve a `Raster->Zonal statistics->Zonal statistics`
* Capa ráster: `Clipped (mask)`
* Capa de polígonos: `Cleaned`
* Estadísticas a calcular: `mean`
* Haz clic en `OK`

* En el panel de capas, selecciona la capa `Cleaned`
* Ve a `Layer->Toggle Editing`
* Ve a `View->Select->Select by Expression...`
* Expresión: `"mean" < 304.8`
* Haz clic en `Select`
* Haz clic en `Close`
* Ve a `Edit->Delete selected`

* Abre `Field Calculator` *(el botón con un ábaco en la parte superior de la pantalla)*
* Marca `Create virtual field`
* Nombre del campo de salida: `elevation`
* Tipo del campo de salida: `Decimal number (real)`
* Expresión: `floor("mean" / 304.8) * 304.8`
* Haz clic en `OK`

* Ve a `Layer->Save Layer Edits`
* Ve a `Layer->Toggle Editing`

### Exportar el terreno

* Ve a `Layer->Save As...`
* Formato: `GeoJSON`
* Nombre de archivo: `~/terrain/icao.geojson/`, donde `icao` es el código ICAO de tu aeropuerto, por ejemplo `KSEA.geojson`
* CRS: `EPSG:4326, WGS 84`
* Campos a exportar: `elevation`
* Precisión de las coordenadas: `10`
* Haz clic en `OK`

* Ve a `Project->Save As...`
* Guárdalo como `~/terrain/icao.qgs/`, donde `icao` es el código ICAO de tu aeropuerto, por ejemplo `KSEA.qgs`
* Cierra QGIS
* Elimina la carpeta `DEM` de `~/terrain/`

## Últimos pasos

* Ve al [repositorio Airport Modelling](https://github.com/openscope/airport-modeling/tree/master/airports)
* Haz clic en `Upload Files`
* Arrastra la carpeta `~/terrain/` a la página.
* Escribe un título de commit sencillo
* Marca `Commit directly to the master branch`
* Haz clic en `Commit changes`

* Copia el archivo `~/terrain/icao.geojson` en `~/openscope/assets/airports/terrain/`
* En el archivo del aeropuerto, asegúrate de que `has_terrain` es `true`

## Enhorabuena

Si has llegado hasta aquí, has generado con éxito un archivo de terreno para openScope. Ahora tómate un descanso, te lo has ganado.

Si tienes algún problema al seguir esta guía, puedes [abrir una issue](https://github.com/jossseluuu/openScope/issues/new/choose) en este repositorio.

# Generación del terreno (QGIS 3.4+)

## Configuración inicial (QGIS 3.4+)

Con QGIS 3.4 y posteriores hay un complemento, [qgsopenscope](https://github.com/openscope/qgsopenscope), que:

* Carga los archivos airport.json
* Automatiza el proceso de generación de terreno descrito arriba
* Genera polígonos de agua a partir de la base de datos [Global Self-consistent, Hierarchical, High-resolution Geography Database (GSHHG)](https://www.ngdc.noaa.gov/mgg/shorelines/) de la NOAA.

Las instrucciones para instalar y usar el complemento están en el repositorio, así como algunos vídeos en YouTube (sin audio, pero subtitulados) que muestran su uso:

* [El repositorio qgsopenscope](https://github.com/openscope/qgsopenscope)
* Vídeo - [Instalar y usar el complemento QgsOpenScope para QGIS](https://youtu.be/V0A83VNzLCU)
* Vídeo - [Remodelar los polígonos de agua para que coincidan con el mapa de vídeo](https://youtu.be/5-rSBTLS3kA)
* Vídeo - [Añadir polígonos de ríos al terreno de openScope](https://youtu.be/WHJtp36RYck)

# Generación manual de polígonos de agua para ríos

## Preámbulo

La base de datos GSHHG solo contiene costas y lagos. Para generar polígonos de ríos, se pueden importar las líneas de la [CIA World DataBank II (Rivers and Political Boundaries)](https://www.evl.uic.edu/pape/data/WDB/). Si ya has descargado los shapefiles que necesita el complemento qgsopenscope, ya tienes estos archivos. Si no, [descarga el archivo comprimido de shapefiles](https://www.ngdc.noaa.gov/mgg/shorelines/data/gshhg/latest/) y descomprímelo.

## Cargar el terreno existente del aeropuerto

Hay varias formas de cargar el terreno existente:

1. Genera el terreno con el complemento qgsopenscope
Esto generará el espacio aéreo y el terreno a partir de los datos actuales del aeropuerto.
2. Abre el archivo de proyecto de QGIS del repositorio [airport-modeling](https://github.com/openscope/airport-modeling)
Si lo haces, asegúrate de que el espacio aéreo del proyecto coincide con los datos actuales del aeropuerto.
3. Añade el archivo geojson del aeropuerto existente a un proyecto nuevo de QGIS. También tendrás que cargar el espacio aéreo para determinar los límites.

**Nota**: asegúrate de que el CRS del proyecto es `WGS84` (`EPSG: 4326`)

## Cargar los ríos de WDBII

Este es un proceso relativamente arbitrario y tendrás que decidir qué ríos incluir. Las bases de datos de la CIA World DataBank II (WDBII) contienen 11 niveles de cursos de agua. Los niveles 1, 2 y 3 deberían bastar. Los niveles que nos interesan principalmente son:

Los datos _«fine»_ deberían tener calidad suficiente, así que añade a QGIS las capas siguientes:

* WDBII_shp/f/WDBII_river_f_L01.shp - Ríos de doble línea (ríos-lago)
* WDBII_shp/f/WDBII_river_f_L02.shp - Ríos principales permanentes
* WDBII_shp/f/WDBII_river_f_L03.shp - Ríos principales adicionales

1. Añade también la capa de OpenStreetMap al proyecto y úsala para decidir qué ríos usar. Como regla aproximada, incluye los ríos de al menos 200 m de ancho.
2. Selecciona los elementos que quieras usar
3. Pega los elementos como una nueva capa temporal (Temporary Scratch Layer) (`Ctrl+Alt+V`) y llámala «Rivers»
4. Oculta todas las capas «WDBII*» (no queremos modificarlas por accidente)
5. Activa la edición en la capa «Rivers» y selecciona todos los elementos.
6. Selecciona todos los segmentos de cada río y usa la herramienta `Merge Selected Features`.
6. Usa la herramienta `Simplify Features`, pon la tolerancia en `0.0005` y selecciona `Map Units`.
7. Desactiva la edición y guarda los cambios.

## Convertir los ríos en polígonos

Abre la `Processing Toolbox` (`Ctrl+Alt+T`) y, para cada río:

1. Selecciona los elementos
2. Abre la herramienta `Measure Line` (`Ctrl+Shift+M`) para medir la anchura sobre la capa de OpenStreetMap, usando _grados como unidades_.
3. Abre la herramienta `Vector Geometry -> Multi-ring Buffer`
4. Usa «Rivers» como `Input Layer`
5. Marca la casilla `Selected Features Only`
6. `Number of Rings` debe ser 1.
7. Introduce la medida del paso 2 en la casilla `Distance between Rings`.
8. Y ejecuta.

## Fusionar todos los ríos en la capa de agua

1. Copia todos los polígonos de río nuevos en la capa de terreno o de agua.
2. Activa la edición en la capa «Water»
3. Selecciona todos los ríos y usa la herramienta `Modify Attributes` para asegurar que el atributo `elevation` de cada polígono es `0`
4. Guarda los cambios de la capa

## Limpiar los polígonos generados

* Usa la herramienta `Merge Selected Features` para fusionar los polígonos de agua que se intersecten.
* Elimina los nodos sobrantes.
* Usa la herramienta `Reshape Features` para eliminar los segmentos que queden fuera del espacio aéreo.
