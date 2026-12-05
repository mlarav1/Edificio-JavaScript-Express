'use strict';

const { CreateEdificioUseCase } = require('../../ports/in/edificio/EdificioUseCases');
const { EdificioApplicationMapper } = require('../../mappers/EdificioApplicationMapper');
const { EdificioAlreadyExistsException } = require('../../../domain/exceptions/EdificioExceptions');

class CreateEdificioService extends CreateEdificioUseCase {
  constructor({ saveEdificioPort, getEdificioByIdPort, getEdificioByNombreAndCiudadPort }) {
    super();
    this.saveEdificioPort = saveEdificioPort;
    this.getEdificioByIdPort = getEdificioByIdPort;
    this.getEdificioByNombreAndCiudadPort = getEdificioByNombreAndCiudadPort;
  }

  async execute(command) {
    const edificio = EdificioApplicationMapper.fromCreateCommandToModel(command);

    if (this.getEdificioByIdPort) {
      const existingById = await this.getEdificioByIdPort.getById(edificio.id);
      if (existingById) {
        throw new EdificioAlreadyExistsException(
          `Ya existe un edificio registrado con el id "${edificio.id.value}".`
        );
      }
    }

    const existingByNameAndCity = await this.getEdificioByNombreAndCiudadPort.getByNombreAndCiudad(
      edificio.nombre,
      edificio.ubicacion
    );
    if (existingByNameAndCity) {
      throw EdificioAlreadyExistsException.becauseNameAlreadyExistsInCity(
        edificio.nombre.value,
        edificio.ubicacion.ciudad
      );
    }

    const saved = await this.saveEdificioPort.save(edificio);
    return EdificioApplicationMapper.toResponse(saved);
  }
}

module.exports = { CreateEdificioService };
