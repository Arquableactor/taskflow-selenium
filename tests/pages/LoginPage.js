import { By, until } from 'selenium-webdriver';
import { ESPERA_MS, URL_BASE, pausar } from '../support/config.js';

export const USUARIO_VALIDO = 'admin';
export const CONTRASENA_VALIDA = 'TaskFlow2026';

// Pantalla login.html
export class LoginPage {
  constructor(driver) {
    this.driver = driver;
  }

  async abrir() {
    await this.driver.get(`${URL_BASE}/login.html`);
    await this.driver.wait(until.elementLocated(By.id('formulario-login')), ESPERA_MS);
    await pausar(this.driver);
  }

  async iniciarSesion(usuario, contrasena) {
    const campoUsuario = await this.driver.findElement(By.id('usuario'));
    const campoContrasena = await this.driver.findElement(By.id('contrasena'));
    await campoUsuario.clear();
    await campoUsuario.sendKeys(usuario);
    await pausar(this.driver);
    await campoContrasena.clear();
    await campoContrasena.sendKeys(contrasena);
    await pausar(this.driver);
    await this.driver.findElement(By.id('boton-entrar')).click();
    await pausar(this.driver);
  }

  // Atajo para las historias del CRUD, que empiezan con la sesion abierta
  async entrarComoAdmin() {
    await this.abrir();
    await this.iniciarSesion(USUARIO_VALIDO, CONTRASENA_VALIDA);
    await this.driver.wait(until.urlContains('index.html'), ESPERA_MS);
  }

  texto(id) {
    return this.driver.findElement(By.id(id)).getText();
  }

  errorUsuario() {
    return this.texto('error-usuario');
  }

  errorContrasena() {
    return this.texto('error-contrasena');
  }

  mensajeGeneral() {
    return this.texto('mensaje-login');
  }

  sesionGuardada() {
    return this.driver.executeScript("return sessionStorage.getItem('taskflow.sesion');");
  }
}
