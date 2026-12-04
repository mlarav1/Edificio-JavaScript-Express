'use strict';

/**
 * Contratos (Puertos de Salida) de persistencia para la entidad Edificio.
 * En arquitectura hexagonal los casos de uso dependen de estas abstracciones del dominio,
 * nunca directamente del motor de base de datos.
 */

class SaveEdificioPort {
  async save(_edificioModel) {
    throw new Error('SaveEdificioPort.save() debe ser implementado por el adaptador de salida.');
  }
}

class UpdateEdificioPort {
  async update(_edificioModel) {
    throw new Error('UpdateEdificioPort.update() debe ser implementado por el adaptador de salida.');
  }
}

class GetEdificioByIdPort {
  async getById(_edificioId) {
    throw new Error('GetEdificioByIdPort.getById() debe ser implementado por el adaptador de salida.');
  }
}

class GetEdificioByNombreAndCiudadPort {
  async getByNombreAndCiudad(_edificioNombre, _edificioUbicacion) {
    throw new Error(
      'GetEdificioByNombreAndCiudadPort.getByNombreAndCiudad() debe ser implementado por el adaptador de salida.'
    );
  }
}

class GetAllEdificiosPort {
  async getAll() {
    throw new Error('GetAllEdificiosPort.getAll() debe ser implementado por el adaptador de salida.');
  }
}

class DeleteEdificioPort {
  async delete(_edificioId) {
    throw new Error('DeleteEdificioPort.delete() debe ser implementado por el adaptador de salida.');
  }
}

module.exports = {
  SaveEdificioPort,
  UpdateEdificioPort,
  GetEdificioByIdPort,
  GetEdificioByNombreAndCiudadPort,
  GetAllEdificiosPort,
  DeleteEdificioPort,
};
