# Historias de usuario — TaskFlow

Texto fuente de las 5 historias que se registran en Azure DevOps (tipo de elemento **User Story**). Cada historia tiene sus criterios de aceptación y de rechazo, y los casos de prueba automatizados que la cubren.

Usuario de prueba: `admin` · contraseña `TaskFlow2026`.

---

## HU-01 Iniciar sesión

**Descripción:** Como usuario de TaskFlow quiero iniciar sesión con mi usuario y contraseña para que solo yo pueda ver y administrar mis tareas.

**Criterios de aceptación**

1. Con usuario `admin` y contraseña `TaskFlow2026`, el sistema abre la sesión y muestra el tablero de tareas con el nombre del usuario.
2. El usuario acepta hasta 30 caracteres y la contraseña hasta 64.
3. Los espacios al inicio o al final del usuario se ignoran.
4. Si se abre el tablero sin sesión, el sistema redirige a la pantalla de inicio de sesión.

**Criterios de rechazo**

1. Si el usuario o la contraseña no coinciden, se muestra «Usuario o contraseña incorrectos.» y no se abre sesión.
2. Si el usuario está vacío, se muestra «El usuario es obligatorio.».
3. Si la contraseña está vacía, se muestra «La contraseña es obligatoria.».
4. Si el usuario pasa de 30 caracteres, se muestra «El usuario no puede tener más de 30 caracteres.».
5. Si la contraseña pasa de 64 caracteres, se muestra «La contraseña no puede tener más de 64 caracteres.».

**Casos de prueba**

| ID | Tipo | Escenario |
|---|---|---|
| CP-01 | Camino feliz | Credenciales válidas: entra al tablero |
| CP-02 | Negativa | Contraseña incorrecta: muestra el error y no abre sesión |
| CP-03 | Límites | Campos vacíos; 30/64 caracteres pasan la validación; 31/65 se rechazan |

---

## HU-02 Crear tarea

**Descripción:** Como usuario quiero crear tareas con título, descripción, fecha y prioridad para registrar lo que tengo pendiente.

**Criterios de aceptación**

1. Con un título válido, la tarea aparece en el listado como pendiente y el contador «Total» aumenta en 1.
2. La fecha se muestra en formato legible (por ejemplo, «15 dic 2026») y la prioridad como «Prioridad alta/media/baja».
3. El título acepta hasta 100 caracteres.
4. Tras guardar, el formulario queda vacío y con prioridad «Media».

**Criterios de rechazo**

1. Si el título está vacío o solo tiene espacios, se muestra «El título es obligatorio.» y no se crea la tarea.
2. Los campos título y descripción no permiten escribir más de 100 y 500 caracteres, respectivamente.

**Casos de prueba**

| ID | Tipo | Escenario |
|---|---|---|
| CP-04 | Camino feliz | Tarea con todos los campos: aparece con fecha, prioridad y contadores correctos |
| CP-05 | Negativa | Título solo con espacios: muestra el error y no se crea |
| CP-06 | Límites | Título de 100 caracteres se crea; uno de 101 queda cortado en 100 |

---

## HU-03 Consultar y filtrar tareas

**Descripción:** Como usuario quiero ver mis tareas y buscarlas por texto para encontrar rápido la que necesito.

**Criterios de aceptación**

1. El listado muestra todas las tareas guardadas, también después de recargar la página.
2. La búsqueda filtra por título o descripción mientras se escribe, sin distinguir mayúsculas ni acentos.
3. Una búsqueda de un solo carácter ya filtra el listado.
4. Al borrar la búsqueda vuelven a verse todas las tareas.

**Criterios de rechazo**

1. Si ninguna tarea coincide, el listado queda vacío y muestra «Ninguna tarea coincide con «texto».».
2. Buscar no modifica ni elimina tareas: el contador «Total» no cambia.

**Casos de prueba**

| ID | Tipo | Escenario |
|---|---|---|
| CP-07 | Camino feliz | Buscar «informe» muestra solo esa tarea; tras recargar siguen las 3 |
| CP-08 | Negativa | Buscar «xyz123» muestra el estado vacío y el total sigue en 3 |
| CP-09 | Límites | Buscar «C» (un carácter, mayúscula) encuentra 2 tareas; al borrarla vuelven las 3 |

---

## HU-04 Editar tarea

**Descripción:** Como usuario quiero editar una tarea existente para corregir su título, fecha o prioridad.

**Criterios de aceptación**

1. Al pulsar «Editar», el formulario se llena con los datos de la tarea y su título cambia a «Editar tarea».
2. Al guardar, el listado muestra los datos nuevos y el formulario vuelve a «Nueva tarea».
3. Se acepta cualquier fecha real del calendario, incluido el 29 de febrero de un año bisiesto.

**Criterios de rechazo**

1. Si se deja el título vacío, se muestra «El título es obligatorio.», no se guarda y la tarea conserva sus datos originales.

**Casos de prueba**

| ID | Tipo | Escenario |
|---|---|---|
| CP-10 | Camino feliz | Cambia título y prioridad: el listado se actualiza |
| CP-11 | Negativa | Título vacío: muestra el error y la tarea original no cambia |
| CP-12 | Límites | Fecha 29/02/2028 (bisiesto): se guarda y se muestra «29 feb 2028» |

---

## HU-05 Eliminar tarea

**Descripción:** Como usuario quiero eliminar tareas que ya no necesito para mantener limpio mi listado.

**Criterios de aceptación**

1. Al pulsar «Eliminar», el navegador pide confirmación con el título de la tarea.
2. Al confirmar, la tarea desaparece y el contador «Total» baja en 1.
3. Al eliminar la última tarea, el listado muestra «Todavía no tienes tareas. Agrega la primera con el formulario.» y los contadores quedan en 0 y el avance en 0 %.

**Criterios de rechazo**

1. Si se cancela la confirmación, la tarea no se elimina y los contadores no cambian.

**Casos de prueba**

| ID | Tipo | Escenario |
|---|---|---|
| CP-13 | Camino feliz | Confirma: la tarea desaparece y el total baja |
| CP-14 | Negativa | Cancela: la tarea sigue y el total no cambia |
| CP-15 | Límites | Elimina la última: estado vacío, total 0 y avance 0 % |
