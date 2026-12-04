'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { UserModel } = require('../../src/domain/models/UserModel');
const { UserRole, UserStatus } = require('../../src/domain/constants/user.constants');
const { UserId, UserName, UserEmail, UserPassword } = require('../../src/domain/value-objects/user');
const {
  InvalidUserEmailException,
  InvalidUserPasswordException,
  InvalidUserRoleException,
} = require('../../src/domain/exceptions/UserExceptions');

test('UserModel crea usuario valido, normaliza email y soporta activar/desactivar', () => {
  const user = UserModel.create({
    id: new UserId('usr-001'),
    name: new UserName('Miguel Lara'),
    email: new UserEmail('  Miguel.Lara@Unicartagena.edu.co '),
    password: UserPassword.fromHash('$2a$12$hashedpasswordvalue'),
    role: 'admin',
  });

  assert.equal(user.email.value, 'miguel.lara@unicartagena.edu.co');
  assert.equal(user.role, UserRole.ADMIN);
  assert.equal(user.status, UserStatus.ACTIVE);
  assert.equal(user.isActive(), true);

  const deactivated = user.deactivate();
  assert.equal(deactivated.status, UserStatus.INACTIVE);
  assert.equal(deactivated.isActive(), false);
});

test('Value Objects y UserModel rechazan email, password corta y rol invalido', () => {
  assert.throws(() => new UserEmail('correo-invalido'), InvalidUserEmailException);
  assert.throws(() => UserPassword.validatePlainText('1234567'), InvalidUserPasswordException);
  assert.throws(
    () =>
      UserModel.create({
        id: new UserId('usr-002'),
        name: new UserName('Usuario Prueba'),
        email: new UserEmail('user@example.com'),
        password: UserPassword.fromHash('$2a$12$hash'),
        role: 'SUPERUSER',
      }),
    InvalidUserRoleException
  );
});
