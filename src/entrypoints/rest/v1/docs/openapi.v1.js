'use strict';

function buildOpenApiSpec() {
  return {
    openapi: '3.0.3',
    info: {
      title: 'API de Gestion de Usuarios y Edificios — Express Hexagonal',
      version: '1.0.0',
      description: [
        'Backend web desarrollado en **JavaScript con Express** aplicando **Arquitectura Hexagonal (Puertos y Adaptadores)**, **DDD** y **CQRS** con persistencia en **MySQL (Aiven)**.',
        '',
        '### Como autenticarse y enviar el JWT',
        '1. Ejecuta `POST /api/v1/auth/login` enviando `{ "email": "...", "password": "..." }`.',
        '2. Copia el valor de `accessToken` devuelto en la respuesta.',
        '3. En Swagger UI haz clic en el boton **Authorize** (arriba a la derecha) y pega el token (sin el prefijo `Bearer `, Swagger lo agrega automaticamente).',
        '4. En clientes HTTP (Postman, curl, fetch) envia el encabezado: `Authorization: Bearer <accessToken>`.',
        '',
        '### Matriz de Roles y Permisos',
        '| Operacion | ADMIN | MEMBER | REVIEWER | Publico |',
        '|---|---|---|---|---|',
        '| `POST /api/v1/auth/login` | Si | Si | Si | Si |',
        '| `POST /api/v1/auth/register` | Si | Si | Si | Si (crea MEMBER) |',
        '| `POST /api/v1/users` | Si (cualquier rol) | Si (no ADMIN) | Si (no ADMIN) | Si (no ADMIN) |',
        '| `GET /api/v1/users` y `GET /api/v1/users/{id}` | Si | No (403) | Si | No (401) |',
        '| `PUT /api/v1/users/{id}` y `DELETE /api/v1/users/{id}` | Si | No (403) | No (403) | No (401) |',
        '| `GET /api/v1/edificios` y `GET /api/v1/edificios/{id}` | Si | Si | Si | No (401) |',
        '| `POST /api/v1/edificios` y `PUT /api/v1/edificios/{id}` | Si | Si | No (403) | No (401) |',
        '| `DELETE /api/v1/edificios/{id}` | Si | No (403) | No (403) | No (401) |',
      ].join('\n'),
    },
    servers: [
      {
        url: '/',
        description: 'Servidor actual (Render / Local)',
      },
    ],
    tags: [
      { name: 'Health', description: 'Estado de salud del servicio' },
      { name: 'Autenticacion', description: 'Inicio de sesion con emision de JWT y registro' },
      { name: 'Usuarios', description: 'CRUD de usuarios con control de acceso por rol' },
      { name: 'Edificios', description: 'CRUDL de la entidad Edificio y sus reglas de dominio' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Ingresa el token JWT obtenido en POST /api/v1/auth/login',
        },
      },
      schemas: {
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email', example: 'usuario@ejemplo.com' },
            password: { type: 'string', minLength: 8, example: 'ClaveSegura123!' },
          },
        },
        LoginResponse: {
          type: 'object',
          properties: {
            accessToken: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
            tokenType: { type: 'string', example: 'Bearer' },
            expiresIn: { type: 'integer', example: 3600 },
            user: { $ref: '#/components/schemas/UserResponse' },
          },
        },
        RegisterRequest: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            id: { type: 'string', description: 'Opcional (se genera UUID si se omite)', example: 'usr-010' },
            name: { type: 'string', minLength: 3, maxLength: 100, example: 'Laura Gomez' },
            email: { type: 'string', format: 'email', example: 'laura.gomez@ejemplo.com' },
            password: { type: 'string', minLength: 8, example: 'LauraClave123!' },
          },
        },
        CreateUserRequest: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            id: { type: 'string', description: 'Opcional (UUID automatico si se omite)', example: 'usr-002' },
            name: { type: 'string', minLength: 3, maxLength: 100, example: 'Andres Martinez' },
            email: { type: 'string', format: 'email', example: 'andres@ejemplo.com' },
            password: { type: 'string', minLength: 8, example: 'AndresPass123!' },
            role: { type: 'string', enum: ['ADMIN', 'MEMBER', 'REVIEWER'], example: 'MEMBER' },
            status: {
              type: 'string',
              enum: ['ACTIVE', 'INACTIVE', 'PENDING', 'BLOCKED'],
              example: 'ACTIVE',
            },
          },
        },
        UpdateUserRequest: {
          type: 'object',
          required: ['name', 'email', 'role', 'status'],
          properties: {
            name: { type: 'string', minLength: 3, maxLength: 100, example: 'Andres Martinez Actualizado' },
            email: { type: 'string', format: 'email', example: 'andres@ejemplo.com' },
            password: {
              type: 'string',
              description: 'Opcional: enviar solo si se desea actualizar la contrasena',
              example: 'NuevaClave123!',
            },
            role: { type: 'string', enum: ['ADMIN', 'MEMBER', 'REVIEWER'], example: 'REVIEWER' },
            status: {
              type: 'string',
              enum: ['ACTIVE', 'INACTIVE', 'PENDING', 'BLOCKED'],
              example: 'ACTIVE',
            },
          },
        },
        UserResponse: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'usr-002' },
            name: { type: 'string', example: 'Andres Martinez' },
            email: { type: 'string', example: 'andres@ejemplo.com' },
            role: { type: 'string', enum: ['ADMIN', 'MEMBER', 'REVIEWER'], example: 'MEMBER' },
            status: { type: 'string', enum: ['ACTIVE', 'INACTIVE', 'PENDING', 'BLOCKED'], example: 'ACTIVE' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        CreateEdificioRequest: {
          type: 'object',
          required: [
            'nombre',
            'metrosCuadrados',
            'altura',
            'numPisos',
            'numApartamentos',
            'numOficinas',
            'nombreParqueadero',
            'numPiscinas',
            'pais',
            'departamento',
            'ciudad',
            'tieneAscensor',
            'valorAdministracion',
            'tieneZonaSocial',
          ],
          properties: {
            id: { type: 'string', description: 'Opcional (UUID automatico si se omite)', example: 'edf-001' },
            nombre: { type: 'string', minLength: 3, maxLength: 120, example: 'Torre Empresarial Bocagrande' },
            metrosCuadrados: { type: 'number', example: 4500.5 },
            altura: { type: 'number', example: 60.0 },
            numPisos: { type: 'integer', minimum: 1, example: 20 },
            numApartamentos: { type: 'integer', minimum: 0, example: 40 },
            numOficinas: { type: 'integer', minimum: 0, example: 10 },
            nombreParqueadero: { type: 'string', example: 'Parqueadero Subterraneo Norte' },
            numPiscinas: { type: 'integer', minimum: 0, example: 2 },
            pais: { type: 'string', example: 'Colombia' },
            departamento: { type: 'string', example: 'Bolivar' },
            ciudad: { type: 'string', example: 'Cartagena' },
            tieneAscensor: { type: 'boolean', example: true },
            valorAdministracion: { type: 'number', minimum: 0, example: 580000.0 },
            tieneZonaSocial: { type: 'boolean', example: true },
          },
        },
        UpdateEdificioRequest: {
          type: 'object',
          required: [
            'nombre',
            'metrosCuadrados',
            'altura',
            'numPisos',
            'numApartamentos',
            'numOficinas',
            'nombreParqueadero',
            'numPiscinas',
            'pais',
            'departamento',
            'ciudad',
            'tieneAscensor',
            'valorAdministracion',
            'tieneZonaSocial',
          ],
          properties: {
            nombre: { type: 'string', example: 'Torre Empresarial Bocagrande II' },
            metrosCuadrados: { type: 'number', example: 4800.0 },
            altura: { type: 'number', example: 66.0 },
            numPisos: { type: 'integer', example: 22 },
            numApartamentos: { type: 'integer', example: 44 },
            numOficinas: { type: 'integer', example: 12 },
            nombreParqueadero: { type: 'string', example: 'Parqueadero Subterraneo Central' },
            numPiscinas: { type: 'integer', example: 3 },
            pais: { type: 'string', example: 'Colombia' },
            departamento: { type: 'string', example: 'Bolivar' },
            ciudad: { type: 'string', example: 'Cartagena' },
            tieneAscensor: { type: 'boolean', example: true },
            valorAdministracion: { type: 'number', example: 620000.0 },
            tieneZonaSocial: { type: 'boolean', example: true },
          },
        },
        EdificioResponse: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'edf-001' },
            nombre: { type: 'string', example: 'Torre Empresarial Bocagrande' },
            metrosCuadrados: { type: 'number', example: 4500.5 },
            altura: { type: 'number', example: 60 },
            numPisos: { type: 'integer', example: 20 },
            numApartamentos: { type: 'integer', example: 40 },
            numOficinas: { type: 'integer', example: 10 },
            nombreParqueadero: { type: 'string', example: 'Parqueadero Subterraneo Norte' },
            numPiscinas: { type: 'integer', example: 2 },
            pais: { type: 'string', example: 'Colombia' },
            departamento: { type: 'string', example: 'Bolivar' },
            ciudad: { type: 'string', example: 'Cartagena' },
            tieneAscensor: { type: 'boolean', example: true },
            valorAdministracion: { type: 'number', example: 580000 },
            tieneZonaSocial: { type: 'boolean', example: true },
            totalUnidades: { type: 'integer', example: 50 },
            alturaPorPiso: { type: 'number', example: 3 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        ApiError: {
          type: 'object',
          properties: {
            status: { type: 'integer', example: 400 },
            message: { type: 'string', example: 'Descripcion del error de negocio o seguridad.' },
            timestamp: { type: 'string', format: 'date-time' },
            path: { type: 'string', example: '/api/v1/edificios' },
          },
        },
      },
    },
    paths: {
      '/health': {
        get: {
          tags: ['Health'],
          summary: 'Verificar estado del backend',
          responses: {
            200: { description: 'Servicio operativo' },
          },
        },
      },
      '/api/v1/auth/login': {
        post: {
          tags: ['Autenticacion'],
          summary: 'Iniciar sesion y obtener token JWT',
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/LoginRequest' } },
            },
          },
          responses: {
            200: {
              description: 'Credenciales validas, retorna JWT Bearer',
              content: {
                'application/json': { schema: { $ref: '#/components/schemas/LoginResponse' } },
              },
            },
            401: {
              description: 'Credenciales invalidas o cuenta inactiva',
              content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } },
            },
          },
        },
      },
      '/api/v1/auth/register': {
        post: {
          tags: ['Autenticacion'],
          summary: 'Registrar un nuevo usuario con rol MEMBER',
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/RegisterRequest' } },
            },
          },
          responses: {
            201: {
              description: 'Usuario registrado exitosamente (sin exponer contrasena)',
              content: {
                'application/json': { schema: { $ref: '#/components/schemas/UserResponse' } },
              },
            },
            400: { description: 'Datos invalidos' },
            409: { description: 'Correo ya registrado' },
          },
        },
      },
      '/api/v1/users': {
        post: {
          tags: ['Usuarios'],
          summary: 'Crear usuario (requiere JWT ADMIN si el rol solicitado es ADMIN)',
          security: [{ bearerAuth: [] }, {}],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/CreateUserRequest' } },
            },
          },
          responses: {
            201: {
              description: 'Usuario creado',
              content: {
                'application/json': { schema: { $ref: '#/components/schemas/UserResponse' } },
              },
            },
            400: { description: 'Regla de dominio incumplida' },
            403: { description: 'Intento de crear ADMIN sin permisos de ADMIN' },
            409: { description: 'El correo o id ya existe' },
          },
        },
        get: {
          tags: ['Usuarios'],
          summary: 'Listar todos los usuarios (Roles permitidos: ADMIN, REVIEWER)',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: 'role',
              in: 'query',
              required: false,
              schema: { type: 'string', enum: ['ADMIN', 'MEMBER', 'REVIEWER'] },
              description: 'Filtrar opcionalmente por rol',
            },
          ],
          responses: {
            200: {
              description: 'Listado de usuarios',
              content: {
                'application/json': {
                  schema: { type: 'array', items: { $ref: '#/components/schemas/UserResponse' } },
                },
              },
            },
            401: { description: 'JWT ausente o invalido' },
            403: { description: 'Rol sin permisos suficientes' },
          },
        },
      },
      '/api/v1/users/{id}': {
        get: {
          tags: ['Usuarios'],
          summary: 'Consultar usuario por ID (Roles permitidos: ADMIN, REVIEWER)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: {
            200: {
              description: 'Usuario encontrado',
              content: {
                'application/json': { schema: { $ref: '#/components/schemas/UserResponse' } },
              },
            },
            401: { description: 'No autenticado' },
            403: { description: 'Sin permisos' },
            404: { description: 'Usuario no encontrado' },
          },
        },
        put: {
          tags: ['Usuarios'],
          summary: 'Actualizar usuario (Rol requerido: ADMIN)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/UpdateUserRequest' } },
            },
          },
          responses: {
            200: {
              description: 'Usuario actualizado',
              content: {
                'application/json': { schema: { $ref: '#/components/schemas/UserResponse' } },
              },
            },
            400: { description: 'Datos invalidos' },
            401: { description: 'No autenticado' },
            403: { description: 'Se requiere rol ADMIN' },
            404: { description: 'Usuario no encontrado' },
            409: { description: 'Email en uso por otro usuario' },
          },
        },
        delete: {
          tags: ['Usuarios'],
          summary: 'Eliminar usuario (Rol requerido: ADMIN)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: {
            204: { description: 'Usuario eliminado exitosamente' },
            401: { description: 'No autenticado' },
            403: { description: 'Se requiere rol ADMIN' },
            404: { description: 'Usuario no encontrado' },
          },
        },
      },
      '/api/v1/edificios': {
        get: {
          tags: ['Edificios'],
          summary: 'Listar edificios (Roles permitidos: ADMIN, MEMBER, REVIEWER)',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              name: 'ciudad',
              in: 'query',
              required: false,
              schema: { type: 'string' },
              description: 'Filtrar opcionalmente por ciudad',
            },
          ],
          responses: {
            200: {
              description: 'Listado de edificios',
              content: {
                'application/json': {
                  schema: { type: 'array', items: { $ref: '#/components/schemas/EdificioResponse' } },
                },
              },
            },
            401: { description: 'JWT requerido' },
          },
        },
        post: {
          tags: ['Edificios'],
          summary: 'Crear edificio (Roles permitidos: ADMIN, MEMBER)',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/CreateEdificioRequest' } },
            },
          },
          responses: {
            201: {
              description: 'Edificio creado cumpliendo todas las reglas del dominio',
              content: {
                'application/json': { schema: { $ref: '#/components/schemas/EdificioResponse' } },
              },
            },
            400: { description: 'Violacion de regla de dominio (altura/pisos, unidades, rangos)' },
            401: { description: 'JWT requerido' },
            403: { description: 'Rol sin permiso de escritura (ej. REVIEWER)' },
            409: { description: 'Ya existe un edificio con el mismo nombre en la misma ciudad o id' },
          },
        },
      },
      '/api/v1/edificios/{id}': {
        get: {
          tags: ['Edificios'],
          summary: 'Consultar edificio por ID (Roles permitidos: ADMIN, MEMBER, REVIEWER)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: {
            200: {
              description: 'Edificio encontrado',
              content: {
                'application/json': { schema: { $ref: '#/components/schemas/EdificioResponse' } },
              },
            },
            401: { description: 'JWT requerido' },
            404: { description: 'Edificio no encontrado' },
          },
        },
        put: {
          tags: ['Edificios'],
          summary: 'Actualizar edificio (Roles permitidos: ADMIN, MEMBER)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          requestBody: {
            required: true,
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/UpdateEdificioRequest' } },
            },
          },
          responses: {
            200: {
              description: 'Edificio actualizado',
              content: {
                'application/json': { schema: { $ref: '#/components/schemas/EdificioResponse' } },
              },
            },
            400: { description: 'Violacion de regla de dominio' },
            401: { description: 'JWT requerido' },
            403: { description: 'Sin permiso para actualizar' },
            404: { description: 'Edificio no encontrado' },
            409: { description: 'Duplicidad nombre + ciudad' },
          },
        },
        delete: {
          tags: ['Edificios'],
          summary: 'Eliminar edificio (Rol requerido: ADMIN)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: {
            204: { description: 'Edificio eliminado' },
            401: { description: 'JWT requerido' },
            403: { description: 'Se requiere rol ADMIN (MEMBER y REVIEWER rechazados con 403)' },
            404: { description: 'Edificio no encontrado' },
          },
        },
      },
    },
  };
}

module.exports = { buildOpenApiSpec };
