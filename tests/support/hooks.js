// Hooks globales de Mocha: levantan la app una vez y dan a cada prueba un Chrome limpio
import { spawn } from 'node:child_process';
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import addContext from 'mochawesome/addContext.js';
import { HEADLESS, PAUSA_MS, PUERTO, URL_BASE } from './config.js';

let servidor;

// Navegador de la prueba en curso; los specs lo leen con este binding vivo
export let driver;

async function esperarServidor(intentos = 50) {
  for (let i = 0; i < intentos; i++) {
    try {
      if ((await fetch(URL_BASE)).ok) return;
    } catch {
      // Todavia no escucha; se reintenta
    }
    await new Promise((listo) => setTimeout(listo, 100));
  }
  throw new Error(`La app no respondió en ${URL_BASE}`);
}

export async function mochaGlobalSetup() {
  servidor = spawn(process.execPath, ['app/server.js'], { env: { ...process.env, PORT: String(PUERTO) } });
  await esperarServidor();
}

export async function mochaGlobalTeardown() {
  servidor?.kill();
}

export const mochaHooks = {
  async beforeEach() {
    const opciones = new chrome.Options().addArguments('--window-size=1280,900', '--lang=es');
    if (HEADLESS) opciones.addArguments('--headless=new');
    // Chrome ordena los campos de <input type="date"> segun el locale del sistema; se fija en espanol (dd/mm/aaaa)
    const servicio = new chrome.ServiceBuilder().setEnvironment({ ...process.env, LANG: 'es_ES.UTF-8', LANGUAGE: 'es' });
    // Perfil nuevo por prueba: localStorage y sessionStorage arrancan vacios
    driver = await new Builder().forBrowser('chrome').setChromeOptions(opciones).setChromeService(servicio).build();
  },

  // function y no flecha: Mocha pasa la prueba actual en this
  async afterEach() {
    if (!driver) return;
    try {
      if (PAUSA_MS) await driver.sleep(PAUSA_MS);
      const captura = await driver.takeScreenshot();
      addContext(this, { title: `Captura final (${this.currentTest.state})`, value: `data:image/png;base64,${captura}` });
    } finally {
      await driver.quit();
      driver = undefined;
    }
  }
};
