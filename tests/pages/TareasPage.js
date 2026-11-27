import { By, Key, until } from 'selenium-webdriver';
import { ESPERA_MS, pausar } from '../support/config.js';

// Fila del listado cuyo titulo es exactamente el texto dado
function filaPorTitulo(titulo) {
  return By.xpath(`//li[@data-id][.//p[@class='tarea__titulo' and normalize-space()=${JSON.stringify(titulo)}]]`);
}

// Pantalla index.html: formulario, listado, buscador y contadores
export class TareasPage {
  constructor(driver) {
    this.driver = driver;
  }

  campo(id) {
    return this.driver.findElement(By.id(id));
  }

  async escribir(id, texto) {
    const campo = await this.campo(id);
    await campo.clear();
    await campo.sendKeys(texto);
    await pausar(this.driver);
  }

  // fecha en formato dd/mm/aaaa; sin click, para que el cursor empiece en el dia y no en el segmento pulsado
  async escribirFecha(fecha) {
    await (await this.campo('fecha')).sendKeys(fecha.replaceAll('/', ''));
    await pausar(this.driver);
  }

  async llenarFormulario({ titulo, descripcion, fecha, prioridad }) {
    if (titulo !== undefined) await this.escribir('titulo', titulo);
    if (descripcion !== undefined) await this.escribir('descripcion', descripcion);
    if (fecha !== undefined) await this.escribirFecha(fecha);
    if (prioridad !== undefined) {
      await this.campo('prioridad').findElement(By.css(`option[value="${prioridad}"]`)).click();
      await pausar(this.driver);
    }
  }

  async guardar() {
    await this.campo('boton-guardar').click();
    await pausar(this.driver);
  }

  async crearTarea(datos) {
    await this.llenarFormulario(datos);
    await this.guardar();
    await this.driver.wait(until.elementLocated(filaPorTitulo(datos.titulo)), ESPERA_MS);
  }

  fila(titulo) {
    return this.driver.findElement(filaPorTitulo(titulo));
  }

  async existeTarea(titulo) {
    return (await this.driver.findElements(filaPorTitulo(titulo))).length > 0;
  }

  async titulos() {
    const elementos = await this.driver.findElements(By.css('#lista-tareas .tarea__titulo'));
    return Promise.all(elementos.map((elemento) => elemento.getText()));
  }

  async textoDeFila(titulo, selector) {
    return (await this.fila(titulo)).findElement(By.css(selector)).getText();
  }

  async editar(titulo) {
    await (await this.fila(titulo)).findElement(By.css('[data-accion="editar"]')).click();
    await pausar(this.driver);
  }

  // aceptar=false pulsa "Cancelar" en la confirmacion del navegador; devuelve el texto del dialogo
  async eliminar(titulo, { aceptar = true } = {}) {
    await (await this.fila(titulo)).findElement(By.css('[data-accion="eliminar"]')).click();
    const dialogo = await this.driver.wait(until.alertIsPresent(), ESPERA_MS);
    const texto = await dialogo.getText();
    // Deja ver el dialogo de confirmacion antes de responderlo
    await pausar(this.driver);
    if (aceptar) await dialogo.accept();
    else await dialogo.dismiss();
    await pausar(this.driver);
    return texto;
  }

  async buscar(texto) {
    const campo = await this.campo('busqueda');
    await campo.sendKeys(Key.chord(Key.CONTROL, 'a'), Key.BACK_SPACE);
    if (texto) await campo.sendKeys(texto);
    await pausar(this.driver);
  }

  mensajeListaVacia() {
    return this.driver.findElement(By.css('#lista-tareas .lista-vacia')).getText();
  }

  errorTitulo() {
    return this.campo('error-titulo').getText();
  }

  tituloFormulario() {
    return this.campo('titulo-formulario').getText();
  }

  async valorCampo(id) {
    return (await this.campo(id)).getAttribute('value');
  }

  // nombre: total | pendientes | completadas
  async contador(nombre) {
    return Number(await this.campo(`contador-${nombre}`).getText());
  }

  porcentajeAvance() {
    return this.campo('porcentaje-avance').getText();
  }

  usuarioActual() {
    return this.campo('usuario-actual').getText();
  }
}
