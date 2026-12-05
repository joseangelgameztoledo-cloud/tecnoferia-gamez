// URL del backend simulado (json-server) y respaldo estático para GitHub Pages
const API_URL = 'http://localhost:3000';
const RESPALDO = './data/db.json';

const botonMenu = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');
const listaCharlas = document.getElementById('lista-charlas');
const selectCharla = document.getElementById('charla');
const form = document.getElementById('form-inscripcion');
const msgExito = document.getElementById('mensaje-exito');
const msgError = document.getElementById('mensaje-error');
const btnEnviar = document.getElementById('btn-enviar');

// ---- Menú hamburguesa ----
botonMenu.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  botonMenu.setAttribute('aria-expanded', abierto);
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});

// ---- Parte 6: cargar charlas (GET) ----
async function cargarCharlas() {
  listaCharlas.innerHTML = '<p class="aviso">Cargando agenda…</p>'; // estado: cargando
  let charlas;
  let usoRespaldo = false;
  try {
    const resp = await fetch(`${API_URL}/charlas`);
    if (!resp.ok) throw new Error('Respuesta ' + resp.status);
    charlas = await resp.json();
  } catch (error) {
    // Servidor apagado o sitio en GitHub Pages: usamos el archivo estático
    try {
      const resp = await fetch(RESPALDO);
      if (!resp.ok) throw new Error('Respuesta ' + resp.status);
      charlas = (await resp.json()).charlas;
      usoRespaldo = true;
    } catch (error2) {
      listaCharlas.innerHTML = '<p class="aviso">No se pudo cargar la agenda. Intente de nuevo más tarde.</p>';
      return;
    }
  }
  dibujarCharlas(charlas, usoRespaldo);
}

function dibujarCharlas(charlas, usoRespaldo) {
  listaCharlas.innerHTML = '';
  if (usoRespaldo) {
    const aviso = document.createElement('p');
    aviso.className = 'aviso';
    aviso.textContent = 'Agenda cargada desde el archivo local (servidor no disponible).';
    listaCharlas.appendChild(aviso);
  }
  charlas.forEach((c) => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'tarjeta';
    tarjeta.innerHTML = '<h3></h3><p class="ponente"></p><p class="sala"></p><span class="hora"></span>';
    tarjeta.querySelector('h3').textContent = c.titulo;
    tarjeta.querySelector('.ponente').textContent = c.ponente;
    tarjeta.querySelector('.sala').textContent = c.sala;
    tarjeta.querySelector('.hora').textContent = c.hora;
    listaCharlas.appendChild(tarjeta);

    const opcion = document.createElement('option');
    opcion.value = c.titulo;
    opcion.textContent = c.titulo;
    selectCharla.appendChild(opcion);
  });
}

// ---- Parte 5: validación ----
function mostrarError(campo, mensaje) {
  document.getElementById('error-' + campo.id).textContent = mensaje;
  campo.classList.toggle('invalido', Boolean(mensaje));
  campo.setAttribute('aria-invalid', Boolean(mensaje));
}

function validar() {
  const errores = [];
  const nombre = form.nombre, correo = form.correo, programa = form.programa, charla = form.charla, datos = form.datos;

  const okNombre = nombre.value.trim().length >= 3;
  mostrarError(nombre, okNombre ? '' : 'Escriba su nombre completo (mínimo 3 caracteres).');
  if (!okNombre) errores.push(nombre);

  const okCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.value.trim());
  mostrarError(correo, okCorreo ? '' : 'Escriba un correo válido, por ejemplo nombre@correo.com.');
  if (!okCorreo) errores.push(correo);

  mostrarError(programa, programa.value ? '' : 'Seleccione su programa académico.');
  if (!programa.value) errores.push(programa);

  mostrarError(charla, charla.value ? '' : 'Seleccione una charla de interés.');
  if (!charla.value) errores.push(charla);

  mostrarError(datos, datos.checked ? '' : 'Debe aceptar el tratamiento de datos.');
  if (!datos.checked) errores.push(datos);

  return errores;
}

// ---- Enviar formulario (POST) ----
form.addEventListener('submit', async (event) => {
  event.preventDefault(); // evita que el navegador recargue la página
  msgExito.hidden = true;
  msgError.hidden = true;

  const errores = validar();
  if (errores.length > 0) {
    errores[0].focus(); // foco en el primer campo con error
    return;
  }

  const inscripcion = {
    nombre: form.nombre.value.trim(),
    correo: form.correo.value.trim(),
    programa: form.programa.value,
    charla: form.charla.value,
  };

  btnEnviar.disabled = true;
  btnEnviar.textContent = 'Enviando…'; // estado: cargando
  try {
    const resp = await fetch(`${API_URL}/inscripciones`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inscripcion),
    });
    if (!resp.ok) throw new Error('Respuesta ' + resp.status); // se espera 201
    msgExito.textContent = `¡Listo, ${inscripcion.nombre}! Tu inscripción quedó registrada.`;
    msgExito.hidden = false;
    form.reset();
  } catch (error) {
    msgError.textContent = 'No se pudo enviar la inscripción. Verifique que el servidor esté encendido (npx json-server data/db.json --port 3000) e intente de nuevo.';
    msgError.hidden = false;
  } finally {
    btnEnviar.disabled = false;
    btnEnviar.textContent = 'Enviar inscripción';
  }
});

cargarCharlas();
