# Privacidad y cookies

Esta página explica qué guarda el simulador en tu dispositivo y qué se envía a terceros, si es que se envía algo.
Se aplica a la versión pública en <https://jossseluuu.github.io/openScope/> y a cualquier copia construida desde
este repositorio.

## Qué guarda el juego en tu dispositivo

El juego guarda tus ajustes (opciones, último aeropuerto, estado del tutorial y similares) en el
**almacenamiento local** del navegador. Esos datos no salen de tu dispositivo y no son una cookie. Puedes
borrarlos cuando quieras eliminando los datos del sitio en tu navegador.

## Analítica (opcional, solo con tu consentimiento)

El juego puede usar **Google Analytics 4** para saber qué aeropuertos y funciones se usan, y dedicar el tiempo de
desarrollo a lo que importa. Está desactivada por defecto:

- Solo existe en una versión si quien la despliega configura un ID de medición GA4 (`GA_MEASUREMENT_ID`). Una
  versión sin él nunca carga ningún script de Google ni muestra el aviso de cookies.
- Cuando existe, el juego pregunta primero con un aviso. **No se carga nada hasta que pulsas «Accept»
  (Aceptar).** Si pulsas «Reject» (Rechazar), o cierras la página sin contestar, no se carga ningún script de
  Google ni se crea ninguna cookie de analítica.
- Tu elección se recuerda en el almacenamiento local (`openscope.cookieConsent`), así que el aviso no vuelve a
  preguntar.

Si aceptas, Google Analytics crea sus propias cookies (`_ga` y `_ga_<ID>`, que duran hasta 2 años) y recibe
eventos de uso como el aeropuerto cargado, las opciones cambiadas o los enlaces abiertos (la lista completa está
en [eventos de analítica](../desarrollo/eventos.md)). Google Analytics 4 no registra ni guarda direcciones IP. El
juego no envía tu nombre, tu correo ni ningún texto que escribas en la barra de comandos.

### Cambiar de opinión

Usa **Cookie settings** (ajustes de cookies) en la barra de menú del juego para volver a aceptar o rechazar
cuando quieras. Si retiras el consentimiento, el juego deja de cargar Google Analytics a partir de la siguiente
carga de la página; también puedes borrar las cookies `_ga` desde tu navegador.

## Alojamiento

La versión pública está alojada en GitHub Pages. GitHub puede guardar registros técnicos (como direcciones IP) de
las peticiones que sirve; ver la [declaración de privacidad de GitHub](https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement).

## Contacto

Para cualquier duda de privacidad, abre un aviso privado desde la página de
[avisos de seguridad](https://github.com/jossseluuu/openScope/security/advisories/new) del repositorio, o una
issue si la pregunta no es delicada.
