'use strict';

const { UserMySqlMapper } = require('../mappers/UserMySqlMapper');
const { PersistenceException } = require('../exceptions/PersistenceException');
const { UserNotFoundException } = require('../../../../../../domain/exceptions/UserExceptions');

const COLUMNS = 'id, name, email, password, role, status, created_at, updated_at';

class UserMySqlAdapter {
  constructor(pool) {
    this.pool = pool;
  }

  async save(userModel) {
    const dto = UserMySqlMapper.toWriteDto(userModel);
    try {
      await this.pool.execute(
        `INSERT INTO users (id, name, email, password, role, status, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [dto.id, dto.name, dto.email, dto.password, dto.role, dto.status]
      );
    } catch (error) {
      throw PersistenceException.becauseOperationFailed('saveUser', error);
    }

    const saved = await this.getById(userModel.id);
    if (!saved) {
      throw UserNotFoundException.becauseIdWasNotFound(userModel.id.value);
    }
    return saved;
  }

  async update(userModel) {
    const dto = UserMySqlMapper.toWriteDto(userModel);
    try {
      await this.pool.execute(
        `UPDATE users
         SET name = ?, email = ?, password = ?, role = ?, status = ?, updated_at = NOW()
         WHERE id = ?`,
        [dto.name, dto.email, dto.password, dto.role, dto.status, dto.id]
      );
    } catch (error) {
      throw PersistenceException.becauseOperationFailed('updateUser', error);
    }

    const updated = await this.getById(userModel.id);
    if (!updated) {
      throw UserNotFoundException.becauseIdWasNotFound(userModel.id.value);
    }
    return updated;
  }

  async getById(userId) {
    try {
      const [rows] = await this.pool.execute(
        `SELECT ${COLUMNS} FROM users WHERE id = ? LIMIT 1`,
        [userId.value]
      );
      if (!rows || rows.length === 0) {
        return null;
      }
      return UserMySqlMapper.fromRowToModel(rows[0]);
    } catch (error) {
      throw PersistenceException.becauseOperationFailed('getUserById', error);
    }
  }

  async getByEmail(userEmail) {
    try {
      const [rows] = await this.pool.execute(
        `SELECT ${COLUMNS} FROM users WHERE email = ? LIMIT 1`,
        [userEmail.value]
      );
      if (!rows || rows.length === 0) {
        return null;
      }
      return UserMySqlMapper.fromRowToModel(rows[0]);
    } catch (error) {
      throw PersistenceException.becauseOperationFailed('getUserByEmail', error);
    }
  }

  async getAll() {
    try {
      const [rows] = await this.pool.execute(`SELECT ${COLUMNS} FROM users ORDER BY name ASC`);
      return UserMySqlMapper.fromRowsToModelList(rows || []);
    } catch (error) {
      throw PersistenceException.becauseOperationFailed('getAllUsers', error);
    }
  }

  async delete(userId) {
    try {
      await this.pool.execute('DELETE FROM users WHERE id = ?', [userId.value]);
    } catch (error) {
      throw PersistenceException.becauseOperationFailed('deleteUser', error);
    }
  }
}

module.exports = { UserMySqlAdapter };
