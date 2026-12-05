'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { CreateEdificioService } = require('../../src/application/services/edificio/CreateEdificioService');
const { UpdateEdificioService } = require('../../src/application/services/edificio/UpdateEdificioService');
const { GetEdificioByIdService } = require('../../src/application/services/edificio/GetEdificioByIdService');
const { GetAllEdificiosService } = require('../../src/application/services/edificio/GetAllEdificiosService');
const { DeleteEdificioService } = require('../../src/application/services/edificio/DeleteEdificioService');
const { CreateUserService } = require('../../src/application/services/user/CreateUserService');
const { LoginService } = require('../../src/application/services/auth/LoginService');
const { CreateEdificioCommand, UpdateEdificioCommand, DeleteEdificioCommand } = require('../../src/application/dto/command/EdificioCommands');
const { CreateUserCommand, LoginCommand } = require('../../src/application/dto/command/UserCommands');
const { GetEdificioByIdQuery } = require('../../src/application/dto/queries/ApplicationQueries');
const {
  EdificioAlreadyExistsException,
  EdificioNotFoundException,
} = require('../../src/domain/exceptions/EdificioExceptions');
const {
  UserAlreadyExistsException,
  InvalidCredentialsException,
} = require('../../src/domain/exceptions/UserExceptions');

function createInMemoryEdificioRepo() {
  const store = new Map();
  return {
    async save(model) {
      store.set(model.id.value, model);
      return model;
    },
    async update(model) {
      store.set(model.id.value, model);
      return model;
    },
    async getById(edificioId) {
      return store.get(edificioId.value) || null;
    },
    async getByNombreAndCiudad(nombreVo, ubicacionVo) {
      for (const item of store.values()) {
        if (
          item.nombre.value.toLowerCase() === nombreVo.value.toLowerCase() &&
          item.ubicacion.ciudad.toLowerCase() === ubicacionVo.ciudad.toLowerCase()
        ) {
          return item;
        }
      }
      return null;
    },
    async getAll() {
      return Array.from(store.values());
    },
    async delete(edificioId) {
      store.delete(edificioId.value);
    },
  };
}

function createInMemoryUserRepo() {
  const store = new Map();
  return {
    async save(model) {
      store.set(model.id.value, model);
      return model;
    },
    async update(model) {
      store.set(model.id.value, model);
      return model;
    },
    async getById(userId) {
      return store.get(userId.value) || null;
    },
    async getByEmail(emailVo) {
      for (const item of store.values()) {
        if (item.email.value === emailVo.value) {
          return item;
        }
      }
      return null;
    },
    async getAll() {
      return Array.from(store.values());
    },
    async delete(userId) {
      store.delete(userId.value);
    },
  };
}

const fakeHasher = {
  async hash(plain) {
    return `hashed:${plain}`;
  },
  async verify(plain, hash) {
    return hash === `hashed:${plain}`;
  },
};

const fakeTokenProvider = {
  generate(user) {
    return `jwt-for-${user.id.value}-${user.role}`;
  },
  expirationSeconds() {
    return 3600;
  },
};

test('CRUDL completo de Edificio en servicios de aplicacion y validacion de unicidad por ciudad', async () => {
  const repo = createInMemoryEdificioRepo();
  const createService = new CreateEdificioService({
    saveEdificioPort: repo,
    getEdificioByIdPort: repo,
    getEdificioByNombreAndCiudadPort: repo,
  });
  const updateService = new UpdateEdificioService({
    updateEdificioPort: repo,
    getEdificioByIdPort: repo,
    getEdificioByNombreAndCiudadPort: repo,
  });
  const getByIdService = new GetEdificioByIdService({ getEdificioByIdPort: repo });
  const getAllService = new GetAllEdificiosService({ getAllEdificiosPort: repo });
  const deleteService = new DeleteEdificioService({
    deleteEdificioPort: repo,
    getEdificioByIdPort: repo,
  });

  const payload = {
    id: 'edf-100',
    nombre: 'Edificio Mirador del Mar',
    metrosCuadrados: 3200,
    altura: 48,
    numPisos: 16,
    numApartamentos: 32,
    numOficinas: 4,
    nombreParqueadero: 'Parqueadero Bahia',
    numPiscinas: 1,
    pais: 'Colombia',
    departamento: 'Bolivar',
    ciudad: 'Cartagena',
    tieneAscensor: true,
    valorAdministracion: 450000,
    tieneZonaSocial: true,
  };

  const created = await createService.execute(new CreateEdificioCommand(payload));
  assert.equal(created.id, 'edf-100');
  assert.equal(created.totalUnidades, 36);

  await assert.rejects(
    () => createService.execute(new CreateEdificioCommand({ ...payload, id: 'edf-101' })),
    EdificioAlreadyExistsException
  );

  const updated = await updateService.execute(
    new UpdateEdificioCommand({ ...payload, nombre: 'Edificio Mirador del Mar II', numPiscinas: 2 })
  );
  assert.equal(updated.nombre, 'Edificio Mirador del Mar II');
  assert.equal(updated.numPiscinas, 2);

  const list = await getAllService.execute();
  assert.equal(list.length, 1);

  const fetched = await getByIdService.execute(new GetEdificioByIdQuery({ id: 'edf-100' }));
  assert.equal(fetched.nombre, 'Edificio Mirador del Mar II');

  await deleteService.execute(new DeleteEdificioCommand({ id: 'edf-100' }));
  await assert.rejects(
    () => getByIdService.execute(new GetEdificioByIdQuery({ id: 'edf-100' })),
    EdificioNotFoundException
  );
});

test('Creacion de Usuario sin exponer password y LoginService con emision de JWT', async () => {
  const userRepo = createInMemoryUserRepo();
  const createUser = new CreateUserService({
    saveUserPort: userRepo,
    getUserByIdPort: userRepo,
    getUserByEmailPort: userRepo,
    passwordHasherPort: fakeHasher,
  });
  const loginService = new LoginService({
    getUserByEmailPort: userRepo,
    passwordHasherPort: fakeHasher,
    tokenProviderPort: fakeTokenProvider,
  });

  const created = await createUser.execute(
    new CreateUserCommand({
      id: 'usr-100',
      name: 'Carlos Perez',
      email: 'carlos@example.com',
      password: 'PasswordSegura123',
      role: 'MEMBER',
    })
  );

  assert.equal(created.id, 'usr-100');
  assert.equal('password' in created, false);

  await assert.rejects(
    () =>
      createUser.execute(
        new CreateUserCommand({
          id: 'usr-101',
          name: 'Otro',
          email: 'carlos@example.com',
          password: 'PasswordSegura123',
          role: 'MEMBER',
        })
      ),
    UserAlreadyExistsException
  );

  const auth = await loginService.execute(
    new LoginCommand({ email: 'carlos@example.com', password: 'PasswordSegura123' })
  );
  assert.equal(auth.accessToken, 'jwt-for-usr-100-MEMBER');
  assert.equal(auth.tokenType, 'Bearer');

  await assert.rejects(
    () =>
      loginService.execute(new LoginCommand({ email: 'carlos@example.com', password: 'WrongPass123' })),
    InvalidCredentialsException
  );
});
