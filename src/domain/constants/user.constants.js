'use strict';

const UserRole = Object.freeze({
  ADMIN: 'ADMIN',
  MEMBER: 'MEMBER',
  REVIEWER: 'REVIEWER',
});

const UserStatus = Object.freeze({
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  PENDING: 'PENDING',
  BLOCKED: 'BLOCKED',
});

const USER_CONSTRAINTS = Object.freeze({
  ID_MAX_LENGTH: 36,
  NAME_MIN_LENGTH: 3,
  NAME_MAX_LENGTH: 100,
  EMAIL_MAX_LENGTH: 150,
  EMAIL_REGEX: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  PASSWORD_MIN_LENGTH: 8,
});

module.exports = {
  UserRole,
  UserStatus,
  USER_CONSTRAINTS,
};
