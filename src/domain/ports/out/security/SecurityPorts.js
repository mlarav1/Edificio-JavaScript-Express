'use strict';

/**
 * Contratos (Puertos de Salida) para hashing de contrasenas y emision/validacion de JWT.
 */

class PasswordHasherPort {
  async hash(_plainPassword) {
    throw new Error('PasswordHasherPort.hash() debe ser implementado por el adaptador de salida.');
  }

  async verify(_plainPassword, _passwordHash) {
    throw new Error('PasswordHasherPort.verify() debe ser implementado por el adaptador de salida.');
  }
}

class TokenProviderPort {
  generate(_userModel) {
    throw new Error('TokenProviderPort.generate() debe ser implementado por el adaptador de salida.');
  }

  verify(_token) {
    throw new Error('TokenProviderPort.verify() debe ser implementado por el adaptador de salida.');
  }

  expirationSeconds() {
    throw new Error(
      'TokenProviderPort.expirationSeconds() debe ser implementado por el adaptador de salida.'
    );
  }
}

module.exports = {
  PasswordHasherPort,
  TokenProviderPort,
};
