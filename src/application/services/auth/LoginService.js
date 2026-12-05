'use strict';

const { LoginUseCase } = require('../../ports/in/auth/LoginUseCase');
const { UserApplicationMapper } = require('../../mappers/UserApplicationMapper');
const { UserEmail } = require('../../../domain/value-objects/user');
const { InvalidCredentialsException } = require('../../../domain/exceptions/UserExceptions');

class LoginService extends LoginUseCase {
  constructor({ getUserByEmailPort, passwordHasherPort, tokenProviderPort }) {
    super();
    this.getUserByEmailPort = getUserByEmailPort;
    this.passwordHasherPort = passwordHasherPort;
    this.tokenProviderPort = tokenProviderPort;
  }

  async execute(command) {
    if (!command || typeof command.password !== 'string' || command.password.trim().length === 0) {
      throw InvalidCredentialsException.becauseCredentialsAreInvalid();
    }

    let email;
    try {
      email = new UserEmail(command.email);
    } catch {
      throw InvalidCredentialsException.becauseCredentialsAreInvalid();
    }

    const user = await this.getUserByEmailPort.getByEmail(email);
    if (!user) {
      throw InvalidCredentialsException.becauseCredentialsAreInvalid();
    }

    const passwordMatches = await this.passwordHasherPort.verify(
      command.password.trim(),
      user.password.value
    );
    if (!passwordMatches) {
      throw InvalidCredentialsException.becauseCredentialsAreInvalid();
    }

    if (!user.isActive()) {
      throw InvalidCredentialsException.becauseUserIsNotActive();
    }

    const accessToken = this.tokenProviderPort.generate(user);
    return UserApplicationMapper.toAuthTokenResponse({
      accessToken,
      tokenType: 'Bearer',
      expiresIn: this.tokenProviderPort.expirationSeconds(),
      userModel: user,
    });
  }
}

module.exports = { LoginService };
