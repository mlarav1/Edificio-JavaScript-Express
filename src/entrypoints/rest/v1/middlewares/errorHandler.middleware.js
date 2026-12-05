'use strict';

const { DomainException } = require('../../../../../domain/exceptions/DomainException');
const {
  EdificioAlreadyExistsException,
  EdificioNotFoundException,
} = require('../../../../../domain/exceptions/EdificioExceptions');
const {
  UserAlreadyExistsException,
  UserNotFoundException,
  InvalidCredentialsException,
} = require('../../../../../domain/exceptions/UserExceptions');
const {
  PersistenceException,
} = require('../../../../../adapters/out/persistence/sql/mysql/exceptions/PersistenceException');
const { ApiErrorResponse } = require('../dto/response/RestResponses');
const { logger } = require('../../../../../common/utils/logger.util');

function notFoundMiddleware(req, res) {
  return res
    .status(404)
    .json(
      new ApiErrorResponse(
        404,
        `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
        req.originalUrl
      )
    );
}

function errorHandlerMiddleware(err, req, res, _next) {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res
      .status(400)
      .json(new ApiErrorResponse(400, 'El cuerpo JSON enviado no es valido.', req.originalUrl));
  }

  if (err instanceof UserNotFoundException || err instanceof EdificioNotFoundException) {
    return res.status(404).json(new ApiErrorResponse(404, err.message, req.originalUrl));
  }

  if (err instanceof UserAlreadyExistsException || err instanceof EdificioAlreadyExistsException) {
    return res.status(409).json(new ApiErrorResponse(409, err.message, req.originalUrl));
  }

  if (err instanceof InvalidCredentialsException) {
    return res.status(401).json(new ApiErrorResponse(401, err.message, req.originalUrl));
  }

  if (err instanceof DomainException) {
    return res.status(400).json(new ApiErrorResponse(400, err.message, req.originalUrl));
  }

  if (err instanceof PersistenceException) {
    logger.error('[ErrorHandler] Error de persistencia:', err.cause || err.message);
    return res
      .status(500)
      .json(new ApiErrorResponse(500, 'Error de persistencia en base de datos.', req.originalUrl));
  }

  logger.error('[ErrorHandler] Error inesperado:', err);
  return res
    .status(500)
    .json(new ApiErrorResponse(500, 'Error interno del servidor.', req.originalUrl));
}

module.exports = {
  notFoundMiddleware,
  errorHandlerMiddleware,
};
