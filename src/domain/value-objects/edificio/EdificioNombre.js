'use strict';

const { EDIFICIO_CONSTRAINTS } = require('../../constants/edificio.constants');
const { InvalidEdificioFieldException } = require('../../exceptions/EdificioExceptions');

class EdificioNombre {
  constructor(rawValue) {
    const field = 'nombre';
    if (rawValue === undefined || rawValue === null || typeof rawValue !== 'string') {
      throw InvalidEdificioFieldException.becauseValueIsEmpty(field);
    }
    const normalized = rawValue.trim();
    if (normalized.length === 0) {
      throw InvalidEdificioFieldException.becauseValueIsEmpty(field);
    }
    if (normalized.length < EDIFICIO_CONSTRAINTS.NOMBRE_MIN_LENGTH) {
      throw InvalidEdificioFieldException.becauseLengthIsTooShort(
        field,
        EDIFICIO_CONSTRAINTS.NOMBRE_MIN_LENGTH
      );
    }
    if (normalized.length > EDIFICIO_CONSTRAINTS.NOMBRE_MAX_LENGTH) {
      throw InvalidEdificioFieldException.becauseLengthIsTooLong(
        field,
        EDIFICIO_CONSTRAINTS.NOMBRE_MAX_LENGTH
      );
    }
    this.value = normalized;
    Object.freeze(this);
  }

  toString() {
    return this.value;
  }
}

module.exports = { EdificioNombre };
