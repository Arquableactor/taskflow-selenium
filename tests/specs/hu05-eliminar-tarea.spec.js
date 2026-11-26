import { expect } from 'chai';
import { driver } from '../support/hooks.js';
import { LoginPage } from '../pages/LoginPage.js';
import { TareasPage } from '../pages/TareasPage.js';

const PRIMERA = 'Pagar la inscripción';
const SEGUNDA = 'Llamar al asesor';

describe('HU-05 Eliminar tarea', () => {
  let tareas;

  beforeEach(async () => {
    await new LoginPage(driver).entrarComoAdmin();
    tareas = new TareasPage(driver);
    await tareas.crearTarea({ titulo: PRIMERA });
    await tareas.crearTarea({ titulo: SEGUNDA });
  });

  it('CP-13 [Feliz] elimina la tarea al confirmar y baja el contador', async () => {
    const dialogo = await tareas.eliminar(PRIMERA);

    expect(dialogo).to.equal(`¿Eliminar la tarea "${PRIMERA}"?`);
    expect(await tareas.titulos()).to.deep.equal([SEGUNDA]);
    expect(await tareas.contador('total')).to.equal(1);
  });

  it('CP-14 [Negativa] conserva la tarea si se cancela la confirmación', async () => {
    await tareas.eliminar(PRIMERA, { aceptar: false });

    expect(await tareas.titulos()).to.have.members([PRIMERA, SEGUNDA]);
    expect(await tareas.contador('total')).to.equal(2);
  });

  it('CP-15 [Límites] al eliminar la última tarea muestra el estado vacío y los contadores en cero', async () => {
    await tareas.eliminar(PRIMERA);
    await tareas.eliminar(SEGUNDA);

    expect(await tareas.mensajeListaVacia()).to.equal('Todavía no tienes tareas. Agrega la primera con el formulario.');
    expect(await tareas.contador('total')).to.equal(0);
    expect(await tareas.porcentajeAvance()).to.equal('0%');
  });
});
