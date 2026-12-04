'use strict';

const { EDIFICIO_CONSTRAINTS } = require('../constants/edificio.constants');
const { InvalidEdificioFieldException } = require('../exceptions/EdificioExceptions');
const { roundToTwoDecimals } = require('../../common/formatters/number.formatter');

class EdificioModel {
  constructor({
    id,
    nombre,
    metrosCuadrados,
    altura,
    numPisos,
    numApartamentos,
    numOficinas,
    nombreParqueadero,
    numPiscinas,
    ubicacion,
    tieneAscensor,
    valorAdministracion,
    tieneZonaSocial,
    createdAt = null,
    updatedAt = null,
  }) {
    if (typeof tieneAscensor !== 'boolean') {
      throw InvalidEdificioFieldException.becauseValueMustBeBoolean('tieneAscensor');
    }
    if (typeof tieneZonaSocial !== 'boolean') {
      throw InvalidEdificioFieldException.becauseValueMustBeBoolean('tieneZonaSocial');
    }

    EdificioModel.#ensureHasUnits(numApartamentos, numOficinas);
    EdificioModel.#ensureHeightIsConsistent(altura, numPisos);

    this.id = id;
    this.nombre = nombre;
    this.metrosCuadrados = metrosCuadrados;
    this.altura = altura;
    this.numPisos = numPisos;
    this.numApartamentos = numApartamentos;
    this.numOficinas = numOficinas;
    this.nombreParqueadero = nombreParqueadero;
    this.numPiscinas = numPiscinas;
    this.ubicacion = ubicacion;
    this.tieneAscensor = tieneAscensor;
    this.valorAdministracion = valorAdministracion;
    this.tieneZonaSocial = tieneZonaSocial;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;

    Object.freeze(this);
  }

  static create(props) {
    return new EdificioModel(props);
  }

  totalUnidades() {
    return this.numApartamentos.value + this.numOficinas.value;
  }

  alturaPorPiso() {
    return roundToTwoDecimals(this.altura.value / this.numPisos.value);
  }

  static #ensureHasUnits(numApartamentos, numOficinas) {
    if (numApartamentos.value + numOficinas.value === 0) {
      throw InvalidEdificioFieldException.becauseBuildingHasNoUnits();
    }
  }

  static #ensureHeightIsConsistent(altura, numPisos) {
    if (altura.value / numPisos.value < EDIFICIO_CONSTRAINTS.MIN_HEIGHT_PER_FLOOR) {
      throw InvalidEdificioFieldException.becauseHeightIsInconsistentWithFloors(
        EDIFICIO_CONSTRAINTS.MIN_HEIGHT_PER_FLOOR
      );
    }
  }
}

module.exports = { EdificioModel };
