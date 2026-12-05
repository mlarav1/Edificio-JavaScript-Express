'use strict';

const express = require('express');
const { asyncHandler } = require('../../../../../common/helpers/asyncHandler.helper');
const { authenticateJwt, optionalAuthenticateJwt } = require('../middlewares/jwtAuth.middleware');
const { requireRoles } = require('../middlewares/roleAuthorization.middleware');
const { UserRole } = require('../../../../../domain/constants/user.constants');

function buildV1Router({ authController, userController, edificioController, tokenProviderPort }) {
  const router = express.Router();
  const requireAuth = authenticateJwt(tokenProviderPort);
  const optionalAuth = optionalAuthenticateJwt(tokenProviderPort);

  // Autenticacion y registro publico
  router.post('/auth/login', asyncHandler((req, res) => authController.login(req, res)));
  router.post('/auth/register', asyncHandler((req, res) => authController.register(req, res)));

  // CRUD de Usuarios con control de permisos por rol
  router.post('/users', optionalAuth, asyncHandler((req, res) => userController.create(req, res)));
  router.get(
    '/users',
    requireAuth,
    requireRoles(UserRole.ADMIN, UserRole.REVIEWER),
    asyncHandler((req, res) => userController.getAll(req, res))
  );
  router.get(
    '/users/:id',
    requireAuth,
    requireRoles(UserRole.ADMIN, UserRole.REVIEWER),
    asyncHandler((req, res) => userController.getById(req, res))
  );
  router.put(
    '/users/:id',
    requireAuth,
    requireRoles(UserRole.ADMIN),
    asyncHandler((req, res) => userController.update(req, res))
  );
  router.delete(
    '/users/:id',
    requireAuth,
    requireRoles(UserRole.ADMIN),
    asyncHandler((req, res) => userController.delete(req, res))
  );

  // CRUDL de Edificios con control de permisos por rol
  router.get(
    '/edificios',
    requireAuth,
    requireRoles(UserRole.ADMIN, UserRole.MEMBER, UserRole.REVIEWER),
    asyncHandler((req, res) => edificioController.getAll(req, res))
  );
  router.get(
    '/edificios/:id',
    requireAuth,
    requireRoles(UserRole.ADMIN, UserRole.MEMBER, UserRole.REVIEWER),
    asyncHandler((req, res) => edificioController.getById(req, res))
  );
  router.post(
    '/edificios',
    requireAuth,
    requireRoles(UserRole.ADMIN, UserRole.MEMBER),
    asyncHandler((req, res) => edificioController.create(req, res))
  );
  router.put(
    '/edificios/:id',
    requireAuth,
    requireRoles(UserRole.ADMIN, UserRole.MEMBER),
    asyncHandler((req, res) => edificioController.update(req, res))
  );
  router.delete(
    '/edificios/:id',
    requireAuth,
    requireRoles(UserRole.ADMIN),
    asyncHandler((req, res) => edificioController.delete(req, res))
  );

  return router;
}

module.exports = { buildV1Router };
