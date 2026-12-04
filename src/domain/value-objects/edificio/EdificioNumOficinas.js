'use strict';

const { EDIFICIO_CONSTRAINTS } = require('../../constants/edificio.constants');
const { InvalidEdificioFieldException } = require('../../exceptions/EdificioExceptions');

class EdificioNumOficinas {
  constructor(rawValue) {
    const field = 'numOficinas';
    const num = Number(rawValue);
    if (rawValue === undefined || rawValue === null || rawValue === '' || Number.isNaN(num)) {
      throw InvalidEdificioFieldException.becauseValueMustNotBeNegative(field);
    }
    if (!Number.isInteger(num)) {
      throw InvalidEdificioFieldException.becauseValueMustBeInteger(field);
    }
    if (num < EDIFICIO_CONSTRAINTS.NUM_OFICINAS_MIN) {
      throw InvalidEdificioFieldException.becauseValueMustNotBeNegative(field);
    }
    if (num > EDIFICIO_CONSTRAINTS.NUM_OFICINAS_MAX) {
      throw InvalidEdificioFieldException.becauseValueExceedsMaximum(
        field,
        EDIFICIO_CONSTRAINTS.NUM_OFICINAS_MAX
      );
    }
    this.value = num;
    Object.freeze(this);
  }

  toString() {
    return String(this.value);
  }
}

module.exports = { EdificioNumOficinas };
