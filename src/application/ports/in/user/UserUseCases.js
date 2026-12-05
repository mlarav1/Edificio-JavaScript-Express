'use strict';

class CreateUserUseCase {
  async execute(_command) {
    throw new Error('CreateUserUseCase.execute() debe ser implementado por el servicio.');
  }
}

class UpdateUserUseCase {
  async execute(_command) {
    throw new Error('UpdateUserUseCase.execute() debe ser implementado por el servicio.');
  }
}

class GetUserByIdUseCase {
  async execute(_query) {
    throw new Error('GetUserByIdUseCase.execute() debe ser implementado por el servicio.');
  }
}

class GetAllUsersUseCase {
  async execute(_query) {
    throw new Error('GetAllUsersUseCase.execute() debe ser implementado por el servicio.');
  }
}

class DeleteUserUseCase {
  async execute(_command) {
    throw new Error('DeleteUserUseCase.execute() debe ser implementado por el servicio.');
  }
}

module.exports = {
  CreateUserUseCase,
  UpdateUserUseCase,
  GetUserByIdUseCase,
  GetAllUsersUseCase,
  DeleteUserUseCase,
};
