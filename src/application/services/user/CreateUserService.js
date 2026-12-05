'use strict';

const { CreateUserUseCase } = require('../../ports/in/user/UserUseCases');
const { UserApplicationMapper } = require('../../mappers/UserApplicationMapper');
const { UserEmail, UserPassword, UserId } = require('../../../domain/value-objects/user');
const { UserAlreadyExistsException } = require('../../../domain/exceptions/UserExceptions');
const { resolveIdOrGenerate } = require('../../../common/helpers/id.helper');

class CreateUserService extends CreateUserUseCase {
  constructor({ saveUserPort, getUserByIdPort, getUserByEmailPort, passwordHasherPort }) {
    super();
    this.saveUserPort = saveUserPort;
    this.getUserByIdPort = getUserByIdPort;
    this.getUserByEmailPort = getUserByEmailPort;
    this.passwordHasherPort = passwordHasherPort;
  }

  async execute(command) {
    const resolvedId = new UserId(resolveIdOrGenerate(command.id));
    if (this.getUserByIdPort) {
      const existingById = await this.getUserByIdPort.getById(resolvedId);
      if (existingById) {
        throw new UserAlreadyExistsException(
          `Ya existe un usuario registrado con el id '${resolvedId.value}'.`
        );
      }
    }

    const email = new UserEmail(command.email);
    const existingByEmail = await this.getUserByEmailPort.getByEmail(email);
    if (existingByEmail) {
      throw UserAlreadyExistsException.becauseEmailAlreadyExists(email.value);
    }

    const validatedPlain = UserPassword.validatePlainText(command.password);
    const passwordHash = await this.passwordHasherPort.hash(validatedPlain);

    const userToSave = UserApplicationMapper.fromCreateCommandToModel(
      { ...command, id: resolvedId.value },
      passwordHash
    );
    const saved = await this.saveUserPort.save(userToSave);
    return UserApplicationMapper.toResponse(saved);
  }
}

module.exports = { CreateUserService };
