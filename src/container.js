'use strict';

const { EdificioMySqlAdapter } = require('./adapters/out/persistence/sql/mysql/adapters/EdificioMySqlAdapter');
const { UserMySqlAdapter } = require('./adapters/out/persistence/sql/mysql/adapters/UserMySqlAdapter');
const { BcryptPasswordHasherAdapter } = require('./adapters/out/security/BcryptPasswordHasherAdapter');
const { JwtTokenAdapter } = require('./adapters/out/security/JwtTokenAdapter');

const { CreateEdificioService } = require('./application/services/edificio/CreateEdificioService');
const { UpdateEdificioService } = require('./application/services/edificio/UpdateEdificioService');
const { GetEdificioByIdService } = require('./application/services/edificio/GetEdificioByIdService');
const { GetAllEdificiosService } = require('./application/services/edificio/GetAllEdificiosService');
const { DeleteEdificioService } = require('./application/services/edificio/DeleteEdificioService');

const { CreateUserService } = require('./application/services/user/CreateUserService');
const { UpdateUserService } = require('./application/services/user/UpdateUserService');
const { GetUserByIdService } = require('./application/services/user/GetUserByIdService');
const { GetAllUsersService } = require('./application/services/user/GetAllUsersService');
const { DeleteUserService } = require('./application/services/user/DeleteUserService');

const { LoginService } = require('./application/services/auth/LoginService');

const { HealthController } = require('./entrypoints/rest/v1/controllers/HealthController');
const { AuthController } = require('./entrypoints/rest/v1/controllers/AuthController');
const { UserController } = require('./entrypoints/rest/v1/controllers/UserController');
const { EdificioController } = require('./entrypoints/rest/v1/controllers/EdificioController');

/**
 * Raiz de composicion (Inyeccion de Dependencias) para Arquitectura Hexagonal.
 * Permite inyectar adaptadores reales (MySQL) o adaptadores en memoria para pruebas.
 */
function buildContainer({
  pool = null,
  userAdapter = null,
  edificioAdapter = null,
  passwordHasherPort = null,
  tokenProviderPort = null,
} = {}) {
  const resolvedPasswordHasher = passwordHasherPort || new BcryptPasswordHasherAdapter();
  const resolvedTokenProvider = tokenProviderPort || new JwtTokenAdapter();
  const resolvedUserAdapter = userAdapter || new UserMySqlAdapter(pool);
  const resolvedEdificioAdapter = edificioAdapter || new EdificioMySqlAdapter(pool);

  // Casos de uso de Usuario
  const createUserUseCase = new CreateUserService({
    saveUserPort: resolvedUserAdapter,
    getUserByIdPort: resolvedUserAdapter,
    getUserByEmailPort: resolvedUserAdapter,
    passwordHasherPort: resolvedPasswordHasher,
  });
  const updateUserUseCase = new UpdateUserService({
    updateUserPort: resolvedUserAdapter,
    getUserByIdPort: resolvedUserAdapter,
    getUserByEmailPort: resolvedUserAdapter,
    passwordHasherPort: resolvedPasswordHasher,
  });
  const getUserByIdUseCase = new GetUserByIdService({ getUserByIdPort: resolvedUserAdapter });
  const getAllUsersUseCase = new GetAllUsersService({ getAllUsersPort: resolvedUserAdapter });
  const deleteUserUseCase = new DeleteUserService({
    deleteUserPort: resolvedUserAdapter,
    getUserByIdPort: resolvedUserAdapter,
  });

  // Caso de uso de Login
  const loginUseCase = new LoginService({
    getUserByEmailPort: resolvedUserAdapter,
    passwordHasherPort: resolvedPasswordHasher,
    tokenProviderPort: resolvedTokenProvider,
  });

  // Casos de uso de Edificio
  const createEdificioUseCase = new CreateEdificioService({
    saveEdificioPort: resolvedEdificioAdapter,
    getEdificioByIdPort: resolvedEdificioAdapter,
    getEdificioByNombreAndCiudadPort: resolvedEdificioAdapter,
  });
  const updateEdificioUseCase = new UpdateEdificioService({
    updateEdificioPort: resolvedEdificioAdapter,
    getEdificioByIdPort: resolvedEdificioAdapter,
    getEdificioByNombreAndCiudadPort: resolvedEdificioAdapter,
  });
  const getEdificioByIdUseCase = new GetEdificioByIdService({
    getEdificioByIdPort: resolvedEdificioAdapter,
  });
  const getAllEdificiosUseCase = new GetAllEdificiosService({
    getAllEdificiosPort: resolvedEdificioAdapter,
  });
  const deleteEdificioUseCase = new DeleteEdificioService({
    deleteEdificioPort: resolvedEdificioAdapter,
    getEdificioByIdPort: resolvedEdificioAdapter,
  });

  // Controladores REST v1
  const healthController = new HealthController();
  const authController = new AuthController({ loginUseCase, createUserUseCase });
  const userController = new UserController({
    createUserUseCase,
    updateUserUseCase,
    deleteUserUseCase,
    getUserByIdUseCase,
    getAllUsersUseCase,
  });
  const edificioController = new EdificioController({
    createEdificioUseCase,
    updateEdificioUseCase,
    deleteEdificioUseCase,
    getEdificioByIdUseCase,
    getAllEdificiosUseCase,
  });

  return {
    passwordHasherPort: resolvedPasswordHasher,
    tokenProviderPort: resolvedTokenProvider,
    healthController,
    authController,
    userController,
    edificioController,
  };
}

module.exports = { buildContainer };
