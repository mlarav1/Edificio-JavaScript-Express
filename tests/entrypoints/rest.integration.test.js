'use strict';

process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const { buildContainer } = require('../../src/container');
const { createApp } = require('../../src/app');
const { BcryptPasswordHasherAdapter } = require('../../src/adapters/out/security/BcryptPasswordHasherAdapter');
const { JwtTokenAdapter } = require('../../src/adapters/out/security/JwtTokenAdapter');
const { UserModel } = require('../../src/domain/models/UserModel');
const { UserId, UserName, UserEmail, UserPassword } = require('../../src/domain/value-objects/user');
const { UserRole, UserStatus } = require('../../src/domain/constants/user.constants');

function buildTestEnvironment() {
  const usersMap = new Map();
  const edificiosMap = new Map();

  const userAdapter = {
    async save(user) {
      usersMap.set(user.id.value, user);
      return user;
    },
    async update(user) {
      usersMap.set(user.id.value, user);
      return user;
    },
    async getById(idVo) {
      return usersMap.get(idVo.value) || null;
    },
    async getByEmail(emailVo) {
      for (const u of usersMap.values()) {
        if (u.email.value === emailVo.value) return u;
      }
      return null;
    },
    async getAll() {
      return Array.from(usersMap.values());
    },
    async delete(idVo) {
      usersMap.delete(idVo.value);
    },
  };

  const edificioAdapter = {
    async save(ed) {
      edificiosMap.set(ed.id.value, ed);
      return ed;
    },
    async update(ed) {
      edificiosMap.set(ed.id.value, ed);
      return ed;
    },
    async getById(idVo) {
      return edificiosMap.get(idVo.value) || null;
    },
    async getByNombreAndCiudad(nombreVo, ubicacionVo) {
      for (const e of edificiosMap.values()) {
        if (
          e.nombre.value.toLowerCase() === nombreVo.value.toLowerCase() &&
          e.ubicacion.ciudad.toLowerCase() === ubicacionVo.ciudad.toLowerCase()
        ) {
          return e;
        }
      }
      return null;
    },
    async getAll() {
      return Array.from(edificiosMap.values());
    },
    async delete(idVo) {
      edificiosMap.delete(idVo.value);
    },
  };

  const passwordHasherPort = new BcryptPasswordHasherAdapter(4); // costo rapido para test
  const tokenProviderPort = new JwtTokenAdapter({
    secret: 'test-jwt-secret-key-with-at-least-32-characters!!',
    expirationSeconds: 1800,
  });

  const container = buildContainer({
    userAdapter,
    edificioAdapter,
    passwordHasherPort,
    tokenProviderPort,
  });

  const app = createApp(container);
  return { app, usersMap, passwordHasherPort };
}

test('Endpoints de salud y documentacion Swagger OpenAPI responden correctamente', async () => {
  const { app } = buildTestEnvironment();

  const healthRes = await request(app).get('/health');
  assert.equal(healthRes.status, 200);
  assert.equal(healthRes.body.status, 'UP');

  const docsJsonRes = await request(app).get('/api/v1/docs.json');
  assert.equal(docsJsonRes.status, 200);
  assert.equal(docsJsonRes.body.openapi, '3.0.3');
  assert.ok(docsJsonRes.body.paths['/api/v1/edificios']);
});

