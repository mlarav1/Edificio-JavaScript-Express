'use strict';

require('dotenv').config();

const { createMySqlPool } = require('./adapters/out/persistence/sql/mysql/config/mysql.config');
const {
  initializeDatabaseSchemaAndAdminSeed,
} = require('./adapters/out/persistence/sql/mysql/config/schema.init');
const { buildContainer } = require('./container');
const { createApp } = require('./app');
const { getEnvInt } = require('./common/helpers/env.helper');
const { logger } = require('./common/utils/logger.util');

async function startServer() {
  const port = getEnvInt('PORT', 8080);
  const pool = createMySqlPool();
  const container = buildContainer({ pool });

  try {
    await initializeDatabaseSchemaAndAdminSeed(pool, container.passwordHasherPort);
  } catch (error) {
    logger.warn(
      '[Server] No fue posible inicializar el esquema en el arranque (se reintentara en peticiones):',
      error.message
    );
  }

  const app = createApp(container);
  const server = app.listen(port, '0.0.0.0', () => {
    logger.info(`[Server] API Express escuchando en http://0.0.0.0:${port}`);
    logger.info(`[Server] Swagger UI disponible en http://localhost:${port}/api-docs`);
  });

  const shutdown = async (signal) => {
    logger.info(`[Server] Recibida senal ${signal}, cerrando servidor...`);
    server.close(async () => {
      try {
        await pool.end();
      } catch {
        // Ignorar errores al cerrar pool
      }
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));

  return { app, server, pool };
}

if (require.main === module) {
  startServer().catch((error) => {
    logger.error('[Server] Fallo fatal al iniciar la aplicacion:', error);
    process.exit(1);
  });
}

module.exports = { startServer };
