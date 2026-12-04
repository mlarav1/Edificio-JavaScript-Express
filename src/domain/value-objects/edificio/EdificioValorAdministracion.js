'use strict';

const { EDIFICIO_CONSTRAINTS } = require('../../constants/edificio.constants');
const { InvalidEdificioFieldException } = require('../../exceptions/EdificioExceptions');
const { roundToTwoDecimals } = require('../../../common/formatters/number.formatter');

class EdificioValorAdministracion {
  constructor(rawValue) {
    const field = 'valorAdministracion';
    const num = Number(rawValue);
    if (rawValue === undefined || rawValue === null || rawValue === '' || Number.isNaN(num)) {
      throw InvalidEdificioFieldException.becauseValueMustNotBeNegative(field);
    }
    if (num < EDIFICIO_CONSTRAINTS.VALOR_ADMINISTRACION_MIN) {
      throw InvalidEdificioFieldException.becauseValueMustNotBeNegative(field);
    }
    if (num > EDIFICIO_CONSTRAINTS.VALOR_ADMINISTRACION_MAX) {
      throw InvalidEdificioFieldException.becauseValueExceedsMaximum(
        field,
        EDIFICIO_CONSTRAINTS.VALOR_ADMINISTRACION_MAX
      );
    }
    this.value = roundToTwoDecimals(num);
    Object.freeze(this);
  }

  toString() {
    return this.value.toFixed(2);
  }
}

module.exports = { EdificioValorAdministracion };
