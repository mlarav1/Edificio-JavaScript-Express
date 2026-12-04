'use strict';

const { EDIFICIO_CONSTRAINTS } = require('../../constants/edificio.constants');
const { InvalidEdificioFieldException } = require('../../exceptions/EdificioExceptions');

class EdificioNumPiscinas {
  constructor(rawValue) {
    const field = 'numPiscinas';
    const num = Number(rawValue);
    if (rawValue === undefined || rawValue === null || rawValue === '' || Number.isNaN(num)) {
      throw InvalidEdificioFieldException.becauseValueMustNotBeNegative(field);
    }
    if (!Number.isInteger(num)) {
      throw InvalidEdificioFieldException.becauseValueMustBeInteger(field);
    }
    if (num < EDIFICIO_CONSTRAINTS.NUM_PISCINAS_MIN) {
      throw InvalidEdificioFieldException.becauseValueMustNotBeNegative(field);
    }
    if (num > EDIFICIO_CONSTRAINTS.NUM_PISCINAS_MAX) {
      throw InvalidEdificioFieldException.becauseValueExceedsMaximum(
        field,
        EDIFICIO_CONSTRAINTS.NUM_PISCINAS_MAX
      );
    }
    this.value = num;
    Object.freeze(this);
  }

  toString() {
    return String(this.value);
  }
}

module.exports = { EdificioNumPiscinas };
