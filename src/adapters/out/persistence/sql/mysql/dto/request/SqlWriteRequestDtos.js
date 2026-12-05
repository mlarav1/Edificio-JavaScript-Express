'use strict';

class EdificioSqlWriteRequestDto {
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
    this.tieneAscensor = tieneAscensor ? 1 : 0;
    this.valorAdministracion = valorAdministracion;
    this.tieneZonaSocial = tieneZonaSocial ? 1 : 0;
    Object.freeze(this);
  }
}

class UserSqlWriteRequestDto {
  constructor({ id, name, email, password, role, status }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
    this.status = status;
    Object.freeze(this);
  }
}

module.exports = {
  EdificioSqlWriteRequestDto,
  UserSqlWriteRequestDto,
};
