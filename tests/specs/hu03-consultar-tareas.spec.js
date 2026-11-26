import { expect } from 'chai';
import { driver } from '../support/hooks.js';
import { LoginPage } from '../pages/LoginPage.js';
import { TareasPage } from '../pages/TareasPage.js';

const INFORME = 'Preparar informe de laboratorio';
const MATERIALES = 'Comprar materiales';
const PARCIAL = 'Estudiar para el parcial';

describe('HU-03 Consultar y filtrar tareas', () => {
  let tareas;

  beforeEach(async () => {
    await new LoginPage(driver).entrarComoAdmin();
    tareas = new TareasPage(driver);
    for (const titulo of [INFORME, MATERIALES, PARCIAL]) await tareas.crearTarea({ titulo });
  });

  it('CP-07 [Feliz] la búsqueda muestra solo las tareas que coinciden y se conservan al recargar', async () => {
    await tareas.buscar('informe');
    expect(await tareas.titulos()).to.deep.equal([INFORME]);

    // Lectura persistente: las tareas siguen ahí después de recargar la página
    await driver.navigate().refresh();
    expect(await tareas.titulos()).to.have.members([INFORME, MATERIALES, PARCIAL]);
  });

  it('CP-08 [Negativa] una búsqueda sin coincidencias muestra el estado vacío', async () => {
    await tareas.buscar('xyz123');

    expect(await tareas.titulos()).to.deep.equal([]);
    expect(await tareas.mensajeListaVacia()).to.equal('Ninguna tarea coincide con «xyz123».');
    // Buscar no borra nada: el contador sigue contando las 3
    expect(await tareas.contador('total')).to.equal(3);
  });

  it('CP-09 [Límites] busca con un solo carácter, sin distinguir mayúsculas, y vuelve a todas al borrarlo', async () => {
    await tareas.buscar('C');
    expect(await tareas.titulos()).to.have.members([MATERIALES, PARCIAL]);

    await tareas.buscar('');
    expect(await tareas.titulos()).to.have.length(3);
  });
});
