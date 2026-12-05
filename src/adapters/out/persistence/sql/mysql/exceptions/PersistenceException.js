'use strict';

class PersistenceException extends Error {
  constructor(message, cause = null) {
    super(message);
    this.name = 'PersistenceException';
    this.cause = cause;
  }

  static becauseOperationFailed(operation, cause) {
    return new PersistenceException(
      `Error de persistencia durante la operacion '${operation}'.`,
      cause
    );
  }
}

module.exports = { PersistenceException };
