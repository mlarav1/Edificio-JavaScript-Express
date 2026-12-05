'use strict';

const { DeleteUserUseCase } = require('../../ports/in/user/UserUseCases');
const { UserApplicationMapper } = require('../../mappers/UserApplicationMapper');
const { UserNotFoundException } = require('../../../domain/exceptions/UserExceptions');

class DeleteUserService extends DeleteUserUseCase {
  constructor({ deleteUserPort, getUserByIdPort }) {
    super();
    this.deleteUserPort = deleteUserPort;
    this.getUserByIdPort = getUserByIdPort;
  }

  async execute(command) {
    const userId = UserApplicationMapper.toUserId(command);
    const existing = await this.getUserByIdPort.getById(userId);
    if (!existing) {
      throw UserNotFoundException.becauseIdWasNotFound(userId.value);
    }
    await this.deleteUserPort.delete(userId);
  }
}

module.exports = { DeleteUserService };
