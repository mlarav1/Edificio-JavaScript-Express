'use strict';

const { EDIFICIO_CONSTRAINTS } = require('../../constants/edificio.constants');
const { InvalidEdificioFieldException } = require('../../exceptions/EdificioExceptions');
const { roundToTwoDecimals } = require('../../../common/formatters/number.formatter');

class EdificioAltura {
  constructor(rawValue) {
    const field = 'altura';
    const num = Number(rawValue);
    if (rawValue === undefined || rawValue === null || rawValue === '' || Number.isNaN(num)) {
      throw InvalidEdificioFieldException.becauseValueMustBePositive(field);
    }
    if (num <= 0) {
      throw InvalidEdificioFieldException.becauseValueMustBePositive(field);
    }
    if (num > EDIFICIO_CONSTRAINTS.ALTURA_MAX) {
      throw InvalidEdificioFieldException.becauseValueExceedsMaximum(
        field,
        EDIFICIO_CONSTRAINTS.ALTURA_MAX
      );
    }
    this.value = roundToTwoDecimals(num);
    Object.freeze(this);
  }

  toString() {
    return String(this.value);
  }
}

module.exports = { EdificioAltura };
