'use strict';

const { UserModel } = require('../../../../../../domain/models/UserModel');
const {
  UserId,
  UserName,
  UserEmail,
  UserPassword,
} = require('../../../../../../domain/value-objects/user');
const { UserSqlWriteRequestDto } = require('../dto/request/SqlWriteRequestDtos');
const { UserSqlRowResponseDto } = require('../dto/response/SqlRowResponseDtos');
const { toIsoStringOrNull } = require('../../../../../../common/formatters/date.formatter');

const UserMySqlMapper = {
  toWriteDto(userModel) {
    return new UserSqlWriteRequestDto({
      id: userModel.id.value,
      name: userModel.name.value,
      email: userModel.email.value,
      password: userModel.password.value,
      role: userModel.role,
      status: userModel.status,
    });
  },

  fromRowToModel(rawRow) {
    const dto = new UserSqlRowResponseDto(rawRow);
    return new UserModel({
      id: new UserId(dto.id),
      name: new UserName(dto.name),
      email: new UserEmail(dto.email),
      password: UserPassword.fromHash(dto.password),
      role: dto.role,
      status: dto.status,
      createdAt: toIsoStringOrNull(dto.created_at),
      updatedAt: toIsoStringOrNull(dto.updated_at),
    });
  },

  fromRowsToModelList(rows) {
    return rows.map((row) => UserMySqlMapper.fromRowToModel(row));
  },
};

module.exports = { UserMySqlMapper };
