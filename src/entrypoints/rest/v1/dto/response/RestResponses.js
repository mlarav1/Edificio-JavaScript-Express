'use strict';

class EdificioRestResponse {
  constructor(appResponse) {
    this.id = appResponse.id;
    this.nombre = appResponse.nombre;
    this.metrosCuadrados = appResponse.metrosCuadrados;
    this.altura = appResponse.altura;
    this.numPisos = appResponse.numPisos;
    this.numApartamentos = appResponse.numApartamentos;
    this.numOficinas = appResponse.numOficinas;
    this.nombreParqueadero = appResponse.nombreParqueadero;
    this.numPiscinas = appResponse.numPiscinas;
    this.pais = appResponse.pais;
    this.departamento = appResponse.departamento;
    this.ciudad = appResponse.ciudad;
    this.tieneAscensor = appResponse.tieneAscensor;
    this.valorAdministracion = appResponse.valorAdministracion;
    this.tieneZonaSocial = appResponse.tieneZonaSocial;
    this.totalUnidades = appResponse.totalUnidades;
    this.alturaPorPiso = appResponse.alturaPorPiso;
    if (appResponse.createdAt) this.createdAt = appResponse.createdAt;
    if (appResponse.updatedAt) this.updatedAt = appResponse.updatedAt;
    Object.freeze(this);
  }
}

class UserRestResponse {
  constructor(appResponse) {
    this.id = appResponse.id;
    this.name = appResponse.name;
    this.email = appResponse.email;
    this.role = appResponse.role;
    this.status = appResponse.status;
    if (appResponse.createdAt) this.createdAt = appResponse.createdAt;
    if (appResponse.updatedAt) this.updatedAt = appResponse.updatedAt;
    Object.freeze(this);
  }
}

class LoginRestResponse {
  constructor(authAppResponse) {
    this.accessToken = authAppResponse.accessToken;
    this.tokenType = authAppResponse.tokenType;
    this.expiresIn = authAppResponse.expiresIn;
    this.user = new UserRestResponse(authAppResponse.user);
    Object.freeze(this);
  }
}

class ApiErrorResponse {
  constructor(status, message, path = undefined) {
    this.status = status;
    this.message = message;
    this.timestamp = new Date().toISOString();
    if (path) this.path = path;
    Object.freeze(this);
  }
}

class HealthRestResponse {
  constructor({ status = 'UP', name = 'edificio-javascript-express', version = '1.0.0' } = {}) {
    this.status = status;
    this.name = name;
    this.version = version;
    this.timestamp = new Date().toISOString();
    Object.freeze(this);
  }
}

module.exports = {
  EdificioRestResponse,
  UserRestResponse,
  LoginRestResponse,
  ApiErrorResponse,
  HealthRestResponse,
};
