# TaskFlow · Pruebas automatizadas con Selenium

Pruebas automatizadas de extremo a extremo para **TaskFlow**, una aplicación web de tareas con inicio de sesión y CRUD completo. Las pruebas usan **Selenium WebDriver con JavaScript** (sin Selenium IDE), Mocha y Chai, y generan un reporte HTML con una captura de pantalla automática de cada escenario.

| Entregable | Enlace |
|---|---|
| Historias de usuario (Jira) | [Tablero KAN](https://arquableactor.atlassian.net/jira/software/projects/KAN/boards/1) |
| Video demostrativo | https://youtu.be/UE0xD-JVcXk |

## Qué se prueba

5 historias de usuario, 3 casos por historia: camino feliz, prueba negativa y prueba de límites.

| Historia | Camino feliz | Negativa | Límites |
|---|---|---|---|
| HU-01 Iniciar sesión | CP-01 Credenciales válidas, entra al tablero | CP-02 Contraseña incorrecta, muestra error | CP-03 Campos vacíos; 30/64 caracteres pasan, 31/65 se rechazan |
| HU-02 Crear tarea | CP-04 Tarea completa aparece en la lista | CP-05 Título vacío, no se crea | CP-06 Título de 100 se crea; 101 se corta en 100 |
| HU-03 Consultar y filtrar | CP-07 Búsqueda con coincidencias y lectura tras recargar | CP-08 Búsqueda sin resultados, estado vacío | CP-09 Búsqueda de un solo carácter |
| HU-04 Editar tarea | CP-10 Cambia título y prioridad | CP-11 Título vacío, no guarda | CP-12 Fecha 29/02/2028 (año bisiesto) |
| HU-05 Eliminar tarea | CP-13 Confirma y baja el contador | CP-14 Cancela, la tarea sigue | CP-15 Elimina la última, estado vacío |

El detalle de cada historia, con sus criterios de aceptación y de rechazo, está en Jira; [`docs/historias-de-usuario.md`](docs/historias-de-usuario.md) es el texto fuente.

## Requisitos

- Node.js 20.19 o superior
- Google Chrome (Selenium Manager descarga el ChromeDriver correspondiente la primera vez)

## Cómo ejecutar

```bash
npm install
npm run test:e2e          # 15 pruebas Selenium, con el navegador visible
HEADLESS=1 npm run test:e2e   # sin abrir ventanas
npm run test:demo         # modo demo: 0,7 s entre acciones y 2 s al final de cada prueba (para grabar)
npm test                  # 74 pruebas unitarias de la lógica (node:test)
npm run dev               # la app en http://localhost:3000
```

Las pruebas Selenium levantan la app solas en el puerto 3100 (`PUERTO_PRUEBAS` lo cambia). Cada prueba abre un Chrome con perfil nuevo, así que ninguna depende de los datos de otra.

Usuario de prueba: **admin** · contraseña: **TaskFlow2026**.

## Reporte

Al terminar, el reporte queda en [`reports/reporte-pruebas.html`](reports/reporte-pruebas.html): un solo archivo con el resultado de cada caso, su duración, el código de la prueba y la captura final incrustada. Para verlo, descarga el archivo y ábrelo en el navegador.

## Estructura

```
app/                    TaskFlow: login.html, index.html, css/, js/, server.js
tests/
  specs/                un archivo por historia de usuario (hu01 … hu05)
  pages/                Page Objects: LoginPage y TareasPage
  support/              hooks de Mocha (servidor, navegador, capturas) y configuración
  unit/                 pruebas unitarias de la lógica de la app
reports/                reporte HTML generado por mochawesome
docs/                   texto fuente de las historias de usuario
.mocharc.json           configuración de Mocha y del reporte
```

Los specs no usan selectores directamente: hablan con los Page Objects (`iniciarSesion`, `crearTarea`, `eliminar`…), y los Page Objects son el único lugar que conoce el HTML.

## Notas

- El inicio de sesión es de demostración: valida en el navegador y guarda la sesión en `sessionStorage`. Una app real validaría las credenciales en un servidor.
- Las tareas se guardan en `localStorage` del navegador.
- `HU-04 CP-12` escribe la fecha como dd/mm/aaaa. Para que no dependa del idioma del sistema, los hooks abren ChromeDriver con `LANG=es_ES.UTF-8`.
