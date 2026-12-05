'use strict';

class CreateEdificioUseCase {
  async execute(_command) {
    throw new Error('CreateEdificioUseCase.execute() debe ser implementado por el servicio.');
  }
}

class UpdateEdificioUseCase {
  async execute(_command) {
    throw new Error('UpdateEdificioUseCase.execute() debe ser implementado por el servicio.');
  }
}

class GetEdificioByIdUseCase {
  async execute(_query) {
    throw new Error('GetEdificioByIdUseCase.execute() debe ser implementado por el servicio.');
  }
}

class GetAllEdificiosUseCase {
  async execute(_query) {
    throw new Error('GetAllEdificiosUseCase.execute() debe ser implementado por el servicio.');
  }
}

class DeleteEdificioUseCase {
  async execute(_command) {
    throw new Error('DeleteEdificioUseCase.execute() debe ser implementado por el servicio.');
  }
}

module.exports = {
  CreateEdificioUseCase,
  UpdateEdificioUseCase,
  GetEdificioByIdUseCase,
  GetAllEdificiosUseCase,
  DeleteEdificioUseCase,
};
