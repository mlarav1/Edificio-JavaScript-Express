'use strict';

const { USER_CONSTRAINTS } = require('../../constants/user.constants');
const { InvalidUserPasswordException } = require('../../exceptions/UserExceptions');

class UserPassword {
  constructor(hashValue) {
    if (hashValue === undefined || hashValue === null || typeof hashValue !== 'string') {
      throw InvalidUserPasswordException.becauseValueIsEmpty();
    }
    const trimmed = hashValue.trim();
    if (trimmed.length === 0) {
      throw InvalidUserPasswordException.becauseValueIsEmpty();
    }
    this.value = trimmed;
    Object.freeze(this);
  }

  /**
   * Valida las reglas de dominio sobre una contrasena en texto plano antes de aplicar hash.
   * @param {string} plainText
   * @returns {string}
   */
  static validatePlainText(plainText) {
    if (plainText === undefined || plainText === null || typeof plainText !== 'string') {
      throw InvalidUserPasswordException.becauseValueIsEmpty();
    }
    const normalized = plainText.trim();
    if (normalized.length === 0) {
      throw InvalidUserPasswordException.becauseValueIsEmpty();
    }
    if (normalized.length < USER_CONSTRAINTS.PASSWORD_MIN_LENGTH) {
      throw InvalidUserPasswordException.becauseLengthIsTooShort(
        USER_CONSTRAINTS.PASSWORD_MIN_LENGTH
      );
    }
    return normalized;
  }

  static fromHash(hashValue) {
    return new UserPassword(hashValue);
  }
}

module.exports = { UserPassword };
