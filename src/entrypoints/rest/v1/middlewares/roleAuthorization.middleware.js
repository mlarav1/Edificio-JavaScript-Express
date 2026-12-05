'use strict';

const { ApiErrorResponse } = require('../dto/response/RestResponses');

/**
 * Middleware de autorizacion basada en roles (RBAC).
 * Verifica que el usuario autenticado en el JWT posea uno de los roles permitidos.
 * @param {...string} allowedRoles
 */
function requireRoles(...allowedRoles) {
  const normalizedAllowed = allowedRoles.map((r) => r.toUpperCase());

  return function roleAuthorizationMiddleware(req, res, next) {
    if (!req.user || !req.user.role) {
      return res
        .status(401)
        .json(new ApiErrorResponse(401, 'Usuario no autenticado.', req.originalUrl));
    }

    const userRole = String(req.user.role).toUpperCase();
    if (!normalizedAllowed.includes(userRole)) {
      return res
        .status(403)
        .json(
          new ApiErrorResponse(
            403,
            `Acceso denegado. Se requiere uno de los siguientes roles: ${normalizedAllowed.join(', ')}. Tu rol actual es: ${userRole}.`,
            req.originalUrl
          )
        );
    }

    return next();
  };
}

module.exports = {
  requireRoles,
};
