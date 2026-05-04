
modelo antigo:.
|    src/
|    ├── @types
|    ├── config/
|    |      ├── auth
|    |      |     ├── authorize.ts
|    |      |     ├── auth-user.ts
|    |      |     └── role-permissions.ts
|    |      ├── crypto
|    |      |     ├── crypto.ts
|    |      |     └── test-crypto.ts    
|    |      ├── db
|    |      |     ├── helper
|    |      |     |     └── getErrorDataBase.ts
|    |      |     ├── migrations
|    |      |     |     └── 1770612455852_initSchema.ts
|    |      |     ├── sql
|    |      |     |     └── init.sql
|    |      |     └── database.ts
|    |      ├── env
|    |      |     ├── envConfig.ts
|    |      |     └── envSchema.ts
|    |      ├── errors
|    |      |     ├── customized
|    |      |     |      ├── AuthErrors.ts
|    |      |     |      ├── BadRequestError.ts
|    |      |     |      ├── ConflictError.ts
|    |      |     |      ├── DataBaseError.ts
|    |      |     |      ├── ForbiddenError.ts
|    |      |     |      ├── NotFoundError.ts
|    |      |     |      └── UnauthorizedError.ts
|    |      |     ├── AppError.ts
|    |      |     ├── NotFoundHandler.ts
|    |      |     └── ErrorHandler.ts
|    |      ├── logger
|    |      |     └── logger.ts
|    |      └── rateLimit
|    |            └── rateLimitConfig.ts
|    |  
|    ├── controllers/
|    ├── entities/
|    ├── main/
|    |     ├── app.ts
|    |     ├── shutdown.ts
|    |     └── bootstrap.ts
|    ├── middleware/
|    ├── repositories/
|    ├── routes/
|    ├── schemas/
|    ├── services/
|    └── server.ts
|
├── .env
├── .env.example
├── .gitignore
├── CLIENTE.http
├── docker-compose.yml
├── migrate.config.json
├── tsconfig.json
├── package-lock.json
└── package.json


modelo novo:
src/
├── controllers/
├── services/
├── repositories/
├── entities/
├── routes/
├── schemas/
│
├── infrastructure/
│     ├── database/
│     │     ├── database.ts
│     │     ├── migrations/
│     │     └── helpers/
│     │
│     ├── crypto/
│     │     └── crypto.service.ts
│     │
│     ├── logger/
│     │     └── logger.ts
│     │
│     └── http/
│           └── rate-limit.ts
│
├── security/
│     ├── authorize.ts
│     ├── auth-user.ts
│     ├── roles.enum.ts
│     └── role-permissions.ts
│
├── shared/
│     └── errors/
│           ├── AppError.ts
│           ├── ErrorHandler.ts
│           ├── NotFoundHandler.ts
│           └── http/
│
├── config/
│     └── env/
│
├── main/
│     ├── bootstrap.ts
│     ├── shutdown.ts
│     └── app.ts
│
└── server.ts






src/
├── controllers/
├── services/
├── repositories/
├── entities/
├── routes/
├── schemas/
│
├── security/
│     ├── authenticate.middleware.ts
│     ├── authorize.middleware.ts
│     ├── roles.enum.ts
│     └── role-permissions.ts
│
├── infrastructure/
│     ├── database/
│     ├── crypto/
│     ├── logger/
│     └── http/
│           ├── rate-limit.ts
│           ├── validate-body.middleware.ts
│           └── validate-params.middleware.ts
│
├── shared/
│     └── errors/
│
├── config/
│     └── env/
│
└── main/
