'use strict';

const { DomainException } = require('./DomainException');

class InvalidEdificioIdException extends DomainException {
  static becauseValueIsEmpty() {
    return new InvalidEdificioIdException('El id del edificio no puede estar vacio.');
  }

  static becauseLengthIsTooLong(maxLength) {
    return new InvalidEdificioIdException(
      `El id del edificio no puede superar ${maxLength} caracteres.`
    );
  }
}

class InvalidEdificioFieldException extends DomainException {
  static becauseValueIsEmpty(field) {
    return new InvalidEdificioFieldException(
      `El campo "${field}" del edificio no puede estar vacio.`
    );
  }

  static becauseLengthIsTooShort(field, minLength) {
    return new InvalidEdificioFieldException(
      `El campo "${field}" del edificio debe tener al menos ${minLength} caracteres.`
    );
  }

  static becauseLengthIsTooLong(field, maxLength) {
    return new InvalidEdificioFieldException(
      `El campo "${field}" del edificio no puede superar ${maxLength} caracteres.`
    );
  }

  static becauseValueMustBePositive(field) {
    return new InvalidEdificioFieldException(
      `El campo "${field}" del edificio debe ser mayor que cero.`
    );
  }

  static becauseValueMustNotBeNegative(field) {
    return new InvalidEdificioFieldException(
      `El campo "${field}" del edificio no puede ser negativo.`
    );
  }

  static becauseValueMustBeInteger(field) {
    return new InvalidEdificioFieldException(
      `El campo "${field}" del edificio debe ser un numero entero.`
    );
  }

  static becauseValueMustBeBoolean(field) {
    return new InvalidEdificioFieldException(
      `El campo "${field}" del edificio debe ser un valor booleano (true o false).`
    );
  }

  static becauseValueExceedsMaximum(field, maximum) {
    return new InvalidEdificioFieldException(
      `El campo "${field}" del edificio no puede superar ${maximum}.`
    );
  }

  static becauseBuildingHasNoUnits() {
    return new InvalidEdificioFieldException(
      'El edificio debe contar con al menos un apartamento o una oficina (numApartamentos + numOficinas > 0).'
    );
  }

  static becauseHeightIsInconsistentWithFloors(minHeightPerFloor) {
    return new InvalidEdificioFieldException(
      `La altura del edificio es inconsistente con el numero de pisos (minimo ${minHeightPerFloor.toFixed(1)} metros por piso).`
    );
  }
}

class EdificioAlreadyExistsException extends DomainException {
  static becauseNameAlreadyExistsInCity(nombre, ciudad) {
    return new EdificioAlreadyExistsException(
      `Ya existe un edificio llamado "${nombre}" en la ciudad ${ciudad}.`
    );
  }
}

class EdificioNotFoundException extends DomainException {
  static becauseIdWasNotFound(id) {
    return new EdificioNotFoundException(`No se encontro el edificio con id ${id}.`);
  }
}

module.exports = {
  InvalidEdificioIdException,
  InvalidEdificioFieldException,
  EdificioAlreadyExistsException,
  EdificioNotFoundException,
};
