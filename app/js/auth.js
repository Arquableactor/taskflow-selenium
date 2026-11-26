// Inicio de sesion de demostracion: la sesion vive en sessionStorage y se pierde al cerrar la pestana
// shortcut: credenciales y validacion solo del lado del cliente; con un backend real se validan en el servidor

export const CLAVE_SESION = 'taskflow.sesion';
export const USUARIO_DEMO = 'admin';
export const CONTRASENA_DEMO = 'TaskFlow2026';
export const MAX_USUARIO = 30;
export const MAX_CONTRASENA = 64;

// Devuelve {valido, errores}; si es valido deja la sesion abierta en el almacen
export function iniciarSesion({ usuario = '', contrasena = '' } = {}, almacen = globalThis.sessionStorage) {
  const nombre = String(usuario).trim();
  const clave = String(contrasena);
  const errores = {};

  if (nombre === '') {
    errores.usuario = 'El usuario es obligatorio.';
  } else if (nombre.length > MAX_USUARIO) {
    errores.usuario = `El usuario no puede tener más de ${MAX_USUARIO} caracteres.`;
  }

  if (clave === '') {
    errores.contrasena = 'La contraseña es obligatoria.';
  } else if (clave.length > MAX_CONTRASENA) {
    errores.contrasena = `La contraseña no puede tener más de ${MAX_CONTRASENA} caracteres.`;
  }

  if (Object.keys(errores).length > 0) return { valido: false, errores };

  if (nombre !== USUARIO_DEMO || clave !== CONTRASENA_DEMO) {
    return { valido: false, errores: { general: 'Usuario o contraseña incorrectos.' } };
  }

  almacen.setItem(CLAVE_SESION, nombre);
  return { valido: true, errores };
}

export function usuarioActual(almacen = globalThis.sessionStorage) {
  return almacen.getItem(CLAVE_SESION);
}

export function cerrarSesion(almacen = globalThis.sessionStorage) {
  almacen.removeItem(CLAVE_SESION);
}
