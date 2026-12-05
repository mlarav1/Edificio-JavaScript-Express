'use strict';

const { UserModel } = require('../../domain/models/UserModel');
const { UserRole, UserStatus } = require('../../domain/constants/user.constants');
const { UserId, UserName, UserEmail, UserPassword } = require('../../domain/value-objects/user');
const {
  UserApplicationResponse,
  AuthTokenApplicationResponse,
} = require('../dto/response/ApplicationResponses');
const { resolveIdOrGenerate } = require('../../common/helpers/id.helper');

const UserApplicationMapper = {
  fromCreateCommandToModel(command, passwordHash) {
    return UserModel.create({
      id: new UserId(resolveIdOrGenerate(command.id)),
      name: new UserName(command.name),
      email: new UserEmail(command.email),
      password: UserPassword.fromHash(passwordHash),
      role: command.role || UserRole.MEMBER,
      status: command.status || UserStatus.ACTIVE,
    });
  },

  fromUpdateCommandToModel(command, passwordToUse, currentModel) {
    return new UserModel({
      id: new UserId(command.id),
      name: new UserName(command.name),
      email: new UserEmail(command.email),
      password: passwordToUse,
      role: command.role ?? currentModel.role,
      status: command.status ?? currentModel.status,
      createdAt: currentModel.createdAt,
    });
  },

  toUserId(queryOrCommand) {
    return new UserId(queryOrCommand.id);
  },

  toResponse(userModel) {
    return new UserApplicationResponse({
      id: userModel.id.value,
      name: userModel.name.value,
      email: userModel.email.value,
      role: userModel.role,
      status: userModel.status,
      createdAt: userModel.createdAt,
      updatedAt: userModel.updatedAt,
    });
  },

  toResponseList(users) {
    return users.map((user) => UserApplicationMapper.toResponse(user));
  },

  toAuthTokenResponse({ accessToken, tokenType = 'Bearer', expiresIn, userModel }) {
    return new AuthTokenApplicationResponse({
      accessToken,
      tokenType,
      expiresIn,
      user: UserApplicationMapper.toResponse(userModel),
    });
  },
};

module.exports = { UserApplicationMapper };
