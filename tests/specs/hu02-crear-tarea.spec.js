import { expect } from 'chai';
import { driver } from '../support/hooks.js';
import { LoginPage } from '../pages/LoginPage.js';
import { TareasPage } from '../pages/TareasPage.js';

describe('HU-02 Crear tarea', () => {
  let tareas;

  beforeEach(async () => {
    await new LoginPage(driver).entrarComoAdmin();
    tareas = new TareasPage(driver);
  });

  it('CP-04 [Feliz] crea una tarea con título, descripción, fecha y prioridad', async () => {
    await tareas.crearTarea({
      titulo: 'Entregar práctica de Selenium',
      descripcion: 'Subir el enlace del repositorio a la plataforma',
      fecha: '15/12/2026',
      prioridad: 'alta'
    });

    expect(await tareas.titulos()).to.deep.equal(['Entregar práctica de Selenium']);
    expect(await tareas.textoDeFila('Entregar práctica de Selenium', '.tarea__fecha')).to.equal('15 dic 2026');
    expect(await tareas.textoDeFila('Entregar práctica de Selenium', '.prioridad')).to.equal('Prioridad alta');
    expect(await tareas.contador('total')).to.equal(1);
    expect(await tareas.contador('pendientes')).to.equal(1);
  });

  it('CP-05 [Negativa] no crea la tarea si el título está vacío', async () => {
    await tareas.llenarFormulario({ titulo: '   ', descripcion: 'Sin título' });
    await tareas.guardar();

    expect(await tareas.errorTitulo()).to.equal('El título es obligatorio.');
    expect(await tareas.titulos()).to.deep.equal([]);
    expect(await tareas.contador('total')).to.equal(0);
  });

  it('CP-06 [Límites] acepta un título de 100 caracteres y corta en 100 uno de 101', async () => {
    const titulo100 = 'A'.repeat(100);
    await tareas.crearTarea({ titulo: titulo100 });
    expect(await tareas.existeTarea(titulo100)).to.equal(true);

    // El campo no deja escribir el carácter 101
    await tareas.llenarFormulario({ titulo: 'B'.repeat(101) });
    expect(await tareas.valorCampo('titulo')).to.have.length(100);
    await tareas.guardar();

    expect(await tareas.existeTarea('B'.repeat(100))).to.equal(true);
    expect(await tareas.contador('total')).to.equal(2);
  });
});
