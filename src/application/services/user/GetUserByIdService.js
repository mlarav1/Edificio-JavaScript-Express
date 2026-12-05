'use strict';

const { GetUserByIdUseCase } = require('../../ports/in/user/UserUseCases');
const { UserApplicationMapper } = require('../../mappers/UserApplicationMapper');
const { UserNotFoundException } = require('../../../domain/exceptions/UserExceptions');

class GetUserByIdService extends GetUserByIdUseCase {
  constructor({ getUserByIdPort }) {
    super();
    this.getUserByIdPort = getUserByIdPort;
  }

  async execute(query) {
    const userId = UserApplicationMapper.toUserId(query);
    const found = await this.getUserByIdPort.getById(userId);
    if (!found) {
      throw UserNotFoundException.becauseIdWasNotFound(userId.value);
    }
    return UserApplicationMapper.toResponse(found);
  }
}

module.exports = { GetUserByIdService };
