'use strict';

class CreateEdificioCommand {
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
    pais,
    departamento,
    ciudad,
    tieneAscensor,
    valorAdministracion,
    tieneZonaSocial,
  }) {
    this.id = id;
    this.nombre = nombre;
    this.metrosCuadrados = metrosCuadrados;
    this.altura = altura;
    this.numPisos = numPisos;
    this.numApartamentos = numApartamentos;
    this.numOficinas = numOficinas;
    this.nombreParqueadero = nombreParqueadero;
    this.numPiscinas = numPiscinas;
    this.pais = pais;
    this.departamento = departamento;
    this.ciudad = ciudad;
    this.tieneAscensor = tieneAscensor;
    this.valorAdministracion = valorAdministracion;
    this.tieneZonaSocial = tieneZonaSocial;
    Object.freeze(this);
  }
}

class UpdateEdificioCommand {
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
    pais,
    departamento,
    ciudad,
    tieneAscensor,
    valorAdministracion,
    tieneZonaSocial,
  }) {
    this.id = id;
    this.nombre = nombre;
    this.metrosCuadrados = metrosCuadrados;
    this.altura = altura;
    this.numPisos = numPisos;
    this.numApartamentos = numApartamentos;
    this.numOficinas = numOficinas;
    this.nombreParqueadero = nombreParqueadero;
    this.numPiscinas = numPiscinas;
    this.pais = pais;
    this.departamento = departamento;
    this.ciudad = ciudad;
    this.tieneAscensor = tieneAscensor;
    this.valorAdministracion = valorAdministracion;
    this.tieneZonaSocial = tieneZonaSocial;
    Object.freeze(this);
  }
}

class DeleteEdificioCommand {
  constructor({ id }) {
    this.id = id;
    Object.freeze(this);
  }
}

module.exports = {
  CreateEdificioCommand,
  UpdateEdificioCommand,
  DeleteEdificioCommand,
};
