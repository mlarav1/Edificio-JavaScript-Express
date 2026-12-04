'use strict';

const { DomainException } = require('./DomainException');

class InvalidUserIdException extends DomainException {
  static becauseValueIsEmpty() {
    return new InvalidUserIdException('El identificador del usuario no puede estar vacio.');
  }

  static becauseLengthIsTooLong(maxLength) {
    return new InvalidUserIdException(
      `El identificador del usuario no puede superar ${maxLength} caracteres.`
    );
  }
}

class InvalidUserNameException extends DomainException {
  static becauseValueIsEmpty() {
    return new InvalidUserNameException('El nombre del usuario no puede estar vacio.');
  }

  static becauseLengthIsTooShort(minimumLength) {
    return new InvalidUserNameException(
      `El nombre del usuario debe tener al menos ${minimumLength} caracteres.`
    );
  }

  static becauseLengthIsTooLong(maximumLength) {
    return new InvalidUserNameException(
      `El nombre del usuario no puede superar ${maximumLength} caracteres.`
    );
  }
}

class InvalidUserEmailException extends DomainException {
  static becauseValueIsEmpty() {
    return new InvalidUserEmailException('El correo del usuario no puede estar vacio.');
  }

  static becauseFormatIsInvalid(email) {
    return new InvalidUserEmailException(`El formato del correo no es valido: '${email}'.`);
  }
}

class InvalidUserPasswordException extends DomainException {
  static becauseValueIsEmpty() {
    return new InvalidUserPasswordException('La contrasena del usuario no puede estar vacia.');
  }

  static becauseLengthIsTooShort(minimumLength) {
    return new InvalidUserPasswordException(
      `La contrasena del usuario debe tener al menos ${minimumLength} caracteres.`
    );
  }
}

class InvalidUserRoleException extends DomainException {
  static becauseValueIsInvalid(role) {
    return new InvalidUserRoleException(
      `El rol de usuario '${role}' no es valido. Valores permitidos: ADMIN, MEMBER, REVIEWER.`
    );
  }
}

class InvalidUserStatusException extends DomainException {
  static becauseValueIsInvalid(status) {
    return new InvalidUserStatusException(
      `El estado de usuario '${status}' no es valido. Valores permitidos: ACTIVE, INACTIVE, PENDING, BLOCKED.`
    );
  }
}

class UserAlreadyExistsException extends DomainException {
  static becauseEmailAlreadyExists(email) {
    return new UserAlreadyExistsException(`Ya existe un usuario con el correo '${email}'.`);
  }
}

class UserNotFoundException extends DomainException {
  static becauseIdWasNotFound(userId) {
    return new UserNotFoundException(`No se encontro el usuario con id '${userId}'.`);
  }
}

class InvalidCredentialsException extends DomainException {
  static becauseCredentialsAreInvalid() {
    return new InvalidCredentialsException('Correo o contrasena incorrectos.');
  }

  static becauseUserIsNotActive() {
    return new InvalidCredentialsException(
      'Tu cuenta no esta activa. Contacta al administrador.'
    );
  }
}

module.exports = {
  InvalidUserIdException,
  InvalidUserNameException,
  InvalidUserEmailException,
  InvalidUserPasswordException,
  InvalidUserRoleException,
  InvalidUserStatusException,
  UserAlreadyExistsException,
  UserNotFoundException,
  InvalidCredentialsException,
};
