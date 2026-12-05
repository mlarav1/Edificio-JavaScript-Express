'use strict';

const bcrypt = require('bcryptjs');
const { PasswordHasherPort } = require('../../../domain/ports/out/security/SecurityPorts');

const DEFAULT_COST = 12;

class BcryptPasswordHasherAdapter extends PasswordHasherPort {
  constructor(cost = DEFAULT_COST) {
    super();
    this.cost = cost;
  }

  async hash(plainPassword) {
    return bcrypt.hash(plainPassword, this.cost);
  }

  async verify(plainPassword, passwordHash) {
    return bcrypt.compare(plainPassword, passwordHash);
  }
}

module.exports = { BcryptPasswordHasherAdapter };
