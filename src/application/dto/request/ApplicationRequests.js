'use strict';

class EdificioApplicationRequest {
  constructor(payload = {}) {
    this.id = payload.id;
    this.nombre = payload.nombre;
    this.metrosCuadrados = payload.metrosCuadrados;
    this.altura = payload.altura;
    this.numPisos = payload.numPisos;
    this.numApartamentos = payload.numApartamentos;
    this.numOficinas = payload.numOficinas;
    this.nombreParqueadero = payload.nombreParqueadero;
    this.numPiscinas = payload.numPiscinas;
    this.pais = payload.pais;
    this.departamento = payload.departamento;
    this.ciudad = payload.ciudad;
    this.tieneAscensor = payload.tieneAscensor;
    this.valorAdministracion = payload.valorAdministracion;
    this.tieneZonaSocial = payload.tieneZonaSocial;
    Object.freeze(this);
  }
}

class UserApplicationRequest {
  constructor(payload = {}) {
    this.id = payload.id;
    this.name = payload.name;
    this.email = payload.email;
    this.password = payload.password;
    this.role = payload.role;
    this.status = payload.status;
    Object.freeze(this);
  }
}

class LoginApplicationRequest {
  constructor(payload = {}) {
    this.email = payload.email;
    this.password = payload.password;
    Object.freeze(this);
  }
}

module.exports = {
  EdificioApplicationRequest,
  UserApplicationRequest,
  LoginApplicationRequest,
};
