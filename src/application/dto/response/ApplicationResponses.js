'use strict';

class EdificioApplicationResponse {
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
    totalUnidades,
    alturaPorPiso,
    createdAt,
    updatedAt,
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
    this.totalUnidades = totalUnidades;
    this.alturaPorPiso = alturaPorPiso;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    Object.freeze(this);
  }
}

class UserApplicationResponse {
  constructor({ id, name, email, role, status, createdAt, updatedAt }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role;
    this.status = status;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    Object.freeze(this);
  }
}

class AuthTokenApplicationResponse {
  constructor({ accessToken, tokenType, expiresIn, user }) {
    this.accessToken = accessToken;
    this.tokenType = tokenType;
    this.expiresIn = expiresIn;
    this.user = user;
    Object.freeze(this);
  }
}

module.exports = {
  EdificioApplicationResponse,
  UserApplicationResponse,
  AuthTokenApplicationResponse,
};
