// Valores compartidos por los hooks y los Page Objects; se pueden cambiar con variables de entorno
export const PUERTO = Number(process.env.PUERTO_PRUEBAS) || 3100;
export const URL_BASE = `http://localhost:${PUERTO}`;
export const ESPERA_MS = 5000;
// Para el video: HEADLESS=1 oculta el navegador, PASO_MS espera entre acciones y PAUSA_MS deja ver el estado final
export const HEADLESS = process.env.HEADLESS === '1';
export const PASO_MS = Number(process.env.PASO_MS) || 0;
export const PAUSA_MS = Number(process.env.PAUSA_MS) || 0;

// Los Page Objects la llaman despues de cada accion; sin PASO_MS no espera nada
export async function pausar(driver) {
  if (PASO_MS) await driver.sleep(PASO_MS);
}
