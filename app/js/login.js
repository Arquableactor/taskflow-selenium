import { iniciarSesion, usuarioActual } from './auth.js';

const formulario = document.querySelector('#formulario-login');
const campos = { usuario: formulario.elements.usuario, contrasena: formulario.elements.contrasena };
const mensaje = document.querySelector('#mensaje-login');

// Con sesion abierta no tiene sentido volver a pedir credenciales
if (usuarioActual()) location.replace('index.html');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const { valido, errores } = iniciarSesion({
    usuario: campos.usuario.value,
    contrasena: campos.contrasena.value
  });
  if (valido) {
    location.replace('index.html');
    return;
  }

  let primerCampoConError = null;
  for (const [nombre, campo] of Object.entries(campos)) {
    document.querySelector(`#error-${nombre}`).textContent = errores[nombre] ?? '';
    campo.setAttribute('aria-invalid', String(Boolean(errores[nombre])));
    if (errores[nombre] && !primerCampoConError) primerCampoConError = campo;
  }
  mensaje.textContent = errores.general ?? '';
  (primerCampoConError ?? campos.contrasena).focus();
});
