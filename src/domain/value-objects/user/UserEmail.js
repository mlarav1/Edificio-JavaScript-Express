'use strict';

const { USER_CONSTRAINTS } = require('../../constants/user.constants');
const { InvalidUserEmailException } = require('../../exceptions/UserExceptions');

class UserEmail {
  constructor(rawValue) {
    if (rawValue === undefined || rawValue === null || typeof rawValue !== 'string') {
      throw InvalidUserEmailException.becauseValueIsEmpty();
    }
    const normalized = rawValue.trim().toLowerCase();
    if (normalized.length === 0) {
      throw InvalidUserEmailException.becauseValueIsEmpty();
    }
    if (
      normalized.length > USER_CONSTRAINTS.EMAIL_MAX_LENGTH ||
      !USER_CONSTRAINTS.EMAIL_REGEX.test(normalized)
    ) {
      throw InvalidUserEmailException.becauseFormatIsInvalid(normalized);
    }
    this.value = normalized;
    Object.freeze(this);
  }

  equals(other) {
    return other instanceof UserEmail && this.value === other.value;
  }

  toString() {
    return this.value;
  }
}

module.exports = { UserEmail };
