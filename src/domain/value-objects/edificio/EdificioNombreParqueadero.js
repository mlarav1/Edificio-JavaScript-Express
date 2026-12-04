'use strict';

const { EDIFICIO_CONSTRAINTS } = require('../../constants/edificio.constants');
const { InvalidEdificioFieldException } = require('../../exceptions/EdificioExceptions');

class EdificioNombreParqueadero {
  constructor(rawValue) {
    const field = 'nombreParqueadero';
    if (rawValue === undefined || rawValue === null || typeof rawValue !== 'string') {
      throw InvalidEdificioFieldException.becauseValueIsEmpty(field);
    }
    const normalized = rawValue.trim();
    if (normalized.length === 0) {
      throw InvalidEdificioFieldException.becauseValueIsEmpty(field);
    }
    if (normalized.length < EDIFICIO_CONSTRAINTS.NOMBRE_PARQUEADERO_MIN_LENGTH) {
      throw InvalidEdificioFieldException.becauseLengthIsTooShort(
        field,
        EDIFICIO_CONSTRAINTS.NOMBRE_PARQUEADERO_MIN_LENGTH
      );
    }
    if (normalized.length > EDIFICIO_CONSTRAINTS.NOMBRE_PARQUEADERO_MAX_LENGTH) {
      throw InvalidEdificioFieldException.becauseLengthIsTooLong(
        field,
        EDIFICIO_CONSTRAINTS.NOMBRE_PARQUEADERO_MAX_LENGTH
      );
    }
    this.value = normalized;
    Object.freeze(this);
  }

  toString() {
    return this.value;
  }
}

module.exports = { EdificioNombreParqueadero };
