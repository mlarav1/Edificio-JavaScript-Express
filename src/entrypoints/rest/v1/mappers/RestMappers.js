'use strict';

const {
  CreateEdificioCommand,
  UpdateEdificioCommand,
  DeleteEdificioCommand,
} = require('../../../../../application/dto/command/EdificioCommands');
const {
  CreateUserCommand,
  UpdateUserCommand,
  DeleteUserCommand,
  LoginCommand,
} = require('../../../../../application/dto/command/UserCommands');
const {
  GetEdificioByIdQuery,
  ListEdificiosQuery,
  GetUserByIdQuery,
  ListUsersQuery,
} = require('../../../../../application/dto/queries/ApplicationQueries');
const {
  CreateEdificioRestRequest,
  UpdateEdificioRestRequest,
  CreateUserRestRequest,
  UpdateUserRestRequest,
  LoginRestRequest,
} = require('../dto/request/RestRequests');
const {
  EdificioRestResponse,
  UserRestResponse,
  LoginRestResponse,
} = require('../dto/response/RestResponses');

const EdificioRestMapper = {
  toCreateCommand(rawBody) {
    const reqDto = new CreateEdificioRestRequest(rawBody);
    return new CreateEdificioCommand(reqDto);
  },

  toUpdateCommand(id, rawBody) {
    const reqDto = new UpdateEdificioRestRequest(rawBody);
    return new UpdateEdificioCommand({ id, ...reqDto });
  },

  toGetByIdQuery(id) {
    return new GetEdificioByIdQuery({ id });
  },

  toListQuery(rawQuery = {}) {
    return new ListEdificiosQuery({ ciudad: rawQuery.ciudad });
  },

  toDeleteCommand(id) {
    return new DeleteEdificioCommand({ id });
  },

  toResponse(appResponse) {
    return new EdificioRestResponse(appResponse);
  },

  toResponseList(list) {
    return list.map((item) => new EdificioRestResponse(item));
  },
};

const UserRestMapper = {
  toCreateCommand(rawBody, forcedRole = undefined) {
    const reqDto = new CreateUserRestRequest(rawBody);
    return new CreateUserCommand({
      ...reqDto,
      role: forcedRole ?? reqDto.role,
    });
  },

  toUpdateCommand(id, rawBody) {
    const reqDto = new UpdateUserRestRequest(rawBody);
    return new UpdateUserCommand({ id, ...reqDto });
  },

  toGetByIdQuery(id) {
    return new GetUserByIdQuery({ id });
  },

  toListQuery(rawQuery = {}) {
    return new ListUsersQuery({ role: rawQuery.role });
  },

  toDeleteCommand(id) {
    return new DeleteUserCommand({ id });
  },

  toResponse(appResponse) {
    return new UserRestResponse(appResponse);
  },

  toResponseList(list) {
    return list.map((item) => new UserRestResponse(item));
  },
};

const AuthRestMapper = {
  toLoginCommand(rawBody) {
    const reqDto = new LoginRestRequest(rawBody);
    return new LoginCommand(reqDto);
  },

  toResponse(authAppResponse) {
    return new LoginRestResponse(authAppResponse);
  },
};

module.exports = {
  EdificioRestMapper,
  UserRestMapper,
  AuthRestMapper,
};
