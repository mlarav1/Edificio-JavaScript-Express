'use strict';

const { EdificioMySqlMapper } = require('../mappers/EdificioMySqlMapper');
const { PersistenceException } = require('../exceptions/PersistenceException');
const { EdificioNotFoundException } = require('../../../../../../domain/exceptions/EdificioExceptions');

const COLUMNS = `
  id, nombre, metros_cuadrados, altura, num_pisos, num_apartamentos, num_oficinas,
  nombre_parqueadero, num_piscinas, pais, departamento, ciudad,
  tiene_ascensor, valor_administracion, tiene_zona_social, created_at, updated_at
`;

class EdificioMySqlAdapter {
  constructor(pool) {
    this.pool = pool;
  }

  async save(edificioModel) {
    const dto = EdificioMySqlMapper.toWriteDto(edificioModel);
    try {
      await this.pool.execute(
        `INSERT INTO edificios (
          id, nombre, metros_cuadrados, altura, num_pisos, num_apartamentos, num_oficinas,
          nombre_parqueadero, num_piscinas, pais, departamento, ciudad,
          tiene_ascensor, valor_administracion, tiene_zona_social, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [
          dto.id,
          dto.nombre,
          dto.metrosCuadrados,
          dto.altura,
          dto.numPisos,
          dto.numApartamentos,
          dto.numOficinas,
          dto.nombreParqueadero,
          dto.numPiscinas,
          dto.pais,
          dto.departamento,
          dto.ciudad,
          dto.tieneAscensor,
          dto.valorAdministracion,
          dto.tieneZonaSocial,
        ]
      );
    } catch (error) {
      throw PersistenceException.becauseOperationFailed('saveEdificio', error);
    }

    const saved = await this.getById(edificioModel.id);
    if (!saved) {
      throw EdificioNotFoundException.becauseIdWasNotFound(edificioModel.id.value);
    }
    return saved;
  }

  async update(edificioModel) {
    const dto = EdificioMySqlMapper.toWriteDto(edificioModel);
    try {
      await this.pool.execute(
        `UPDATE edificios SET
          nombre = ?, metros_cuadrados = ?, altura = ?, num_pisos = ?,
          num_apartamentos = ?, num_oficinas = ?, nombre_parqueadero = ?, num_piscinas = ?,
          pais = ?, departamento = ?, ciudad = ?, tiene_ascensor = ?,
          valor_administracion = ?, tiene_zona_social = ?, updated_at = NOW()
        WHERE id = ?`,
        [
          dto.nombre,
          dto.metrosCuadrados,
          dto.altura,
          dto.numPisos,
          dto.numApartamentos,
          dto.numOficinas,
          dto.nombreParqueadero,
          dto.numPiscinas,
          dto.pais,
          dto.departamento,
          dto.ciudad,
          dto.tieneAscensor,
          dto.valorAdministracion,
          dto.tieneZonaSocial,
          dto.id,
        ]
      );
    } catch (error) {
      throw PersistenceException.becauseOperationFailed('updateEdificio', error);
    }

    const updated = await this.getById(edificioModel.id);
    if (!updated) {
      throw EdificioNotFoundException.becauseIdWasNotFound(edificioModel.id.value);
    }
    return updated;
  }

  async getById(edificioId) {
    try {
      const [rows] = await this.pool.execute(
        `SELECT ${COLUMNS} FROM edificios WHERE id = ? LIMIT 1`,
        [edificioId.value]
      );
      if (!rows || rows.length === 0) {
        return null;
      }
      return EdificioMySqlMapper.fromRowToModel(rows[0]);
    } catch (error) {
      throw PersistenceException.becauseOperationFailed('getEdificioById', error);
    }
  }

  async getByNombreAndCiudad(edificioNombre, edificioUbicacion) {
    try {
      const [rows] = await this.pool.execute(
        `SELECT ${COLUMNS} FROM edificios
         WHERE LOWER(nombre) = LOWER(?) AND LOWER(ciudad) = LOWER(?)
         LIMIT 1`,
        [edificioNombre.value, edificioUbicacion.ciudad]
      );
      if (!rows || rows.length === 0) {
        return null;
      }
      return EdificioMySqlMapper.fromRowToModel(rows[0]);
    } catch (error) {
      throw PersistenceException.becauseOperationFailed('getEdificioByNombreAndCiudad', error);
    }
  }

  async getAll() {
    try {
      const [rows] = await this.pool.execute(
        `SELECT ${COLUMNS} FROM edificios ORDER BY nombre ASC`
      );
      return EdificioMySqlMapper.fromRowsToModelList(rows || []);
    } catch (error) {
      throw PersistenceException.becauseOperationFailed('getAllEdificios', error);
    }
  }

  async delete(edificioId) {
    try {
      await this.pool.execute('DELETE FROM edificios WHERE id = ?', [edificioId.value]);
    } catch (error) {
      throw PersistenceException.becauseOperationFailed('deleteEdificio', error);
    }
  }
}

module.exports = { EdificioMySqlAdapter };
