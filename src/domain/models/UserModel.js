'use strict';

const { UserRole, UserStatus } = require('../constants/user.constants');
const {
  InvalidUserRoleException,
  InvalidUserStatusException,
} = require('../exceptions/UserExceptions');

class UserModel {
  constructor({ id, name, email, password, role, status, createdAt = null, updatedAt = null }) {
    const normalizedRole = UserModel.parseRole(role);
    const normalizedStatus = UserModel.parseStatus(status);

    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = normalizedRole;
    this.status = normalizedStatus;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;

    Object.freeze(this);
  }

  static parseRole(rawRole) {
    if (!rawRole || typeof rawRole !== 'string') {
      throw InvalidUserRoleException.becauseValueIsInvalid(String(rawRole));
    }
    const candidate = rawRole.trim().toUpperCase();
    if (!Object.values(UserRole).includes(candidate)) {
      throw InvalidUserRoleException.becauseValueIsInvalid(rawRole);
    }
    return candidate;
  }

  static parseStatus(rawStatus) {
    if (!rawStatus || typeof rawStatus !== 'string') {
      throw InvalidUserStatusException.becauseValueIsInvalid(String(rawStatus));
    }
    const candidate = rawStatus.trim().toUpperCase();
    if (!Object.values(UserStatus).includes(candidate)) {
      throw InvalidUserStatusException.becauseValueIsInvalid(rawStatus);
    }
    return candidate;
  }

  static create({ id, name, email, password, role, status = UserStatus.ACTIVE }) {
    return new UserModel({
      id,
      name,
      email,
      password,
      role,
      status,
    });
  }

  isActive() {
    return this.status === UserStatus.ACTIVE;
  }

  activate() {
    return new UserModel({
      id: this.id,
      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role,
      status: UserStatus.ACTIVE,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    });
  }

  deactivate() {
    return new UserModel({
      id: this.id,
      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role,
      status: UserStatus.INACTIVE,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    });
  }
}

module.exports = { UserModel };
