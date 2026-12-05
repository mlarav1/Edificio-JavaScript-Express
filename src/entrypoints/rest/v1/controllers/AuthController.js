'use strict';

const { AuthRestMapper, UserRestMapper } = require('../mappers/RestMappers');
const { UserRole } = require('../../../../../domain/constants/user.constants');

class AuthController {
  constructor({ loginUseCase, createUserUseCase }) {
    this.loginUseCase = loginUseCase;
    this.createUserUseCase = createUserUseCase;
  }

  async login(req, res) {
    const command = AuthRestMapper.toLoginCommand(req.body);
    const result = await this.loginUseCase.execute(command);
    return res.status(200).json(AuthRestMapper.toResponse(result));
  }

  async register(req, res) {
    const command = UserRestMapper.toCreateCommand(req.body, UserRole.MEMBER);
    const created = await this.createUserUseCase.execute(command);
    return res.status(201).json(UserRestMapper.toResponse(created));
  }
}

module.exports = { AuthController };
