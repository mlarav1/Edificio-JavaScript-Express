'use strict';

const { EDIFICIO_CONSTRAINTS } = require('../../constants/edificio.constants');
const { InvalidEdificioIdException } = require('../../exceptions/EdificioExceptions');

class EdificioId {
  constructor(rawValue) {
    if (rawValue === undefined || rawValue === null || typeof rawValue !== 'string') {
      throw InvalidEdificioIdException.becauseValueIsEmpty();
    }
    const normalized = rawValue.trim();
    if (normalized.length === 0) {
      throw InvalidEdificioIdException.becauseValueIsEmpty();
    }
    if (normalized.length > EDIFICIO_CONSTRAINTS.ID_MAX_LENGTH) {
      throw InvalidEdificioIdException.becauseLengthIsTooLong(EDIFICIO_CONSTRAINTS.ID_MAX_LENGTH);
    }
    this.value = normalized;
    Object.freeze(this);
  }

  equals(other) {
    return other instanceof EdificioId && this.value === other.value;
  }

  toString() {
    return this.value;
  }
}

module.exports = { EdificioId };
