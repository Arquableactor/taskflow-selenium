import { expect } from 'chai';
import { driver } from '../support/hooks.js';
import { LoginPage } from '../pages/LoginPage.js';
import { TareasPage } from '../pages/TareasPage.js';

const ORIGINAL = 'Revisar correo';

describe('HU-04 Editar tarea', () => {
  let tareas;

  beforeEach(async () => {
    await new LoginPage(driver).entrarComoAdmin();
    tareas = new TareasPage(driver);
    await tareas.crearTarea({ titulo: ORIGINAL, fecha: '01/12/2026', prioridad: 'media' });
    await tareas.editar(ORIGINAL);
  });

  it('CP-10 [Feliz] cambia el título y la prioridad y se refleja en el listado', async () => {
    expect(await tareas.tituloFormulario()).to.equal('Editar tarea');

    await tareas.llenarFormulario({ titulo: 'Revisar correo institucional', prioridad: 'alta' });
    await tareas.guardar();

    expect(await tareas.titulos()).to.deep.equal(['Revisar correo institucional']);
    expect(await tareas.textoDeFila('Revisar correo institucional', '.prioridad')).to.equal('Prioridad alta');
    expect(await tareas.tituloFormulario()).to.equal('Nueva tarea');
    expect(await tareas.contador('total')).to.equal(1);
  });

  it('CP-11 [Negativa] no guarda si se deja el título vacío y conserva la tarea original', async () => {
    await tareas.llenarFormulario({ titulo: '' });
    await tareas.guardar();

    expect(await tareas.errorTitulo()).to.equal('El título es obligatorio.');
    expect(await tareas.tituloFormulario()).to.equal('Editar tarea');
    expect(await tareas.titulos()).to.deep.equal([ORIGINAL]);
  });

  it('CP-12 [Límites] acepta el 29 de febrero de un año bisiesto como nueva fecha', async () => {
    await tareas.llenarFormulario({ fecha: '29/02/2028' });
    await tareas.guardar();

    expect(await tareas.textoDeFila(ORIGINAL, '.tarea__fecha')).to.equal('29 feb 2028');
    expect(await tareas.tituloFormulario()).to.equal('Nueva tarea');
  });
});