test('Flujo completo E2E: Login JWT, CRUD de Usuarios, CRUDL de Edificios y control de permisos RBAC', async () => {
  const { app, usersMap, passwordHasherPort } = buildTestEnvironment();

  // Sembrar un ADMIN de prueba en memoria
  const adminHash = await passwordHasherPort.hash('ClaveAdminTest123!');
  usersMap.set(
    'admin-test-1',
    new UserModel({
      id: new UserId('admin-test-1'),
      name: new UserName('Admin Pruebas'),
      email: new UserEmail('admin.test@ejemplo.com'),
      password: UserPassword.fromHash(adminHash),
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
    })
  );

  // 1. Intento de crear usuario ADMIN sin autenticacion debe rechazarse con 403
  const forbiddenAdminCreate = await request(app).post('/api/v1/users').send({
    name: 'Intruso',
    email: 'intruso@ejemplo.com',
    password: 'IntrusoPassword123',
    role: 'ADMIN',
  });
  assert.equal(forbiddenAdminCreate.status, 403);

  // 2. Registro publico de un usuario comun (MEMBER)
  const registerMember = await request(app).post('/api/v1/auth/register').send({
    id: 'member-1',
    name: 'Maria Usuario',
    email: 'maria@ejemplo.com',
    password: 'MariaPassword123!',
  });
  assert.equal(registerMember.status, 201);
  assert.equal(registerMember.body.role, 'MEMBER');
  assert.equal('password' in registerMember.body, false);

  // 3. Login como ADMIN y como MEMBER
  const adminLogin = await request(app).post('/api/v1/auth/login').send({
    email: 'admin.test@ejemplo.com',
    password: 'ClaveAdminTest123!',
  });
  assert.equal(adminLogin.status, 200);
  const adminToken = adminLogin.body.accessToken;
  assert.ok(adminToken);

  const memberLogin = await request(app).post('/api/v1/auth/login').send({
    email: 'maria@ejemplo.com',
    password: 'MariaPassword123!',
  });
  assert.equal(memberLogin.status, 200);
  const memberToken = memberLogin.body.accessToken;

  // 4. Operacion rechazada por falta de permisos: MEMBER intenta listar usuarios -> 403
  const memberListUsers = await request(app)
    .get('/api/v1/users')
    .set('Authorization', `Bearer ${memberToken}`);
  assert.equal(memberListUsers.status, 403);

  // 5. ADMIN gestiona CRUD completo de usuarios
  const adminListUsers = await request(app)
    .get('/api/v1/users')
    .set('Authorization', `Bearer ${adminToken}`);
  assert.equal(adminListUsers.status, 200);
  assert.equal(adminListUsers.body.length, 2);

  const adminUpdateMember = await request(app)
    .put('/api/v1/users/member-1')
    .set('Authorization', `Bearer ${adminToken}`)
    .send({
      name: 'Maria Usuario Editada',
      email: 'maria@ejemplo.com',
      role: 'MEMBER',
      status: 'ACTIVE',
    });
  assert.equal(adminUpdateMember.status, 200);
  assert.equal(adminUpdateMember.body.name, 'Maria Usuario Editada');

  // 6. Peticion sin JWT a ruta protegida de Edificios -> 401
  const unauthEdificios = await request(app).get('/api/v1/edificios');
  assert.equal(unauthEdificios.status, 401);

  // 7. Operacion permitida a MEMBER: crear, consultar y actualizar un Edificio
  const edificioPayload = {
    id: 'edf-001',
    nombre: 'Torre Empresarial Bocagrande',
    metrosCuadrados: 4500.5,
    altura: 60.0,
    numPisos: 20,
    numApartamentos: 40,
    numOficinas: 10,
    nombreParqueadero: 'Parqueadero Subterraneo Norte',
    numPiscinas: 2,
    pais: 'Colombia',
    departamento: 'Bolivar',
    ciudad: 'Cartagena',
    tieneAscensor: true,
    valorAdministracion: 580000.0,
    tieneZonaSocial: true,
  };

  const createEdificioRes = await request(app)
    .post('/api/v1/edificios')
    .set('Authorization', `Bearer ${memberToken}`)
    .send(edificioPayload);
  assert.equal(createEdificioRes.status, 201);
  assert.equal(createEdificioRes.body.totalUnidades, 50);
  assert.equal(createEdificioRes.body.alturaPorPiso, 3);

  const getEdificioRes = await request(app)
    .get('/api/v1/edificios/edf-001')
    .set('Authorization', `Bearer ${memberToken}`);
  assert.equal(getEdificioRes.status, 200);
  assert.equal(getEdificioRes.body.nombre, 'Torre Empresarial Bocagrande');

  const updateEdificioRes = await request(app)
    .put('/api/v1/edificios/edf-001')
    .set('Authorization', `Bearer ${memberToken}`)
    .send({
      ...edificioPayload,
      nombre: 'Torre Empresarial Bocagrande II',
      valorAdministracion: 620000.0,
    });
  assert.equal(updateEdificioRes.status, 200);
  assert.equal(updateEdificioRes.body.valorAdministracion, 620000);

  // 8. Regla de negocio: rechazar edificio sin unidades -> 400
  const invalidEdificioRes = await request(app)
    .post('/api/v1/edificios')
    .set('Authorization', `Bearer ${memberToken}`)
    .send({
      ...edificioPayload,
      id: 'edf-invalid',
      nombre: 'Edificio Vacio',
      numApartamentos: 0,
      numOficinas: 0,
    });
  assert.equal(invalidEdificioRes.status, 400);

  // 9. Operacion rechazada por falta de permisos: MEMBER intenta eliminar Edificio -> 403
  const memberDeleteEdificio = await request(app)
    .delete('/api/v1/edificios/edf-001')
    .set('Authorization', `Bearer ${memberToken}`);
  assert.equal(memberDeleteEdificio.status, 403);

  // 10. ADMIN elimina Edificio y Usuario -> 204
  const adminDeleteEdificio = await request(app)
    .delete('/api/v1/edificios/edf-001')
    .set('Authorization', `Bearer ${adminToken}`);
  assert.equal(adminDeleteEdificio.status, 204);

  const adminDeleteUser = await request(app)
    .delete('/api/v1/users/member-1')
    .set('Authorization', `Bearer ${adminToken}`);
  assert.equal(adminDeleteUser.status, 204);
});
