'use strict';

class CreateUserCommand {
  constructor({ id, name, email, password, role, status }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
    this.status = status;
    Object.freeze(this);
  }
}

class UpdateUserCommand {
  constructor({ id, name, email, password, role, status }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
    this.status = status;
    Object.freeze(this);
  }
}

class DeleteUserCommand {
  constructor({ id }) {
    this.id = id;
    Object.freeze(this);
  }
}

class LoginCommand {
  constructor({ email, password }) {
    this.email = email;
    this.password = password;
    Object.freeze(this);
  }
}

module.exports = {
  CreateUserCommand,
  UpdateUserCommand,
  DeleteUserCommand,
  LoginCommand,
};
