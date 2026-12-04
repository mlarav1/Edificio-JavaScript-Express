'use strict';

const { USER_CONSTRAINTS } = require('../../constants/user.constants');
const { InvalidUserIdException } = require('../../exceptions/UserExceptions');

class UserId {
  constructor(rawValue) {
    if (rawValue === undefined || rawValue === null || typeof rawValue !== 'string') {
      throw InvalidUserIdException.becauseValueIsEmpty();
    }
    const normalized = rawValue.trim();
    if (normalized.length === 0) {
      throw InvalidUserIdException.becauseValueIsEmpty();
    }
    if (normalized.length > USER_CONSTRAINTS.ID_MAX_LENGTH) {
      throw InvalidUserIdException.becauseLengthIsTooLong(USER_CONSTRAINTS.ID_MAX_LENGTH);
    }
    this.value = normalized;
    Object.freeze(this);
  }

  equals(other) {
    return other instanceof UserId && this.value === other.value;
  }

  toString() {
    return this.value;
  }
}

module.exports = { UserId };
