'use strict';

class LoginUseCase {
  async execute(_command) {
    throw new Error('LoginUseCase.execute() debe ser implementado por el servicio.');
  }
}

module.exports = { LoginUseCase };
