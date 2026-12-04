'use strict';

const { EDIFICIO_CONSTRAINTS } = require('../../constants/edificio.constants');
const { InvalidEdificioFieldException } = require('../../exceptions/EdificioExceptions');

class EdificioUbicacion {
  constructor(pais, departamento, ciudad) {
    this.pais = EdificioUbicacion.#normalize('pais', pais);
    this.departamento = EdificioUbicacion.#normalize('departamento', departamento);
    this.ciudad = EdificioUbicacion.#normalize('ciudad', ciudad);
    Object.freeze(this);
  }

  static #normalize(field, rawValue) {
    if (rawValue === undefined || rawValue === null || typeof rawValue !== 'string') {
      throw InvalidEdificioFieldException.becauseValueIsEmpty(field);
    }
    const normalized = rawValue.trim();
    if (normalized.length === 0) {
      throw InvalidEdificioFieldException.becauseValueIsEmpty(field);
    }
    if (normalized.length < EDIFICIO_CONSTRAINTS.UBICACION_MIN_LENGTH) {
      throw InvalidEdificioFieldException.becauseLengthIsTooShort(
        field,
        EDIFICIO_CONSTRAINTS.UBICACION_MIN_LENGTH
      );
    }
    if (normalized.length > EDIFICIO_CONSTRAINTS.UBICACION_MAX_LENGTH) {
      throw InvalidEdificioFieldException.becauseLengthIsTooLong(
        field,
        EDIFICIO_CONSTRAINTS.UBICACION_MAX_LENGTH
      );
    }
    return normalized;
  }

  toString() {
    return `${this.ciudad}, ${this.departamento}, ${this.pais}`;
  }
}

module.exports = { EdificioUbicacion };
