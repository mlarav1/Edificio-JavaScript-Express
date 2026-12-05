'use strict';

const { ApiErrorResponse } = require('../dto/response/RestResponses');

function extractBearerToken(req) {
  const authHeader = req.headers?.authorization || req.headers?.Authorization;
  if (!authHeader || typeof authHeader !== 'string') {
    return null;
  }
  const [scheme, token] = authHeader.trim().split(/\s+/);
  if (!scheme || scheme.toLowerCase() !== 'bearer' || !token) {
    return null;
  }
  return token;
}

/**
 * Middleware que exige y valida el JWT en el encabezado Authorization: Bearer <token>.
 */
function authenticateJwt(tokenProviderPort) {
  return function jwtAuthMiddleware(req, res, next) {
    const token = extractBearerToken(req);
    if (!token) {
      return res
        .status(401)
        .json(
          new ApiErrorResponse(
            401,
            'Autenticacion requerida. Envia el encabezado Authorization: Bearer <token>.',
            req.originalUrl
          )
        );
    }

    try {
      req.user = tokenProviderPort.verify(token);
      return next();
    } catch {
      return res
        .status(401)
        .json(
          new ApiErrorResponse(
            401,
            'Token JWT invalido o expirado. Inicia sesion nuevamente.',
            req.originalUrl
          )
        );
    }
  };
}

/**
 * Middleware opcional: si se envia un Bearer token valido adjunta req.user; si no hay token continua.
 * Si el token enviado es invalido responde 401.
 */
function optionalAuthenticateJwt(tokenProviderPort) {
  return function optionalJwtMiddleware(req, res, next) {
    const token = extractBearerToken(req);
    if (!token) {
      req.user = null;
      return next();
    }
    try {
      req.user = tokenProviderPort.verify(token);
      return next();
    } catch {
      return res
        .status(401)
        .json(
          new ApiErrorResponse(
            401,
            'Token JWT invalido o expirado.',
            req.originalUrl
          )
        );
    }
  };
}

module.exports = {
  authenticateJwt,
  optionalAuthenticateJwt,
};
