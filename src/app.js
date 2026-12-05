'use strict';

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const swaggerUi = require('swagger-ui-express');

const { buildOpenApiSpec } = require('./entrypoints/rest/v1/docs/openapi.v1');
const { buildV1Router } = require('./entrypoints/rest/v1/routes/v1.routes');
const {
  notFoundMiddleware,
  errorHandlerMiddleware,
} = require('./entrypoints/rest/v1/middlewares/errorHandler.middleware');

function createApp(container) {
  const app = express();
  const openApiSpec = buildOpenApiSpec();

  app.disable('x-powered-by');
  app.use(
    helmet({
      contentSecurityPolicy: false,
    })
  );
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  // Ruta informativa raiz
  app.get('/', (_req, res) => {
    res.status(200).json({
      service: 'edificio-javascript-express',
      architecture: 'Hexagonal (Ports & Adapters)',
      version: '1.0.0',
      status: 'UP',
      documentation: '/api-docs',
      openApiJson: '/api/v1/docs.json',
      health: '/health',
      basePathV1: '/api/v1',
    });
  });

  // Health Check
  app.get('/health', (req, res) => container.healthController.getHealth(req, res));

  // Documentacion Swagger / OpenAPI 3.0
  app.get('/api/v1/docs.json', (_req, res) => res.status(200).json(openApiSpec));
  app.get('/v3/api-docs', (_req, res) => res.status(200).json(openApiSpec));
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiSpec, { explorer: true }));
  app.get('/swagger-ui.html', (_req, res) => res.redirect('/api-docs'));

  // Puntos de entrada REST v1 (principal) y alias /api para compatibilidad
  const v1Router = buildV1Router(container);
  app.use('/api/v1', v1Router);
  app.use('/api', v1Router);

  // Manejo global de rutas inexistentes y excepciones
  app.use(notFoundMiddleware);
  app.use(errorHandlerMiddleware);

  return app;
}

module.exports = { createApp };
