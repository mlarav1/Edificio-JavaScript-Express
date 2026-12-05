'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { buildMySqlPoolConfig, resolveSslOptions } = require('../../src/adapters/out/persistence/sql/mysql/config/mysql.config');
const { EdificioMySqlAdapter } = require('../../src/adapters/out/persistence/sql/mysql/adapters/EdificioMySqlAdapter');
const { UserMySqlAdapter } = require('../../src/adapters/out/persistence/sql/mysql/adapters/UserMySqlAdapter');
const { EdificioMySqlMapper } = require('../../src/adapters/out/persistence/sql/mysql/mappers/EdificioMySqlMapper');
const { UserMySqlMapper } = require('../../src/adapters/out/persistence/sql/mysql/mappers/UserMySqlMapper');
require('../../src/server');

test('Configuracion MySQL soporta URI de Aiven con ssl-mode=REQUIRED y modo DISABLED local', () => {
  const originalUrl = process.env.DATABASE_URL;
  try {
    process.env.DATABASE_URL =
      'mysql://avnadmin:secret123@mysql-aiven-test.aivencloud.com:21456/defaultdb?ssl-mode=REQUIRED';
    const config = buildMySqlPoolConfig();
    assert.equal(config.host, 'mysql-aiven-test.aivencloud.com');
    assert.equal(config.port, 21456);
    assert.equal(config.user, 'avnadmin');
    assert.equal(config.password, 'secret123');
    assert.equal(config.database, 'defaultdb');
    assert.deepEqual(config.ssl, { rejectUnauthorized: false });
  } finally {
    if (originalUrl === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = originalUrl;
  }

  assert.equal(resolveSslOptions('DISABLED', ''), undefined);
});

test('Mappers y Adaptadores MySQL transforman filas SQL a modelos de dominio', async () => {
  const edificioModel = EdificioMySqlMapper.fromRowToModel({
    id: 'edf-sql-1',
    nombre: 'Edificio Caribe',
    metros_cuadrados: '2500.00',
    altura: '30.00',
    num_pisos: 10,
    num_apartamentos: 20,
    num_oficinas: 0,
    nombre_parqueadero: 'Parqueadero Caribe',
    num_piscinas: 1,
    pais: 'Colombia',
    departamento: 'Bolivar',
    ciudad: 'Cartagena',
    tiene_ascensor: 1,
    valor_administracion: '350000.00',
    tiene_zona_social: 1,
    created_at: '2026-12-04T12:00:00Z',
    updated_at: '2026-12-04T12:00:00Z',
  });
  assert.equal(edificioModel.totalUnidades(), 20);
  assert.equal(edificioModel.tieneAscensor, true);

  const userModel = UserMySqlMapper.fromRowToModel({
    id: 'usr-sql-1',
    name: 'Usuario SQL',
    email: 'sql@ejemplo.com',
    password: '$2a$12$hashedvalue',
    role: 'ADMIN',
    status: 'ACTIVE',
  });
  assert.equal(userModel.role, 'ADMIN');

  const fakePool = {
    async execute() {
      return [[]];
    },
  };
  const edAdapter = new EdificioMySqlAdapter(fakePool);
  const usrAdapter = new UserMySqlAdapter(fakePool);
  assert.deepEqual(await edAdapter.getAll(), []);
  assert.deepEqual(await usrAdapter.getAll(), []);
});
