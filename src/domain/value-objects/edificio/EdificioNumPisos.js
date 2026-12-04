'use strict';

const { EDIFICIO_CONSTRAINTS } = require('../../constants/edificio.constants');
const { InvalidEdificioFieldException } = require('../../exceptions/EdificioExceptions');

class EdificioNumPisos {
  constructor(rawValue) {
    const field = 'numPisos';
    const num = Number(rawValue);
    if (rawValue === undefined || rawValue === null || rawValue === '' || Number.isNaN(num)) {
      throw InvalidEdificioFieldException.becauseValueMustBePositive(field);
    }
    if (!Number.isInteger(num)) {
      throw InvalidEdificioFieldException.becauseValueMustBeInteger(field);
    }
    if (num < EDIFICIO_CONSTRAINTS.NUM_PISOS_MIN) {
      throw InvalidEdificioFieldException.becauseValueMustBePositive(field);
    }
    if (num > EDIFICIO_CONSTRAINTS.NUM_PISOS_MAX) {
      throw InvalidEdificioFieldException.becauseValueExceedsMaximum(
        field,
        EDIFICIO_CONSTRAINTS.NUM_PISOS_MAX
      );
    }
    this.value = num;
    Object.freeze(this);
  }

  toString() {
    return String(this.value);
  }
}

module.exports = { EdificioNumPisos };
