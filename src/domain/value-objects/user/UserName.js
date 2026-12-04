'use strict';

const { USER_CONSTRAINTS } = require('../../constants/user.constants');
const { InvalidUserNameException } = require('../../exceptions/UserExceptions');

class UserName {
  constructor(rawValue) {
    if (rawValue === undefined || rawValue === null || typeof rawValue !== 'string') {
      throw InvalidUserNameException.becauseValueIsEmpty();
    }
    const normalized = rawValue.trim();
    if (normalized.length === 0) {
      throw InvalidUserNameException.becauseValueIsEmpty();
    }
    if (normalized.length < USER_CONSTRAINTS.NAME_MIN_LENGTH) {
      throw InvalidUserNameException.becauseLengthIsTooShort(USER_CONSTRAINTS.NAME_MIN_LENGTH);
    }
    if (normalized.length > USER_CONSTRAINTS.NAME_MAX_LENGTH) {
      throw InvalidUserNameException.becauseLengthIsTooLong(USER_CONSTRAINTS.NAME_MAX_LENGTH);
    }
    this.value = normalized;
    Object.freeze(this);
  }

  toString() {
    return this.value;
  }
}

module.exports = { UserName };
