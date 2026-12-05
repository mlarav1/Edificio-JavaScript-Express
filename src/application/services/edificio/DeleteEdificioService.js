'use strict';

const { DeleteEdificioUseCase } = require('../../ports/in/edificio/EdificioUseCases');
const { EdificioApplicationMapper } = require('../../mappers/EdificioApplicationMapper');
const { EdificioNotFoundException } = require('../../../domain/exceptions/EdificioExceptions');

class DeleteEdificioService extends DeleteEdificioUseCase {
  constructor({ deleteEdificioPort, getEdificioByIdPort }) {
    super();
    this.deleteEdificioPort = deleteEdificioPort;
    this.getEdificioByIdPort = getEdificioByIdPort;
  }

  async execute(command) {
    const edificioId = EdificioApplicationMapper.toEdificioId(command);
    const existing = await this.getEdificioByIdPort.getById(edificioId);
    if (!existing) {
      throw EdificioNotFoundException.becauseIdWasNotFound(edificioId.value);
    }
    await this.deleteEdificioPort.delete(edificioId);
  }
}

module.exports = { DeleteEdificioService };
