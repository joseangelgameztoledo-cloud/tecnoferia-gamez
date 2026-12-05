# Respuestas – Taller TecnoFeria FET
*(Lea y reescriba cada respuesta con sus palabras antes de entregar.)*

## Parte 1: Git y GitHub
1. **Git vs GitHub:** Git es el programa local que guarda el historial de versiones. GitHub es un sitio web que aloja repositorios Git y permite colaborar y publicar (Pages).
2. `git status` muestra qué archivos cambiaron; `git add` los prepara para guardar; `git commit` guarda una versión con un mensaje; `git push` sube los commits a GitHub; `git pull` trae y une los cambios de GitHub.
3. Una rama es una línea de trabajo paralela. Permite desarrollar algo (por ejemplo `feature/css`) sin dañar `main` y fusionarlo cuando está listo.
4. Un conflicto ocurre cuando dos ramas cambian las mismas líneas y Git no sabe cuál conservar. Se abre el archivo, se elige o combina el contenido entre las marcas `<<<<<<<`, `=======`, `>>>>>>>`, se hace `git add` y un commit.
5. `.gitignore` indica qué archivos Git no debe rastrear. En el proyecto excluye `node_modules/`.

## Parte 2: Mockup
1. El **wireframe** es un boceto de baja fidelidad (ubicación de elementos). El **mockup** es el diseño visual con colores, tipografía e imágenes. El **prototipo** es un mockup interactivo que simula la navegación.
2. *Visibilidad del estado del sistema:* el sitio muestra "Cargando agenda…", mensajes de éxito y de error. *Prevención de errores:* campos obligatorios, lista desplegable de programas y mensajes bajo cada campo.
3. En móvil el espacio es pequeño y se usa el dedo: el menú pasa a hamburguesa, las columnas se apilan en una sola, los botones son más grandes y se prioriza el contenido esencial. En escritorio hay menú visible y varias columnas.
4. Texto principal `#1F2937` sobre blanco: unos 14:1; verde oscuro `#14532D` sobre blanco: unos 9:1. Ambos superan 4.5:1, cumple WCAG AA. *(Confirme con WebAIM y anote sus valores.)*

## Parte 3: HTML
1. HTML semántico usa etiquetas que describen el significado del contenido: `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`. Son mejores que `<div>` porque los lectores de pantalla y buscadores entienden la estructura.
2. Le dice al navegador móvil que use el ancho real del dispositivo y no simule una pantalla de escritorio; sin ella el diseño responsivo no funciona.
3. `alt` describe la imagen a quien no la ve (lector de pantalla). `<label>` asocia el texto al campo: el lector lo anuncia y al hacer clic en el texto se activa el campo.
4. `id` es único en la página (por ejemplo `#agenda`); `class` se puede repetir en varios elementos (por ejemplo `.tarjeta`).

## Parte 4: CSS
1. Cada elemento es una caja: contenido, `padding` (espacio interno), `border` y `margin` (espacio externo). Con `border-box` el `width` ya incluye padding y borde, así que el tamaño no crece al agregarlos.
2. Flexbox para una dimensión (fila o columna): encabezado y menú. Grid para dos dimensiones: las tarjetas de la agenda.
3. Mobile-first es escribir primero los estilos para móvil y ampliar con `@media (min-width: 768px)` y `(min-width: 1024px)`.
4. Especificidad es la regla que decide qué estilo gana. De menor a mayor: etiqueta, clase, id.
5. Permiten cambiar un color o fuente en un solo lugar (`--verde-oscuro`) y se actualiza en todo el sitio.

## Parte 5: JavaScript
1. El DOM es la representación del HTML como árbol de objetos; JavaScript lo lee y modifica. Ejemplo: `menu.classList.toggle('abierto')`.
2. `addEventListener` ejecuta una función cuando ocurre un evento. Usé `click` (menú) y `submit` (formulario).
3. Evita que el formulario recargue la página para poder validar y enviar los datos con JavaScript.
4. Porque el usuario puede modificar o saltarse el código del navegador; el servidor debe validar de nuevo para proteger los datos.

## Parte 6: Frontend y backend
1. El frontend es lo que ve y usa el usuario (`index.html`, `styles.css`, `app.js`). El backend guarda y entrega datos (json-server con `db.json`).
2. Una API REST es una forma de comunicarse con el servidor mediante URLs y métodos HTTP. JSON es el formato de texto para intercambiar datos (`{"titulo": "Git"}`).
3. GET `/charlas` consulta la agenda; POST `/inscripciones` registra a un asistente; PUT `/inscripciones/1` modifica una inscripción; DELETE `/inscripciones/1` la elimina.
4. 200: correcto. 201: recurso creado. 404: no encontrado. 500: error interno del servidor.
5. `fetch` es asíncrono porque la red tarda y no debe congelar la página. `async` marca una función que devuelve una promesa; `await` espera el resultado sin bloquear.
6. CORS es la política del navegador que bloquea peticiones a otro origen si el servidor no lo permite. Aparece, por ejemplo, si el frontend y el servidor están en dominios o puertos distintos sin autorización.
