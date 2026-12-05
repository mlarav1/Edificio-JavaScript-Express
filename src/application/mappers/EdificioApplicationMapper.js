'use strict';

const { EdificioModel } = require('../../domain/models/EdificioModel');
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
} = require('../../domain/value-objects/edificio');
const { EdificioApplicationResponse } = require('../dto/response/ApplicationResponses');
const { resolveIdOrGenerate } = require('../../common/helpers/id.helper');

const EdificioApplicationMapper = {
  fromCreateCommandToModel(command) {
    return EdificioModel.create({
      id: new EdificioId(resolveIdOrGenerate(command.id)),
      nombre: new EdificioNombre(command.nombre),
      metrosCuadrados: new EdificioMetrosCuadrados(command.metrosCuadrados),
      altura: new EdificioAltura(command.altura),
      numPisos: new EdificioNumPisos(command.numPisos),
      numApartamentos: new EdificioNumApartamentos(command.numApartamentos ?? 0),
      numOficinas: new EdificioNumOficinas(command.numOficinas ?? 0),
      nombreParqueadero: new EdificioNombreParqueadero(command.nombreParqueadero),
      numPiscinas: new EdificioNumPiscinas(command.numPiscinas ?? 0),
      ubicacion: new EdificioUbicacion(command.pais, command.departamento, command.ciudad),
      tieneAscensor: Boolean(command.tieneAscensor),
      valorAdministracion: new EdificioValorAdministracion(command.valorAdministracion ?? 0),
      tieneZonaSocial: Boolean(command.tieneZonaSocial),
    });
  },

  fromUpdateCommandToModel(command) {
    return EdificioModel.create({
      id: new EdificioId(command.id),
      nombre: new EdificioNombre(command.nombre),
      metrosCuadrados: new EdificioMetrosCuadrados(command.metrosCuadrados),
      altura: new EdificioAltura(command.altura),
      numPisos: new EdificioNumPisos(command.numPisos),
      numApartamentos: new EdificioNumApartamentos(command.numApartamentos ?? 0),
      numOficinas: new EdificioNumOficinas(command.numOficinas ?? 0),
      nombreParqueadero: new EdificioNombreParqueadero(command.nombreParqueadero),
      numPiscinas: new EdificioNumPiscinas(command.numPiscinas ?? 0),
      ubicacion: new EdificioUbicacion(command.pais, command.departamento, command.ciudad),
      tieneAscensor: Boolean(command.tieneAscensor),
      valorAdministracion: new EdificioValorAdministracion(command.valorAdministracion ?? 0),
      tieneZonaSocial: Boolean(command.tieneZonaSocial),
    });
  },

  toEdificioId(queryOrCommand) {
    return new EdificioId(queryOrCommand.id);
  },

  toResponse(edificioModel) {
    return new EdificioApplicationResponse({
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
      totalUnidades: edificioModel.totalUnidades(),
      alturaPorPiso: edificioModel.alturaPorPiso(),
      createdAt: edificioModel.createdAt,
      updatedAt: edificioModel.updatedAt,
    });
  },

  toResponseList(edificios) {
    return edificios.map((item) => EdificioApplicationMapper.toResponse(item));
  },
};

module.exports = { EdificioApplicationMapper };
