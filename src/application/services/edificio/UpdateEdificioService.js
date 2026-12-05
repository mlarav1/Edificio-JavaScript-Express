'use strict';

const { UpdateEdificioUseCase } = require('../../ports/in/edificio/EdificioUseCases');
const { EdificioApplicationMapper } = require('../../mappers/EdificioApplicationMapper');
const {
  EdificioNotFoundException,
  EdificioAlreadyExistsException,
} = require('../../../domain/exceptions/EdificioExceptions');

class UpdateEdificioService extends UpdateEdificioUseCase {
  constructor({ updateEdificioPort, getEdificioByIdPort, getEdificioByNombreAndCiudadPort }) {
    super();
    this.updateEdificioPort = updateEdificioPort;
    this.getEdificioByIdPort = getEdificioByIdPort;
    this.getEdificioByNombreAndCiudadPort = getEdificioByNombreAndCiudadPort;
  }

  async execute(command) {
    const edificioToUpdate = EdificioApplicationMapper.fromUpdateCommandToModel(command);

    const current = await this.getEdificioByIdPort.getById(edificioToUpdate.id);
    if (!current) {
      throw EdificioNotFoundException.becauseIdWasNotFound(edificioToUpdate.id.value);
    }

    const conflict = await this.getEdificioByNombreAndCiudadPort.getByNombreAndCiudad(
      edificioToUpdate.nombre,
      edificioToUpdate.ubicacion
    );
    if (conflict && !conflict.id.equals(edificioToUpdate.id)) {
      throw EdificioAlreadyExistsException.becauseNameAlreadyExistsInCity(
        edificioToUpdate.nombre.value,
        edificioToUpdate.ubicacion.ciudad
      );
    }

    const updated = await this.updateEdificioPort.update(edificioToUpdate);
    return EdificioApplicationMapper.toResponse(updated);
  }
}

module.exports = { UpdateEdificioService };
