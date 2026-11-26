import { expect } from 'chai';
import { until } from 'selenium-webdriver';
import { driver } from '../support/hooks.js';
import { ESPERA_MS } from '../support/config.js';
import { CONTRASENA_VALIDA, LoginPage, USUARIO_VALIDO } from '../pages/LoginPage.js';
import { TareasPage } from '../pages/TareasPage.js';

describe('HU-01 Iniciar sesión', () => {
  let login;

  beforeEach(async () => {
    login = new LoginPage(driver);
    await login.abrir();
  });

  it('CP-01 [Feliz] entra al tablero con credenciales válidas', async () => {
    await login.iniciarSesion(USUARIO_VALIDO, CONTRASENA_VALIDA);

    await driver.wait(until.urlContains('index.html'), ESPERA_MS);
    expect(await new TareasPage(driver).usuarioActual()).to.equal(USUARIO_VALIDO);
  });

  it('CP-02 [Negativa] rechaza una contraseña incorrecta y no abre sesión', async () => {
    await login.iniciarSesion(USUARIO_VALIDO, 'ClaveEquivocada1');

    expect(await login.mensajeGeneral()).to.equal('Usuario o contraseña incorrectos.');
    expect(await driver.getCurrentUrl()).to.contain('login.html');
    expect(await login.sesionGuardada()).to.equal(null);
  });

  it('CP-03 [Límites] valida campos vacíos y el largo máximo del usuario (30) y de la contraseña (64)', async () => {
    // Por debajo del mínimo: nada escrito
    await login.iniciarSesion('', '');
    expect(await login.errorUsuario()).to.equal('El usuario es obligatorio.');
    expect(await login.errorContrasena()).to.equal('La contraseña es obligatoria.');

    // En el límite: 30 y 64 caracteres pasan la validación y solo fallan por no ser las credenciales
    await login.iniciarSesion('u'.repeat(30), 'c'.repeat(64));
    expect(await login.errorUsuario()).to.equal('');
    expect(await login.errorContrasena()).to.equal('');
    expect(await login.mensajeGeneral()).to.equal('Usuario o contraseña incorrectos.');

    // Un carácter por encima del límite
    await login.iniciarSesion('u'.repeat(31), 'c'.repeat(65));
    expect(await login.errorUsuario()).to.equal('El usuario no puede tener más de 30 caracteres.');
    expect(await login.errorContrasena()).to.equal('La contraseña no puede tener más de 64 caracteres.');
    expect(await login.sesionGuardada()).to.equal(null);
  });
});
