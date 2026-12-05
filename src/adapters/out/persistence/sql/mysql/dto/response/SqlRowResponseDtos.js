'use strict';

class EdificioSqlRowResponseDto {
  constructor(row) {
    this.id = row.id;
    this.nombre = row.nombre;
    this.metros_cuadrados = Number(row.metros_cuadrados);
    this.altura = Number(row.altura);
    this.num_pisos = Number(row.num_pisos);
    this.num_apartamentos = Number(row.num_apartamentos);
    this.num_oficinas = Number(row.num_oficinas);
    this.nombre_parqueadero = row.nombre_parqueadero;
    this.num_piscinas = Number(row.num_piscinas);
    this.pais = row.pais;
    this.departamento = row.departamento;
    this.ciudad = row.ciudad;
    this.tiene_ascensor = Boolean(row.tiene_ascensor);
    this.valor_administracion = Number(row.valor_administracion);
    this.tiene_zona_social = Boolean(row.tiene_zona_social);
    this.created_at = row.created_at || null;
    this.updated_at = row.updated_at || null;
    Object.freeze(this);
  }
}

class UserSqlRowResponseDto {
  constructor(row) {
    this.id = row.id;
    this.name = row.name;
    this.email = row.email;
    this.password = row.password;
    this.role = row.role;
    this.status = row.status;
    this.created_at = row.created_at || null;
    this.updated_at = row.updated_at || null;
    Object.freeze(this);
  }
}

module.exports = {
  EdificioSqlRowResponseDto,
  UserSqlRowResponseDto,
};
