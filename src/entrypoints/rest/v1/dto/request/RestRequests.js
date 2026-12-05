'use strict';

class CreateEdificioRestRequest {
  constructor(body = {}) {
    this.id = body.id;
    this.nombre = body.nombre;
    this.metrosCuadrados = body.metrosCuadrados;
    this.altura = body.altura;
    this.numPisos = body.numPisos;
    this.numApartamentos = body.numApartamentos;
    this.numOficinas = body.numOficinas;
    this.nombreParqueadero = body.nombreParqueadero;
    this.numPiscinas = body.numPiscinas;
    this.pais = body.pais;
    this.departamento = body.departamento;
    this.ciudad = body.ciudad;
    this.tieneAscensor = body.tieneAscensor;
    this.valorAdministracion = body.valorAdministracion;
    this.tieneZonaSocial = body.tieneZonaSocial;
    Object.freeze(this);
  }
}

class UpdateEdificioRestRequest {
  constructor(body = {}) {
    this.nombre = body.nombre;
    this.metrosCuadrados = body.metrosCuadrados;
    this.altura = body.altura;
    this.numPisos = body.numPisos;
    this.numApartamentos = body.numApartamentos;
    this.numOficinas = body.numOficinas;
    this.nombreParqueadero = body.nombreParqueadero;
    this.numPiscinas = body.numPiscinas;
    this.pais = body.pais;
    this.departamento = body.departamento;
    this.ciudad = body.ciudad;
    this.tieneAscensor = body.tieneAscensor;
    this.valorAdministracion = body.valorAdministracion;
    this.tieneZonaSocial = body.tieneZonaSocial;
    Object.freeze(this);
  }
}

class CreateUserRestRequest {
  constructor(body = {}) {
    this.id = body.id;
    this.name = body.name;
    this.email = body.email;
    this.password = body.password;
    this.role = body.role;
    this.status = body.status;
    Object.freeze(this);
  }
}

class UpdateUserRestRequest {
  constructor(body = {}) {
    this.name = body.name;
    this.email = body.email;
    this.password = body.password;
    this.role = body.role;
    this.status = body.status;
    Object.freeze(this);
  }
}

class LoginRestRequest {
  constructor(body = {}) {
    this.email = body.email;
    this.password = body.password;
    Object.freeze(this);
  }
}

module.exports = {
  CreateEdificioRestRequest,
  UpdateEdificioRestRequest,
  CreateUserRestRequest,
  UpdateUserRestRequest,
  LoginRestRequest,
};
