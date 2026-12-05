'use strict';

const { UpdateUserUseCase } = require('../../ports/in/user/UserUseCases');
const { UserApplicationMapper } = require('../../mappers/UserApplicationMapper');
const { UserId, UserEmail, UserPassword } = require('../../../domain/value-objects/user');
const {
  UserNotFoundException,
  UserAlreadyExistsException,
} = require('../../../domain/exceptions/UserExceptions');

class UpdateUserService extends UpdateUserUseCase {
  constructor({ updateUserPort, getUserByIdPort, getUserByEmailPort, passwordHasherPort }) {
    super();
    this.updateUserPort = updateUserPort;
    this.getUserByIdPort = getUserByIdPort;
    this.getUserByEmailPort = getUserByEmailPort;
    this.passwordHasherPort = passwordHasherPort;
  }

  async execute(command) {
    const userId = new UserId(command.id);
    const current = await this.getUserByIdPort.getById(userId);
    if (!current) {
      throw UserNotFoundException.becauseIdWasNotFound(userId.value);
    }

    const newEmail = new UserEmail(command.email);
    const ownerOfEmail = await this.getUserByEmailPort.getByEmail(newEmail);
    if (ownerOfEmail && !ownerOfEmail.id.equals(userId)) {
      throw UserAlreadyExistsException.becauseEmailAlreadyExists(newEmail.value);
    }

    let passwordToUse = current.password;
    if (typeof command.password === 'string' && command.password.trim().length > 0) {
      const validatedPlain = UserPassword.validatePlainText(command.password);
      const newHash = await this.passwordHasherPort.hash(validatedPlain);
      passwordToUse = UserPassword.fromHash(newHash);
    }

    const userToUpdate = UserApplicationMapper.fromUpdateCommandToModel(
      command,
      passwordToUse,
      current
    );
    const updated = await this.updateUserPort.update(userToUpdate);
    return UserApplicationMapper.toResponse(updated);
  }
}

module.exports = { UpdateUserService };
