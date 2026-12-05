'use strict';

const { EdificioModel } = require('../../../../../../domain/models/EdificioModel');
const {
  EdificioId,
  EdificioNombre,
  EdificioMetrosCuadrados,
  EdificioAltura,
  EdificioNumPisos,
  EdificioNumApartamentos,
  EdificioNumOficinas,
  EdificioNombreParqueadero,
  EdificioNumPiscinas,
  EdificioUbicacion,
  EdificioValorAdministracion,
} = require('../../../../../../domain/value-objects/edificio');
const { EdificioSqlWriteRequestDto } = require('../dto/request/SqlWriteRequestDtos');
const { EdificioSqlRowResponseDto } = require('../dto/response/SqlRowResponseDtos');
const { toIsoStringOrNull } = require('../../../../../../common/formatters/date.formatter');

const EdificioMySqlMapper = {
  toWriteDto(edificioModel) {
    return new EdificioSqlWriteRequestDto({
      id: edificioModel.id.value,
      nombre: edificioModel.nombre.value,
      metrosCuadrados: edificioModel.metrosCuadrados.value,
      altura: edificioModel.altura.value,
      numPisos: edificioModel.numPisos.value,
      numApartamentos: edificioModel.numApartamentos.value,
      numOficinas: edificioModel.numOficinas.value,
      nombreParqueadero: edificioModel.nombreParqueadero.value,
      numPiscinas: edificioModel.numPiscinas.value,
      pais: edificioModel.ubicacion.pais,
      departamento: edificioModel.ubicacion.departamento,
      ciudad: edificioModel.ubicacion.ciudad,
      tieneAscensor: edificioModel.tieneAscensor,
      valorAdministracion: edificioModel.valorAdministracion.value,
      tieneZonaSocial: edificioModel.tieneZonaSocial,
    });
  },

  fromRowToModel(rawRow) {
    const dto = new EdificioSqlRowResponseDto(rawRow);
    return EdificioModel.create({
      id: new EdificioId(dto.id),
      nombre: new EdificioNombre(dto.nombre),
      metrosCuadrados: new EdificioMetrosCuadrados(dto.metros_cuadrados),
      altura: new EdificioAltura(dto.altura),
      numPisos: new EdificioNumPisos(dto.num_pisos),
      numApartamentos: new EdificioNumApartamentos(dto.num_apartamentos),
      numOficinas: new EdificioNumOficinas(dto.num_oficinas),
      nombreParqueadero: new EdificioNombreParqueadero(dto.nombre_parqueadero),
      numPiscinas: new EdificioNumPiscinas(dto.num_piscinas),
      ubicacion: new EdificioUbicacion(dto.pais, dto.departamento, dto.ciudad),
      tieneAscensor: dto.tiene_ascensor,
      valorAdministracion: new EdificioValorAdministracion(dto.valor_administracion),
      tieneZonaSocial: dto.tiene_zona_social,
      createdAt: toIsoStringOrNull(dto.created_at),
      updatedAt: toIsoStringOrNull(dto.updated_at),
    });
  },

  fromRowsToModelList(rows) {
    return rows.map((row) => EdificioMySqlMapper.fromRowToModel(row));
  },
};

module.exports = { EdificioMySqlMapper };
