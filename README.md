# Gestion de Usuarios y CRUDL de Edificios — JavaScript + Express (Arquitectura Hexagonal)

Backend web desarrollado en **JavaScript (Node.js)** con el framework **Express**, estructurado mediante **Arquitectura Hexagonal (Puertos y Adaptadores)**, **Domain-Driven Design (DDD)** y **CQRS**, con autenticacion **JSON Web Token (JWT)**, control de permisos por rol (**RBAC**), documentacion interactiva **Swagger / OpenAPI 3.0** y persistencia en **MySQL (Aiven)**.

## Enlaces en Produccion (Render + Aiven MySQL)

- **URL Base del Backend:** https://edificio-javascript-express.onrender.com
- **Health Check:** https://edificio-javascript-express.onrender.com/health
- **Documentacion Swagger UI:** https://edificio-javascript-express.onrender.com/api-docs/#/
- **Especificacion OpenAPI JSON:** https://edificio-javascript-express.onrender.com/api/v1/docs.json
- **Coleccion Postman:** [`postman/Edificios-Express.postman_collection.json`](./postman/Edificios-Express.postman_collection.json)

## Entidad Asignada: `Edificio`

Conserva la totalidad de atributos y reglas del dominio:
- `nombre`, `metrosCuadrados`, `altura`, `numPisos`, `numApartamentos`, `numOficinas`, `nombreParqueadero`, `numPiscinas`, `pais`, `departamento`, `ciudad`, `tieneAscensor`, `valorAdministracion`, `tieneZonaSocial` (ademas de los calculos de dominio `totalUnidades` y `alturaPorPiso`).

### Reglas de Negocio en el Dominio
1. **Unicidad geografica:** No pueden existir dos edificios con el mismo `nombre` en la misma `ciudad`.
2. **Dimensiones positivas:** `numPisos >= 1`, `metrosCuadrados > 0`, `altura > 0`, `valorAdministracion >= 0`.
3. **Existencia de unidades:** Todo edificio debe tener al menos una unidad privada (`numApartamentos + numOficinas > 0`).
4. **Consistencia estructural:** La relacion altura/pisos debe ser de al menos **2.0 metros por piso** (`altura / numPisos >= 2.0`).
5. **Seguridad de usuarios:** Contrasenas almacenadas exclusivamente como hashes **BCrypt** y nunca incluidas en respuestas de la API.

---

## Organizacion con Arquitectura Hexagonal

```text
src/
├── domain/                         # Reglas puras del negocio (sin dependencias externas)
│   ├── constants/                  # Constantes y enumeraciones (UserRole, UserStatus)
│   ├── exceptions/                 # Excepciones de dominio (Edificio y Usuario)
│   ├── value-objects/              # 11 Value Objects de Edificio + 4 de Usuario
│   ├── models/                     # EdificioModel y UserModel
│   ├── events/                     # Eventos de dominio
│   └── ports/out/                  # Puertos de salida (Persistencia y Seguridad)
├── application/                    # Orquestacion de casos de uso
│   ├── dto/
│   │   ├── command/                # Commands CQRS (Create, Update, Delete, Login)
│   │   ├── queries/                # Queries CQRS (GetById, List)
│   │   ├── request/                # DTOs de entrada de aplicacion
│   │   └── response/               # DTOs de salida de aplicacion
│   ├── mappers/                    # Mappers de aplicacion
│   ├── ports/in/                   # Puertos de entrada (*UseCase)
│   └── services/                   # Implementaciones (*Service)
├── adapters/out/                   # Adaptadores de salida (Infraestructura)
│   ├── persistence/sql/mysql/      # Config SSL Aiven, DTOs SQL, mappers y adaptadores MySQL
│   └── security/                   # BcryptPasswordHasherAdapter y JwtTokenAdapter
├── entrypoints/rest/v1/            # Puntos de entrada HTTP REST v1
│   ├── controllers/                # AuthController, UserController, EdificioController, HealthController
│   ├── dto/                        # DTOs REST request y response
│   ├── mappers/                    # Mappers REST
│   ├── middlewares/                # Validacion JWT, autorizacion por rol y manejador global de errores
│   ├── docs/                       # Especificacion OpenAPI 3.0 / Swagger UI
│   └── routes/                     # Definicion de rutas v1
├── common/                         # Helpers, formateadores y utilidades compartidas
├── container.js                    # Inyeccion de dependencias
├── app.js                          # Configuracion Express
└── server.js                       # Arranque del servidor e inicializacion de esquema
```

---

## Autenticacion JWT y Permisos por Rol

1. Iniciar sesion en `POST /api/v1/auth/login` enviando `email` y `password`.
2. Enviar el token devuelto en las rutas protegidas mediante el encabezado:
   ```http
   Authorization: Bearer <accessToken>
   ```

| Endpoint | Metodo | Roles Permitidos |
|---|---|---|
| `/health`, `/api-docs`, `/api/v1/docs.json` | `GET` | Publico |
| `/api/v1/auth/login` | `POST` | Publico |
| `/api/v1/auth/register` | `POST` | Publico (crea `MEMBER`) |
| `/api/v1/users` | `POST` | Publico (`MEMBER`/`REVIEWER`) / `ADMIN` (para crear `ADMIN`) |
| `/api/v1/users`, `/api/v1/users/:id` | `GET` | `ADMIN`, `REVIEWER` |
| `/api/v1/users/:id` | `PUT`, `DELETE` | `ADMIN` |
| `/api/v1/edificios`, `/api/v1/edificios/:id` | `GET` | `ADMIN`, `MEMBER`, `REVIEWER` |
| `/api/v1/edificios`, `/api/v1/edificios/:id` | `POST`, `PUT` | `ADMIN`, `MEMBER` |
| `/api/v1/edificios/:id` | `DELETE` | `ADMIN` |

---

## Ejecucion Local y Pruebas

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Copiar `.env.example` a `.env` y configurar la conexion MySQL (local o `DATABASE_URL` de Aiven).
3. Ejecutar la suite completa de pruebas unitarias y de integracion:
   ```bash
   npm test
   ```
4. Iniciar el servidor:
   ```bash
   npm start
   ```
5. Abrir la documentacion interactiva **Swagger UI** en `http://localhost:8080/api-docs`.

---

## Uso de la Coleccion Postman

1. Importar el archivo `postman/Edificios-Express.postman_collection.json` en Postman.
2. En la pestana **Variables** de la coleccion configurar:
   - `base_url`: URL publica del servicio en Render (o `http://localhost:8080` en local).
   - `admin_email` y `admin_password`: credenciales de prueba del administrador.
   - `jwt_token`: se autocompleta al ejecutar la peticion **Login Administrador (Obtiene JWT)**.

---

## Despliegue en Aiven (MySQL) y Render

- **Aiven MySQL:** Copiar el *Service URI* (`mysql://avnadmin:...@...:.../defaultdb?ssl-mode=REQUIRED`) en la variable `DATABASE_URL` de Render (o configurar `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, `DB_PASSWORD` y `DB_SSL_MODE=REQUIRED`). Con `DB_AUTO_INIT=true`, el backend crea automaticamente las tablas `users` y `edificios` al iniciar.
- **Render:** Incluye el blueprint `render.yaml` listo para desplegar directamente desde GitHub con Health Check en `/health`.
