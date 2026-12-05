'use strict';

const { GetEdificioByIdUseCase } = require('../../ports/in/edificio/EdificioUseCases');
const { EdificioApplicationMapper } = require('../../mappers/EdificioApplicationMapper');
const { EdificioNotFoundException } = require('../../../domain/exceptions/EdificioExceptions');

class GetEdificioByIdService extends GetEdificioByIdUseCase {
  constructor({ getEdificioByIdPort }) {
    super();
    this.getEdificioByIdPort = getEdificioByIdPort;
  }

  async execute(query) {
    const edificioId = EdificioApplicationMapper.toEdificioId(query);
    const found = await this.getEdificioByIdPort.getById(edificioId);
    if (!found) {
      throw EdificioNotFoundException.becauseIdWasNotFound(edificioId.value);
    }
    return EdificioApplicationMapper.toResponse(found);
  }
}

module.exports = { GetEdificioByIdService };
