'use strict';

const { getEnvBoolean, getEnvString } = require('../../../../../../common/helpers/env.helper');
const { resolveIdOrGenerate } = require('../../../../../../common/helpers/id.helper');
const { logger } = require('../../../../../../common/utils/logger.util');

const CREATE_USERS_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS users (
    id          VARCHAR(36)  NOT NULL PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    email       VARCHAR(150) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    role        ENUM('ADMIN', 'MEMBER', 'REVIEWER') NOT NULL,
    status      ENUM('ACTIVE', 'INACTIVE', 'PENDING', 'BLOCKED') NOT NULL DEFAULT 'ACTIVE',
    created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
`;

const CREATE_EDIFICIOS_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS edificios (
    id                    VARCHAR(36)       NOT NULL PRIMARY KEY,
    nombre                VARCHAR(120)      NOT NULL,
    metros_cuadrados      DECIMAL(12,2)     NOT NULL,
    altura                DECIMAL(7,2)      NOT NULL,
    num_pisos             SMALLINT UNSIGNED NOT NULL,
    num_apartamentos      INT UNSIGNED      NOT NULL DEFAULT 0,
    num_oficinas          INT UNSIGNED      NOT NULL DEFAULT 0,
    nombre_parqueadero    VARCHAR(100)      NOT NULL,
    num_piscinas          SMALLINT UNSIGNED NOT NULL DEFAULT 0,
    pais                  VARCHAR(100)      NOT NULL,
    departamento          VARCHAR(100)      NOT NULL,
    ciudad                VARCHAR(100)      NOT NULL,
    tiene_ascensor        TINYINT(1)        NOT NULL DEFAULT 0,
    valor_administracion  DECIMAL(12,2)     NOT NULL DEFAULT 0.00,
    tiene_zona_social     TINYINT(1)        NOT NULL DEFAULT 0,
    created_at            DATETIME          NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at            DATETIME          NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_edificios_nombre_ciudad (nombre, ciudad)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
`;

async function initializeDatabaseSchemaAndAdminSeed(pool, passwordHasherPort) {
  const autoInit = getEnvBoolean('DB_AUTO_INIT', true);
  if (!autoInit) {
    return;
  }

  await pool.query(CREATE_USERS_TABLE_SQL);
  await pool.query(CREATE_EDIFICIOS_TABLE_SQL);
  logger.info('[SchemaInit] Tablas users y edificios verificadas en MySQL.');

  const adminEmail = getEnvString('ADMIN_SEED_EMAIL', '').toLowerCase();
  const adminPassword = getEnvString('ADMIN_SEED_PASSWORD', '');

  if (adminEmail && adminPassword) {
    const adminId = resolveIdOrGenerate(getEnvString('ADMIN_SEED_ID', 'admin-001'));
    const adminName = getEnvString('ADMIN_SEED_NAME', 'Administrador del Sistema');
    const hashed = await passwordHasherPort.hash(adminPassword);

    await pool.execute(
      `INSERT INTO users (id, name, email, password, role, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, 'ADMIN', 'ACTIVE', NOW(), NOW())
       ON DUPLICATE KEY UPDATE
         name = VALUES(name),
         password = VALUES(password),
         role = 'ADMIN',
         status = 'ACTIVE',
         updated_at = NOW()`,
      [adminId, adminName, adminEmail, hashed]
    );
    logger.info(`[SchemaInit] Usuario administrador semilla sincronizado (${adminEmail}).`);
  }
}

module.exports = {
  CREATE_USERS_TABLE_SQL,
  CREATE_EDIFICIOS_TABLE_SQL,
  initializeDatabaseSchemaAndAdminSeed,
};
