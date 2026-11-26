import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTRASENA_DEMO, MAX_CONTRASENA, MAX_USUARIO, USUARIO_DEMO, cerrarSesion, iniciarSesion, usuarioActual
} from '../../app/js/auth.js';

// Imita la API de sessionStorage para probar sin navegador
function crearAlmacenFalso() {
  const datos = new Map();
  return {
    getItem: (clave) => (datos.has(clave) ? datos.get(clave) : null),
    setItem: (clave, valor) => datos.set(clave, String(valor)),
    removeItem: (clave) => datos.delete(clave)
  };
}

test('abre y cierra la sesion con las credenciales correctas', () => {
  const almacen = crearAlmacenFalso();
  assert.equal(iniciarSesion({ usuario: ` ${USUARIO_DEMO} `, contrasena: CONTRASENA_DEMO }, almacen).valido, true);
  assert.equal(usuarioActual(almacen), USUARIO_DEMO);
  cerrarSesion(almacen);
  assert.equal(usuarioActual(almacen), null);
});

test('rechaza credenciales incorrectas sin abrir sesion', () => {
  const almacen = crearAlmacenFalso();
  const { valido, errores } = iniciarSesion({ usuario: USUARIO_DEMO, contrasena: 'otra' }, almacen);
  assert.equal(valido, false);
  assert.equal(errores.general, 'Usuario o contraseña incorrectos.');
  assert.equal(usuarioActual(almacen), null);
});

test('exige ambos campos', () => {
  const { errores } = iniciarSesion({ usuario: '   ', contrasena: '' }, crearAlmacenFalso());
  assert.equal(errores.usuario, 'El usuario es obligatorio.');
  assert.equal(errores.contrasena, 'La contraseña es obligatoria.');
});

test('acepta el largo maximo y rechaza un caracter de mas', () => {
  const enLimite = iniciarSesion({ usuario: 'u'.repeat(MAX_USUARIO), contrasena: 'c'.repeat(MAX_CONTRASENA) }, crearAlmacenFalso());
  assert.deepEqual(enLimite.errores, { general: 'Usuario o contraseña incorrectos.' });

  const pasado = iniciarSesion({ usuario: 'u'.repeat(MAX_USUARIO + 1), contrasena: 'c'.repeat(MAX_CONTRASENA + 1) }, crearAlmacenFalso());
  assert.match(pasado.errores.usuario, /más de 30/);
  assert.match(pasado.errores.contrasena, /más de 64/);
});
