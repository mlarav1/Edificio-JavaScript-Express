'use strict';

/**
 * Contratos (Puertos de Salida) de persistencia para la entidad Usuario.
 */

class SaveUserPort {
  async save(_userModel) {
    throw new Error('SaveUserPort.save() debe ser implementado por el adaptador de salida.');
  }
}

class UpdateUserPort {
  async update(_userModel) {
    throw new Error('UpdateUserPort.update() debe ser implementado por el adaptador de salida.');
  }
}

class GetUserByIdPort {
  async getById(_userId) {
    throw new Error('GetUserByIdPort.getById() debe ser implementado por el adaptador de salida.');
  }
}

class GetUserByEmailPort {
  async getByEmail(_userEmail) {
    throw new Error('GetUserByEmailPort.getByEmail() debe ser implementado por el adaptador de salida.');
  }
}

class GetAllUsersPort {
  async getAll() {
    throw new Error('GetAllUsersPort.getAll() debe ser implementado por el adaptador de salida.');
  }
}

class DeleteUserPort {
  async delete(_userId) {
    throw new Error('DeleteUserPort.delete() debe ser implementado por el adaptador de salida.');
  }
}

module.exports = {
  SaveUserPort,
  UpdateUserPort,
  GetUserByIdPort,
  GetUserByEmailPort,
  GetAllUsersPort,
  DeleteUserPort,
};
