'use strict';

const { UserRestMapper } = require('../mappers/RestMappers');
const { ApiErrorResponse } = require('../dto/response/RestResponses');
const { UserRole } = require('../../../../../domain/constants/user.constants');

class UserController {
  constructor({
    createUserUseCase,
    updateUserUseCase,
    deleteUserUseCase,
    getUserByIdUseCase,
    getAllUsersUseCase,
  }) {
    this.createUserUseCase = createUserUseCase;
    this.updateUserUseCase = updateUserUseCase;
    this.deleteUserUseCase = deleteUserUseCase;
    this.getUserByIdUseCase = getUserByIdUseCase;
    this.getAllUsersUseCase = getAllUsersUseCase;
  }

  async create(req, res) {
    const requestedRole = String(req.body?.role || UserRole.MEMBER)
      .trim()
      .toUpperCase();

    // Solo un usuario autenticado con rol ADMIN puede crear otro usuario ADMIN
    if (requestedRole === UserRole.ADMIN && req.user?.role !== UserRole.ADMIN) {
      return res
        .status(403)
        .json(
          new ApiErrorResponse(
            403,
            'Acceso denegado. Solo un administrador autenticado puede registrar usuarios con rol ADMIN.',
            req.originalUrl
          )
        );
    }

    const command = UserRestMapper.toCreateCommand(req.body);
    const created = await this.createUserUseCase.execute(command);
    return res.status(201).json(UserRestMapper.toResponse(created));
  }

  async getAll(req, res) {
    const query = UserRestMapper.toListQuery(req.query);
    const users = await this.getAllUsersUseCase.execute(query);
    return res.status(200).json(UserRestMapper.toResponseList(users));
  }

  async getById(req, res) {
    const query = UserRestMapper.toGetByIdQuery(req.params.id);
    const user = await this.getUserByIdUseCase.execute(query);
    return res.status(200).json(UserRestMapper.toResponse(user));
  }

  async update(req, res) {
    const command = UserRestMapper.toUpdateCommand(req.params.id, req.body);
    const updated = await this.updateUserUseCase.execute(command);
    return res.status(200).json(UserRestMapper.toResponse(updated));
  }

  async delete(req, res) {
    const command = UserRestMapper.toDeleteCommand(req.params.id);
    await this.deleteUserUseCase.execute(command);
    return res.status(204).send();
  }
}

module.exports = { UserController };
