'use strict';

const { GetAllUsersUseCase } = require('../../ports/in/user/UserUseCases');
const { UserApplicationMapper } = require('../../mappers/UserApplicationMapper');

class GetAllUsersService extends GetAllUsersUseCase {
  constructor({ getAllUsersPort }) {
    super();
    this.getAllUsersPort = getAllUsersPort;
  }

  async execute(query = {}) {
    const users = await this.getAllUsersPort.getAll();
    const filtered =
      query && typeof query.role === 'string' && query.role.trim().length > 0
        ? users.filter((u) => u.role === query.role.trim().toUpperCase())
        : users;
    return UserApplicationMapper.toResponseList(filtered);
  }
}

module.exports = { GetAllUsersService };
