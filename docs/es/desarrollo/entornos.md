# Entornos

Usamos varios entornos alojados en Heroku.

## Producción

La aplicación [`production`](https://openscope-prod.herokuapp.com/) es lo que ves al visitar [www.openscope.io](http://www.openscope.io). Esta aplicación está sincronizada con nuestra rama `master` y debe considerarse código de _producción_. Queremos mantenerla lo más fiable e impecable posible. El código de esta rama se ha probado y verificado. Cualquier error que se descubra aquí se tratará durante un sprint y se fusionará de nuevo en esta rama siguiendo los procedimientos habituales.

## Preproducción (staging)

La aplicación [`staging`](https://staging.openscope.io/) se usa solo brevemente al final de cada sprint. Esta aplicación está sincronizada con la rama `release/#.#.#` en curso. Representa el código que _se va a_ fusionar en `master` y debe considerarse _listo para producción_. Es vital que probemos esta aplicación con diligencia antes de enviar cambios a `master`. Queremos evitar que nuestros usuarios se encuentren con errores o con código incompleto.

## Desarrollo (develop)

La aplicación [`develop`](https://dev.openscope.io) es donde se corrigen errores y se desarrollan funcionalidades durante la fase de desarrollo del sprint. De vez en cuando algo puede romperse aquí, pero se debe hacer todo lo posible para que no ocurra. Al final de un sprint revisamos y arreglamos todo lo que se haya podido romper durante el desarrollo.

## Aplicaciones de revisión (Review Apps)

Las [`Review Apps`](https://devcenter.heroku.com/articles/github-integration-review-apps) pueden crearlas (solo los administradores) con un clic para cualquier pull request abierta. Esto resulta muy útil cuando hay que compartir una rama concreta con el grupo de desarrollo en general para facilitar pruebas más exhaustivas, o cuando no puedes compilar y alojar la aplicación en local pero quieres seguir viendo el resultado de tus cambios.
