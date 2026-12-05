'use strict';

const mysql = require('mysql2/promise');
const { getEnvString, getEnvInt } = require('../../../../../../common/helpers/env.helper');
const { logger } = require('../../../../../../common/utils/logger.util');

function resolveSslOptions(rawSslMode, rawSslCa) {
  const mode = String(rawSslMode || 'DISABLED')
    .trim()
    .toUpperCase();

  if (['DISABLED', 'FALSE', '0', 'NONE', 'OFF'].includes(mode)) {
    return undefined;
  }

  if (rawSslCa && rawSslCa.trim().length > 0) {
    const normalizedCa = rawSslCa.replace(/\\n/g, '\n');
    return {
      ca: normalizedCa,
      rejectUnauthorized: true,
    };
  }

  // En Aiven MySQL (ssl-mode=REQUIRED), TLS encripta el canal con CA propia del proyecto
  return {
    rejectUnauthorized: false,
  };
}

function buildMySqlPoolConfig() {
  const databaseUrl = getEnvString('DATABASE_URL', '') || getEnvString('MYSQL_URI', '');
  const rawSslCa = getEnvString('DB_SSL_CA', '');

  if (databaseUrl) {
    const parsed = new URL(databaseUrl);
    const sslModeFromQuery =
      parsed.searchParams.get('ssl-mode') ||
      parsed.searchParams.get('sslMode') ||
      getEnvString('DB_SSL_MODE', 'REQUIRED');

    return {
      host: parsed.hostname,
      port: parsed.port ? Number.parseInt(parsed.port, 10) : 3306,
      user: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password),
      database: parsed.pathname.replace(/^\//, '') || getEnvString('DB_NAME', 'defaultdb'),
      ssl: resolveSslOptions(sslModeFromQuery, rawSslCa),
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      connectTimeout: 30_000,
      timezone: 'Z',
    };
  }

  const host = getEnvString('DB_HOST', 'localhost');
  const port = getEnvInt('DB_PORT', 3306);
  const database = getEnvString('DB_NAME', 'crud_edificios');
  const user = getEnvString('DB_USERNAME', 'root');
  const password = process.env.DB_PASSWORD ?? '';
  const sslMode = getEnvString('DB_SSL_MODE', 'DISABLED');

  return {
    host,
    port,
    user,
    password,
    database,
    ssl: resolveSslOptions(sslMode, rawSslCa),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    connectTimeout: 30_000,
    timezone: 'Z',
  };
}

function createMySqlPool(customConfig = null) {
  const config = customConfig || buildMySqlPoolConfig();
  logger.info(
    `[MySqlConfig] Pool MySQL configurado -> host=${config.host} port=${config.port} db=${config.database} ssl=${Boolean(config.ssl)}`
  );
  return mysql.createPool(config);
}

module.exports = {
  resolveSslOptions,
  buildMySqlPoolConfig,
  createMySqlPool,
};
