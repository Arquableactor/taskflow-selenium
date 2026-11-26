// Valores compartidos por los hooks y los Page Objects; se pueden cambiar con variables de entorno
export const PUERTO = Number(process.env.PUERTO_PRUEBAS) || 3100;
export const URL_BASE = `http://localhost:${PUERTO}`;
export const ESPERA_MS = 5000;
// Para el video: HEADLESS=1 oculta el navegador y PAUSA_MS deja ver el estado final antes de cerrarlo
export const HEADLESS = process.env.HEADLESS === '1';
export const PAUSA_MS = Number(process.env.PAUSA_MS) || 0;
