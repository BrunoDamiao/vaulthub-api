# VAULTHUB API - v1.0.0;

- Vamos criar uma api pra gerir minhas contas criadas em diversos serviços (emails, cursos, Armazenamento em Nuvem Grátis e etc) espalhados pela internet. A ideia aqui é criar uma api e treinar minhas habilidades e estudos, ao mesmo tempo suprir o meu problema em guardar e organizar as minhas contas centralizando em um só lugar.
Seguindo o CHECKLIST — API NÍVEL PLENO (PRONTA PARA PRODUÇÃO) que vc me recomendou.
vamos ter tela de inscrição, login, crud contas, dashboard pra visualizar os dados e por fim, teremos 2 formas de visualizar dados das contas, uma lista em tabela e outra em pdf;

### API vai:
	+ Arquitetura em 3 camadas
	+ OBSERVABILIDADE: padrão de error, Logger estruturados;  
	+ SEGURANÇA: Validação de input, Sanitização (zod);
	+ CONTRATO HTTP: versionamento, rotas claras;
	+ DB: Pool de conexões com pg, docker e postgres
	+ INFRA: Healthcheck, Graceful shutdown
	+ CI/CD: 
	
	Implementar depois:
	+ (back-end) testes (vitest), documentação (swagger), commits descritivos e README completo;
	+ (fornt-end), react, grafráficos com Chart e PDFs com PDFKit;

### Stack: nodejs, typescript, pg, docker + postgres + adminer, fastify, uuid, bcrypter, jwt, Chart e PDFKit;

### O problema real a resolver:
	+ "Guardar usuario/senha de serviços organizados"

### fluxo do negocio:
	MODELAGEM: 3 níveis de hieraquia, categoria > serviço > credencial
	+ categoria    → "Emails", "Cursos", "Cloud"
	+ serviço      → "Gmail", "Rocketseat", "Mega.nz"
	+ credencial   → usuario/senha

	EXEMPLO:
	categories:   	Emails            Cursos			 Cloud
                	   │                │				   |
	services:     	 Gmail          Rocketseat			G. Drive
              	 	Outlook          Manguinho 			Mega.nz
                	   │                │				   |
	credentials:  	bruno@...      nodejs/senha			email/pass
              	  	silva@...      reactjs/senha		email/pass

### Rotas básicas:

**DEMO = Hello World** 
[x]	GET 	/api/v1/health/ready 		→ rota demostração

**HEALTH = live/ready**
[x] GET 	/api/v1/health/live   		→ rota LIVENESS
[x]	GET 	/api/v1/health/ready 		→ rota READINESS

**AUTH = SignUp/Login/ME** 
[x] POST   /api/v1/auth/signup    		→ criar novo user
[x] POST   /api/v1/auth/login     		→ autenticar(login) novo user
[x] GET    /api/v1/auth/me        		→ listar perfil por id (precisa estar logado)
[x] PUT    /api/v1/auth/me        		→ editar perfil (precisa estar logado)

**CRUD USERs**
[x] POST   /api/v1/users/create     	→ criar novo users (precisa estar logado);
[x] GET    /api/v1/users/          		→ listar todos (precisa ser admin)
[x] GET    /api/v1/users/:id       		→ listar user por id (precisa ser admin)
[x] PUT    /api/v1/users/:id       		→ editar user por id (precisa ser admin)
[x] DELETE /api/v1/users/:id       		→ deletar user por id (precisa ser admin)
[x] PATCH  /api/v1/users/status/:id     → toggle status (precisa estar logado + role: admin)

### rotas do negócio: [categories - services - credentials]	

**Categories**
[] GET    /api/v1/categories
[] POST   /api/v1/categories
[] PUT    /api/v1/categories/:id
[] DELETE /api/v1/categories/:id

**Services**
[] GET    /api/v1/services
[] GET    /api/v1/services?categoryId=uuid
[] POST   /api/v1/services
[] PUT    /api/v1/services/:id
[] DELETE /api/v1/services/:id

**Credentials**
[] GET    /api/v1/credentials
[] GET    /api/v1/credentials?serviceId=uuid
[] POST   /api/v1/credentials
[] PUT    /api/v1/credentials/:id
[] DELETE /api/v1/credentials/:id


**CRUD ACCOUNTs**
[] POST   /api/v1/account/create     	→ criar nova conta (precisa estar logado);
[] GET    /api/v1/account/           	→ listar todas (precisa ser admin)
[] GET    /api/v1/account/:id         	→ listar conta por id (precisa ser admin)
[] PUT    /api/v1/account/:id         	→ editar conta por id (precisa ser admin)
[] DELETE /api/v1/account/:id         	→ deletar conta por id (precisa ser admin)
[] PATCH  /api/v1/account/status/:id    → Toggle status (precisa estar logado + role: admin)
	

Obs: Futuramente vamos consumir esta api com react(web) e reactnate (mobile).

======================================

#### Sugestões de nomenclatura do projeto:

Repositório: vaulthub-api
Pacote: @seunome/vaulthub
Banco: vaulthub_db
Documentação: VaultHub API Documentation


======================================

#### MODELO DO BANCO DE DADOS:
vaulthub
│
├── users - ok
│   ├── id (PK)
│   ├── name
│   ├── email
│   ├── password
│   ├── role          → 'admin' | 'manager' | 'staff'
│   ├── active        → boolean
│   ├── created_at
│   └── updated_at
│
├── categories - editei
│   ├── id (PK)
│   ├── user_id (FK)  → users.id
│   ├── title           → string
│   ├── notes           → text  
│   ├── active          → boolean
│   ├── created_at
│   └── updated_at
│
├── services - editei
│   ├── id (PK)
│   ├── user_id (FK)  → users.id
│   ├── category_id (FK) → categories.id
│   ├── title           → string
│   ├── image           → string
│   ├── notes           → text
│   ├── url             → string
│   ├── active          → boolean
│   ├── created_at
│   └── updated_at
│
└── credentials
    ├── id (PK)
    ├── user_id (FK)  → users.id
    ├── service_id (FK) → services.id
    ├── name
    ├── email
    ├── password      → encriptado AES-256
    ├── notes
    ├── active        → boolean
    ├── created_at
    └── updated_at

======================================

#### CHECKLIST FASES:

- [x] FASE 1 — Migrations          ✅
- [x] FASE 2 — Entities/DTOs
- [x] FASE 3 — Repositories
- [x] FASE 4 — Services
- [ ] FASE 5 — Controllers
- [ ] FASE 6 — Schemas Zod
- [ ] FASE 7 — RBAC
- [ ] FASE 8 — Rotas
- [ ] FASE 9 — Segurança (AES-256)
- [ ] FASE 10 — Testes	

##### CHECKLIST FASE 1: Migrations
=================================================================================
- [x] Migration: create-users (com função shared)
- [x] Migration: create-categories
- [x] Migration: create-services
- [x] Migration: create-credentials
- [x] npm run migrate:up ✅
- [x] Tabelas verificadas no banco ✅

***BANCO ESTÁ ASSIM:***
vaulthub
  ├── users        ✅
  ├── categories   ✅
  ├── services     ✅
  └── credentials  ✅

Função:  update_updated_at_column() ✅
Triggers: todas as tabelas          ✅
Índices:  todos criados             ✅

##### CHECKLIST FASE 2: Entities/DTOs
=================================================================================
- [x] User.ts							→ revisado (role + active)
-  [x] UserRepositoryInterface.ts
- [x] Category.ts  						→ criado
-  [x] CategoryRepositoryInterface.ts
- [x] Service.ts   						→ criado
-  [x] ServiceRepositoryInterface.ts
- [x] Credential.ts 					→ criado
-  [x] CredentialRepositoryInterface.ts
- [x] Account.ts   						→ criado (composição)
-  [x] AccountRepositoryInterface.ts

src/entities/
  ├── User
  |		├── User.ts        				← já existe (revisar)
  |		└── UserRepositoryInterface.ts
  ├── Category
  |		├── Category.ts    				← NOVO
  |		└── CategoryRepositoryInterface.ts
  ├── Service
  |		├── Service.ts     				← NOVO
  |		└── CategoryRepositoryInterface.ts
  ├── Credential
  |		├── Credential.ts     			← NOVO
  |		└── CredentialRepositoryInterface.ts
  └── Account
  		├── Account.ts     				← NOVO (composição)
  		└── AccountRepositoryInterface.ts

##### CHECKLIST FASE 3: Repositories
=================================================================================
- [x] CategoryRepository.ts   → criar
- [x] ServiceRepository.ts    → criar
- [x] CredentialRepository.ts → criar
- [x] UserRepository.ts       → revisar (role + active)

src/repositories/
  ├── UserRepository.ts        ← já existe (revisar)
  ├── CategoryRepository.ts    ← NOVO
  ├── ServiceRepository.ts     ← NOVO
  └── CredentialRepository.ts  ← NOVO

## ⚠️ ***PONTOS IMPORTANTES:***
```
1. COALESCE nas queries de UPDATE
   → Atualiza só campos enviados
   → Mantém valor antigo se não enviado

2. findAll e findById com JOIN
   → Composição feita no Repository
   → Service só descriptografa senha

3. password no findById
   → Retorna encriptado
   → Service descriptografa antes de retornar

4. active = TRUE nos findAll
   → Não retorna itens inativos
```

##### CHECKLIST FASE 4: Services
Category:
- [x] CategoryCreateService.ts
- [x] CategoryListService.ts
- [x] CategoryUpdateService.ts
- [x] CategoryDeleteService.ts

Service:
- [x] ServiceCreateService.ts
- [x] ServiceListService.ts
- [x] ServiceUpdateService.ts
- [x] ServiceDeleteService.ts

Account:
- [x] AccountCreateService.ts
- [x] AccountListService.ts
- [x] AccountReadService.ts
- [x] AccountUpdateService.ts
- [x] AccountDeleteService.ts

Crypto:
- [x] src/config/crypto/crypto.ts
- [x] CRYPTO_KEY no .env

## ***ONDE FICAM:***
src/services/
  ├── auth/          ← já existe
  ├── user/          ← já existe
  ├── category/      ← NOVO
  │   ├── CategoryCreateService.ts
  │   ├── CategoryListService.ts
  │   ├── CategoryUpdateService.ts
  │   └── CategoryDeleteService.ts
  ├── service/       ← NOVO
  │   ├── ServiceCreateService.ts
  │   ├── ServiceListService.ts
  │   ├── ServiceUpdateService.ts
  │   └── ServiceDeleteService.ts
  └── account/       ← NOVO
      ├── AccountCreateService.ts
      ├── AccountListService.ts
      ├── AccountReadService.ts
      ├── AccountUpdateService.ts
      └── AccountDeleteService.ts

##### CHECKLIST FASE 5: Controllers
=================================================================================
Auth: ok
User: ok
Category:
- [x] CategoryCreateController.ts
- [x] CategoryListController.ts
- [x] CategoryUpdateController.ts
- [x] CategoryDeleteController.ts

Service:
- [x] ServiceCreateController.ts
- [x] ServiceListController.ts
- [x] ServiceUpdateController.ts
- [x] ServiceDeleteController.ts

Account:
- [x] AccountCreateController.ts
- [x] AccountListController.ts
- [x] AccountReadController.ts
- [x] AccountUpdateController.ts
- [x] AccountDeleteController.ts


## ***ONDE FICAM:***
src/controllers/
  ├── ControllerInterface.ts
  ├── auth/       ← já existe
  │   ├── GetMeController.ts
  │   ├── LoginController.ts
  │   ├── SignupController.ts
  │   └── UpdateMeController.ts
  ├── user/       ← já existe
  │   ├── UserAllController.ts
  │   ├── UserCreateController.ts
  │   ├── UserDeleteController.ts
  │   ├── UserReadController.ts
  │   ├── UserStatusController.ts
  │   └── UserUpdateController.ts
  ├── category/   ← NOVO
  │   ├── CategoryCreateController.ts
  │   ├── CategoryListController.ts
  │   ├── CategoryUpdateController.ts
  │   └── CategoryDeleteController.ts
  ├── service/    ← NOVO
  │   ├── ServiceCreateController.ts
  │   ├── ServiceListController.ts
  │   ├── ServiceUpdateController.ts
  │   └── ServiceDeleteController.ts
  └── account/    ← NOVO
      ├── AccountCreateController.ts
      ├── AccountListController.ts
      ├── AccountReadController.ts
      ├── AccountUpdateController.ts
      └── AccountDeleteController.ts

##### CHECKLIST FASE 6: Schemas Zod
=================================================================================
- [x] CategorySchema.ts  → criar
- [x] ServiceSchema.ts   → criar
- [x] AccountSchema.ts   → criar
- [x] UserSchema.ts      → revisar
- [x] AuthSchema.ts      → revisar

src/schemas/
  ├── UserSchema.ts      ← já existe (revisar)
  ├── CategorySchema.ts  ← NOVO
  ├── ServiceSchema.ts   ← NOVO
  └── AccountSchema.ts   ← NOVO

## ***COMO USAR NAS ROTAS:***  
// Exemplo de uso (prévia da FASE 8)
import { createCategorySchema } from '@/schemas/CategorySchema';
import { createServiceSchema } from '@/schemas/ServiceSchema';
import { createAccountSchema } from '@/schemas/AccountSchema';

app.post('/', {
  preHandler: [
    authenticate,
    authorize('categories:create'),
    validateSchema(createCategorySchema),  // ← body
  ]
}, new CategoryCreateController().handle);

app.put('/:id', {
  preHandler: [
    authenticate,
    authorize('categories:update'),
    validateParamsSchema(uuidParamSchema),  // ← params
    validateSchema(updateCategorySchema),   // ← body
  ]
}, new CategoryUpdateController().handle);

##### CHECKLIST FASE 7: RBAC
=================================================================================
- [x] Atualizar role-permissions.ts
      → Adicionar permissions de categories
      → Adicionar permissions de services
      → Adicionar permissions de accounts
      → Revisar permissões por role

- [x] Verificar impactos:
      → LoginService.ts   (role singular)
      → UserRepository.ts (SELECT role)
      → authenticate.ts   (payload.role)
      
export type Role = 'admin' | 'manager' | 'staff';

export type Permission = cr_auth, crud_users, crud_categories, crud_services, crud_accounts

export const rolePermissions: Record<Role, Permission[]> = {
   admin => 
      [auth, users, categories, services, accounts] — ***controle total***

   manager => 
      Auth — ***leitura e edição do profile***
      Users — ***leitura e edição***
      Categories — ***sem delete***
      Services — ***sem delete***
      Accounts — ***sem delete***

   staff =>
      Auth — ***leitura e edição do profile***
      Users — ***sem acesso***
      Categories — ***somente leitura***
      Services — ***somente leitura***
      Accounts — ***controle total das suas próprias***
}

## ***VISÃO POR ROLE:***
                    admin    manager   staff
                    ─────    ───────   ─────
auth:read             ✅       ✅        ✅
auth:update           ✅       ✅        ✅

users:create          ✅       ❌        ❌
users:read            ✅       ✅        ❌
users:update          ✅       ❌        ❌
users:delete          ✅       ❌        ❌

categories:create     ✅       ✅        ❌
categories:read       ✅       ✅        ✅
categories:update     ✅       ✅        ❌
categories:delete     ✅       ❌        ❌

services:create       ✅       ✅        ❌
services:read         ✅       ✅        ✅
services:update       ✅       ✅        ❌
services:delete       ✅       ❌        ❌

accounts:create       ✅       ✅        ✅
accounts:read         ✅       ✅        ✅
accounts:update       ✅       ✅        ✅
accounts:delete       ✅       ❌        ✅

##### CHECKLIST FASE 8: Rotas
=================================================================================
- [x] demo.routes.ts         → criado
- [x] health.routes.ts       → criado
- [x] auth.routes.ts         → criado
- [x] users.routes.ts        → criado
- [x] categories.routes.ts   → criar
- [x] services.routes.ts     → criar
- [x] accounts.routes.ts     → criar
- [x] routes/index.ts        → atualizar (registrar novas rotas)

## ***ONDE FICAM:***
src/routes/
  ├── index.ts              ← atualizar
  ├── demo.routes.ts        ← já existe
  ├── health.routes.ts      ← já existe
  ├── auth.routes.ts        ← já existe
  ├── users.routes.ts       ← já existe
  ├── categories.routes.ts  ← NOVO
  ├── services.routes.ts    ← NOVO
  └── accounts.routes.ts    ← NOVO

## ***MAPA COMPLETO DE ROTAS:***
DEMO
   GET   /api/v1/health/ready     → rota demostração

HEALTH
   GET   /api/v1/health/live      → rota LIVENESS
   GET   /api/v1/health/ready     → rota READINESS

AUTH
  POST  /api/v1/auth/signup       → cadastrar usuário
  POST  /api/v1/auth/login        → autenticar
  GET   /api/v1/auth/me           → perfil logado

USERS
  GET   /api/v1/users             → listar usuários
  GET   /api/v1/users/:id         → buscar usuário
  POST  /api/v1/users             → criar usuário
  PUT   /api/v1/users/:id         → atualizar usuário
  PATCH /api/v1/users/:id/status  → toggle status

CATEGORIES
  GET   /api/v1/categories        → listar categorias
  POST  /api/v1/categories        → criar categoria
  PUT   /api/v1/categories/:id    → atualizar categoria
  DELETE /api/v1/categories/:id   → deletar categoria

SERVICES
  GET   /api/v1/services          → listar serviços
  GET   /api/v1/services?categoryId=uuid → filtrar por categoria
  POST  /api/v1/services          → criar serviço
  PUT   /api/v1/services/:id      → atualizar serviço
  DELETE /api/v1/services/:id     → deletar serviço

ACCOUNTS
  GET   /api/v1/accounts          → listar contas
  GET   /api/v1/accounts/:id      → buscar conta (com senha)
  POST  /api/v1/accounts          → criar conta
  PUT   /api/v1/accounts/:id      → atualizar conta
  DELETE /api/v1/accounts/:id     → deletar conta

##### CHECKLIST FASE 9: Segurança (AES-256)
=================================================================================
- [x] Criar src/config/crypto/crypto.ts
- [x] Atualizar envConfig.ts (adicionar CRYPTO_KEY no schema)
- [x] Gerar CRYPTO_KEY (node ou openssl)
- [x] Adicionar CRYPTO_KEY no .env
- [x] Testar encriptação/descriptografia
- [x] Verificar .env no .gitignore

## ***ONDE FICA:***
src/config/crypto/
  └── crypto.ts  ← NOVO

## ***SEGURANÇA — PONTOS IMPORTANTES:***
```
✅ CRYPTO_KEY nunca commita no Git
✅ .env no .gitignore
✅ IV (Initialization Vector) aleatório em cada encriptação
✅ Formato "iv:encrypted" permite descriptografar
✅ Key de 32 bytes (256 bits) = AES-256
✅ Al
```
## ***⚠️ PRODUÇÃO:***
# .env.production
CRYPTO_KEY=<chave-diferente-da-dev>


##### CHECKLIST FASE 10: Testes
=================================================================================
AUTH:
- [x] Signup novo usuário
- [x] Login admin
- [x] Login staff
- [x] Me (perfil)

CATEGORIES:
- [x] List (vazio inicial)
- [x] Create
- [x] List (com dados)
- [x] Update
- [x] Delete
- [x] Validação (sem title)
- [x] Conflito (duplicado)

SERVICES:
- [x] List all
- [x] List by category
- [x] Create
- [x] Update
- [x] Delete
- [x] Validação (URL inválida)
- [x] Conflito (duplicado na categoria)

ACCOUNTS:
- [x] Create
- [x] List (composição category + service)
- [x] Read (senha descriptografada)
- [x] Update
- [x] Delete
- [x] Validação (sem service_id)

RBAC:
- [x] Staff tenta criar categoria (403)
- [x] Staff tenta deletar service (403)
- [x] Staff cria account (200)
- [x] Staff lista accounts (200)

COMPOSIÇÃO:
- [x] List retorna category e service compostos
- [x] Read retorna senha descriptografada
- [x] Sem N+1 queries

SEGURANÇA:
- [x] Senha encriptada no banco
- [x] Senha descriptografada só no GET /:id
- [x] UUID inválido retorna 400
- [x] Token inválido retorna 401

## ***ONDE FICA:***
client.http  ← atualizar com novos endpoints

## ***client.http COMPLETO:***
- [x] client.http → revisado

## **ORDEM DE EXECUÇÃO:**
```
1. Signup admin
2. Login admin → captura token
3. Create category → captura categoryId
4. Create service → captura serviceId
5. Create account → captura accountId
6. Read account → verifica senha descriptografada
7. List accounts → verifica composição
8. Testes de validação
9. Testes de RBAC
10. Limpeza (delete tudo)
```



## ✅ **TODAS AS FASES CONCLUÍDAS!**
```
- [x] FASE 1  — Migrations
- [x] FASE 2  — Entities/DTOs
- [x] FASE 3  — Repositories
- [x] FASE 4  — Services
- [x] FASE 5  — Controllers
- [x] FASE 6  — Schemas Zod
- [x] FASE 7  — RBAC
- [x] FASE 8  — Rotas
- [x] FASE 9  — Segurança (AES-256)
- [x] FASE 10 — Testes
```

## **NOVAS FASES: Melhorias**
##### 🚀 IMPLEMENTAÇÃO — DTO + ADAPTER PATTERN
CHECKLIST:
- [x] Criar src/adapters/AccountAdapter.ts
- [x] Criar src/adapters/CategoryAdapter.ts
- [x] Criar src/adapters/ServiceAdapter.ts
- [x] Atualizar CredentialRepository.ts
- [x] Atualizar CategoryRepository.ts
- [x] Atualizar ServiceRepository.ts
- [x] Atualizar AccountListService.ts
- [x] Atualizar AccountReadService.ts
- [x] Atualizar CategoryListService.ts
- [x] Atualizar ServiceListService.ts
- [x] Testar no client.http

🗺️ ROADMAP VAULTHUB API

##### 🥇 FASE 11 — Upload de Imagem (MinIO)
Infraestrutura:
- [x] Adicionar MinIO no docker-compose.yml
- [x] Criar bucket "vaulthub-images" no console
- [x] Adicionar variáveis de ambiente (STORAGE_*)
- [x] Instalar libs (@aws-sdk/client-s3, @fastify/multipart, sharp)

Código:
- [x] infrastructure/storage/StorageService.ts
- [x] Adicionar STORAGE_* no envSchema (Zod)
- [x] Atualizar ServiceRepository (updateImage)
- [x] ServiceImageController.ts
- [x] Rota PATCH /services/:id/image
- [x] Atualizar ServiceAdapter (image URL)

Testes:
- [x] Upload de imagem válida
- [x] Upload de tipo inválido (deve dar 400)
- [x] Verificar URL salva no banco
- [x] Verificar imagem no console MinIO

**OBS: serviços de cloud storage**
- Estudar o proprio aws S3, cloudflare R2, backblaze e digitalOcean;


## ***RESUMO:***
Fase    Feature             Complexidade Impacto        Portfólio
11      Upload MinIO          🔴 Alta                   ⭐⭐⭐⭐⭐                      ✅ DONE
12      Testes (Vitest)       🟡 Média                  ⭐⭐⭐⭐⭐  ← Vitest            ✅ DONE
13      Coverage report       🟢 Baixa                  ⭐⭐⭐                          ✅ DONE
14      Documentação — Swagger🟡 Média                  ⭐⭐⭐⭐                        ✅ DONE
15      Docker — Container    🟡 Média                  ⭐⭐⭐⭐                        ✅ DONE

16      Deploy (completo)     🟢 Baixa                  ⭐⭐⭐⭐⭐                      
16.1    Github                🟢 Baixa                  ⭐⭐⭐      ← repositorio       ✅ DONE
16.2    imagekit.io           🟢 Baixa                  ⭐⭐⭐⭐    ← storage R2(Cloudflare R2) ✅ DONE        
16.3    Railway               🟢 Baixa                  ⭐⭐⭐⭐⭐  ← Hospedagem api        
16.4    Workflow CI/CD        🟢 Baixa                  ⭐⭐⭐⭐⭐  ← GitHub Actions    
<!-- 16      CI/CD - pipelines     🟢 Baixa                  ⭐⭐⭐⭐⭐  ← GitHub Actions    ✅ DONE -->
17      README                🟢 Baixa                  ⭐⭐⭐⭐⭐  

***menos critico:***
18      Busca/Filtro          🟡 Média                  ⭐⭐⭐⭐
19      Paginação             🟡 Média                  ⭐⭐⭐⭐
20      Toggle Active         🟢 Baixa                  ⭐⭐⭐
21      upload Avatar         🟡 Média                  ⭐⭐⭐
22      upload documento      🟡 Média                  ⭐⭐⭐

##### 🏅 FASE 12 — Testes Unitários (Vitest)
Setup:
- [x] Instalar vitest + @vitest/coverage-v8
- [x] jest.config.ts

Services (mock de repositories):

1. SignupService — checklist de testes
- [x] create file test SignupService.spec.ts
- [x] should throw if [name, email, password] is empty [VALIDAÇÕES DE ENTRADA]
- [x] should throw ConflictError if email already exists [REGRAS DE NEGÓCIO]
- [x] should not throw if email is not duplicated [REGRAS DE NEGÓCIO]
- [x] should hash password before saving [CONTRATO DE SEGURANÇA]
- [x] should never call repository.create with plain password [CONTRATO DE SEGURANÇA]
- [x] should return user without password field [CONTRATO DE RESPOSTA]
- [x] should return user data on success [CONTRATO DE RESPOSTA]

2. LoginService — checklist de testes    
- [x] create file LoginService.spec.ts
- [x] should throw if email is empty
- [x] should throw if password is empty
- [x] should throw if email not found
- [x] should throw if password is incorrect
- [x] should return token on success
- [x] should never return password in response

3. CategoryCreateService — checklist de testes    
- [x] create file CategoryCreateService.spec.ts
- [x] should throw if userId is empty
- [x] should throw if data.title is empty
- [x] should throw if category already exists
- [x] should create and return category on success

4. CategoryUpdateService — checklist de testes
- [x] create file CategoryUpdateService.spec.ts
- [x] should throw if userId is empty
- [x] should throw if categoryId is empty
- [x] should throw if data.title is empty
- [x] should throw if category is not found
- [x] should update category on success

5. CategoryListService — checklist de testes
- [x] create file CategoryListService.spec.ts
- [x] should throw if userId is empty
- [x] should list categories on success

6. CategoryDeleteService — checklist de testes
- [x] create file CategoryDeleteService.spec.ts
- [x] should throw if userId is empty
- [x] should throw if categoryId is empty
- [x] should throw if category is not found
- [x] should delete on success

##### 🏅 FASE 13 — Testes Integração (Vitest)
1. Signup.test.ts — checklist de testes
- [x] create file Signup.test.ts
- [x] should create user and return 201
- [x] should return 409 if email already exists
- [x] should return 400 if name is missing
- [x] should return 400 if email is invalid
- [x] should return 400 if password is too short

2. Login.test.ts — checklist de testes
- [x] create file Login.test.ts
- [x] should login and return 200 with token
- [x] should return 401 if email does not exist
- [x] should return 401 if password is incorrect
- [x] should return 400 if email is missing
- [x] should return 400 if password is missing

## Próximos passos ## ---------------------------------------------------------------------
- [x] Services do domínio Account
- [x] Services do domínio Service
- [x] Testes [Integração: auth, account, RBAC] [Unitarios: auth, category]
- [x] Coverage report
- [ ] Documentação — Swagger
- [ ] Docker — Containerizar a aplicação
- [ ] CI/CD — rodar os testes automaticamente no GitHub Actions
- [ ] README — documentar a arquitetura e como rodar o projeto



RESUMO:
### Auth
- [x] SignupService
- [x] LoginService

### Category
- [x] CategoryCreateService
- [x] CategoryUpdateService
- [x] CategoryListService
- [x] CategoryDeleteService

### Account (a fazer)
- [x] AccountCreateService — nunca salvar senha em plain text
- [x] AccountCreateService — nunca retornar senha na resposta
- [x] AccountReadService — não retornar conta de outro usuário
- [x] AccountDeleteService — não deletar conta de outro usuário

---

## Testes de Integração (parcialmente feitos)

### Auth (já feitos ✅)
- [x] Signup.test.ts
- [x] Login.test.ts

### Auth (a fazer)
- [x] GetMe.test.ts — retornar perfil sem senha
- [x] UpdateMe.test.ts — atualizar perfil sem expor senha

### Proteção de Rotas (a fazer)
- [ ] should return 401 if token is missing (Account, Category, Service)
- [ ] should return 401 if token is invalid (Account, Category, Service)
- [ ] should return 403 if user is not admin (UserAll, UserStatus, UserDelete)

### Isolamento de Dados (a fazer) ⚠️ crítico
- [x] Account — usuário A não vê dados do usuário B
- [x] Account — usuário A não edita dados do usuário B
- [x] Account — usuário A não deleta dados do usuário B
- [x] Category — usuário A não vê categorias do usuário B
- [x] Service — usuário A não vê serviços do usuário B

### RBAC (a fazer) ⚠️ crítico
- [x] admin pode desativar usuário
- [x] admin não pode se auto-desativar
- [x] admin não pode se auto-deletar
- [x] staff não acessa rotas de admin

### Account — core da aplicação (a fazer)
- [ ] should create account and return 201
- [ ] should return 200 with list of accounts
- [ ] should return 200 with account
- [ ] should update account and return 200
- [ ] should delete account and return 204


##### 🎖️ FASE 13 — README + Docker (Portfólio)
README.md:
- [ ] Badges (Node, TypeScript, PostgreSQL, Docker)
- [ ] Descrição do projeto
- [ ] Arquitetura (diagrama de pastas)
- [ ] Stack utilizada
- [ ] Padrões adotados
- [ ] Como rodar localmente
- [ ] Variáveis de ambiente
- [ ] Endpoints (tabela completa)
- [ ] Exemplos de request/response

Docker:
- [ ] Dockerfile (produção)
- [ ] docker-compose.prod.yml
- [ ] .dockerignore
- [ ] Health check


##### 🥈 FASE 14 — Paginação nas Listagens
Shared:
- [ ] Criar interface PaginationDTO
- [ ] Criar interface PaginatedResponse<T>
- [ ] Criar helper buildPagination()

Repositories:
- [ ] CategoryRepository.findAll() → paginado
- [ ] ServiceRepository.findAll() → paginado
- [ ] CredentialRepository.findAll() → paginado

Services:
- [ ] CategoryListService → paginado
- [ ] ServiceListService → paginado
- [ ] AccountListService → paginado

Schemas:
- [ ] paginationSchema (page, limit)

Testes:
- [ ] GET /categories?page=1&limit=10
- [ ] GET /services?page=1&limit=10
- [ ] GET /accounts?page=1&limit=10
- [ ] Verificar metadata (total, pages, current)

##### 🥉 FASE 15 — Busca/Filtro nas Listagens
Repositories:
- [ ] CategoryRepository → filtro por title
- [ ] ServiceRepository → filtro por title, categoryId
- [ ] CredentialRepository → filtro por name, email, serviceId, categoryId

Services:
- [ ] CategoryListService → search params
- [ ] ServiceListService → search params
- [ ] AccountListService → search params

Schemas:
- [ ] searchSchema (search, categoryId, serviceId)

Testes:
- [ ] GET /categories?search=email
- [ ] GET /services?search=gmail&categoryId=uuid
- [ ] GET /accounts?search=pessoal&categoryId=uuid
- [ ] Busca sem resultado (array vazio)

##### 🎗️ FASE 16 — Toggle Active
Repositories:
- [ ] CategoryRepository.toggleActive()
- [ ] ServiceRepository.toggleActive()
- [ ] CredentialRepository.toggleActive()

Services:
- [ ] CategoryToggleService.ts
- [ ] ServiceToggleService.ts
- [ ] AccountToggleService.ts

Controllers:
- [ ] CategoryToggleController.ts
- [ ] ServiceToggleController.ts
- [ ] AccountToggleController.ts

Rotas:
- [ ] PATCH /categories/:id/active
- [ ] PATCH /services/:id/active
- [ ] PATCH /accounts/:id/active

Testes:
- [ ] Toggle ativa → inativa
- [ ] Toggle inativa → ativa
- [ ] Verificar cascade (inativar service → credentials somem da lista)














%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%55
## Integração — Auth ✅ completo
- [x] Signup.test.ts
- [x] Login.test.ts
- [x] GetMe.test.ts
- [x] UpdateMe.test.ts

### GetMe.test.ts
- [x] should return 200 with user profile
- [x] should return 401 if token is missing
- [x] should return 401 if token is invalid
- [x] should return 401 if Authorization header has wrong format

### UpdateMe.test.ts
- [x] should update user and return 200
- [x] should return 409 if email already exists
- [x] should return 401 if token is missing
- [x] should return 401 if token is invalid
- [x] should return 401 if Authorization header has wrong format
- [x] should return 400 if email is invalid

## Integração — Account ✅ completo?

### AccountCreate.test.ts
- [x] should create account and return 201 
- [x] should return 404 if service not found
### AccountList.test.ts
- [x] should return 200 with list of accounts
- [x] should return empty list if no accounts
- [x] should not return accounts from another user ⚠️ crítico
### AccountRead.test.ts
- [x] should return 200 with account
- [x] should return 404 if account not found
- [x] should not return account from another user ⚠️ crítico
### AccountUpdate.test.ts
- [x] should update account and return 200
- [x] should return 404 if account not found
- [x] should not update account from another user ⚠️
### AccountDelete.test.ts
- [x] should delete account and return 204
- [x] should return 404 if account not found
- [x] should not delete account from another user ⚠️

### Integração — RBAC ✅ completo
- [x] staff não acessa rotas de admin
- [x] admin pode desativar usuário
- [x] admin não pode se auto-desativar
- [x] admin não pode se auto-deletar

## Pendentes

### Unitários
- [ ] AccountCreateService — nunca salvar senha em plain text
- [ ] AccountCreateService — nunca retornar senha na resposta
- [ ] AccountReadService — não retornar conta de outro usuário
- [ ] AccountDeleteService — não deletar conta de outro usuário

### Integração — Isolamento de Dados ⚠️ crítico
- [ ] Account — usuário A não vê dados do usuário B
- [ ] Account — usuário A não edita dados do usuário B
- [ ] Account — usuário A não deleta dados do usuário B
- [ ] Category — usuário A não vê categorias do usuário B
- [ ] Service — usuário A não vê serviços do usuário B

### Integração — RBAC ⚠️ crítico
- [ ] admin pode desativar usuário
- [ ] admin não pode se auto-desativar
- [ ] admin não pode se auto-deletar
- [ ] staff não acessa rotas de admin




------------------------------

# VaultHub — Checklist de Testes Principais

## Testes Unitários (já feitos ✅)

### Auth
- [x] SignupService
- [x] LoginService

### Category
- [x] CategoryCreateService
- [x] CategoryUpdateService
- [x] CategoryListService
- [x] CategoryDeleteService

### Account (a fazer)
- [x] AccountCreateService — nunca salvar senha em plain text
- [x] AccountCreateService — nunca retornar senha na resposta
- [x] AccountReadService — não retornar conta de outro usuário
- [x] AccountDeleteService — não deletar conta de outro usuário

---

## Testes de Integração (parcialmente feitos)

### Auth (já feitos ✅)
- [x] Signup.test.ts
- [x] Login.test.ts

### Auth (já feitos ✅)
- [x] GetMe.test.ts — retornar perfil sem senha
- [x] UpdateMe.test.ts — atualizar perfil sem expor senha

### Proteção de Rotas (a fazer)
- [ ] should return 401 if token is missing (Account, Category, Service)
- [ ] should return 401 if token is invalid (Account, Category, Service)
- [ ] should return 403 if user is not admin (UserAll, UserStatus, UserDelete)

### Isolamento de Dados (a fazer) ⚠️ crítico
- [ ] Account — usuário A não vê dados do usuário B
- [ ] Account — usuário A não edita dados do usuário B
- [ ] Account — usuário A não deleta dados do usuário B
- [ ] Category — usuário A não vê categorias do usuário B
- [ ] Service — usuário A não vê serviços do usuário B

### RBAC (a fazer) ✅ completo
- [x] admin pode desativar usuário
- [x] admin não pode se auto-desativar
- [x] admin não pode se auto-deletar
- [x] staff não acessa rotas de admin

### Account — core da aplicação (✅ completo)
- [x] should create account and return 201
- [x] should return 200 with list of accounts
- [x] should return 200 with account
- [x] should update account and return 200
- [x] should delete account and return 204





## Testes deixados pra depois ---------------------------------------
- São testes válidos mas não críticos para o VaultHub. Quando quiser voltar, é só pegar essa lista!

### Unitários
- [ ] AccountCreateService — nunca salvar senha em plain text
- [ ] AccountCreateService — nunca retornar senha na resposta
- [ ] AccountReadService — não retornar conta de outro usuário
- [ ] AccountDeleteService — não deletar conta de outro usuário

### Integração — Validações (400) não testadas
- [ ] Account — campos obrigatórios (service_id, name)
- [ ] Category — campos obrigatórios (title)
- [ ] Service — campos obrigatórios (category_id, title)
- [ ] User — campos obrigatórios (name, email, password)

### Integração — 401 não repetidos em cada módulo
- [ ] Account — token missing/invalid
- [ ] Category — token missing/invalid
- [ ] Service — token missing/invalid
- [ ] User — token missing/invalid

### Integração — CRUD completo não coberto
- [ ] Category — Create, List, Update, Delete
- [ ] Service — Create, List, Update, Delete, Image upload
- [ ] User — Read, Update





##### 🎖️ FASE 13 — Coverage Report (cobertura de testes)
Cobertura geral de 68%. Analisando o que importa:
✅ Bem coberto (core da aplicação)
src/services/account     100% ← perfeito
src/services/auth        95%  ← ótimo
src/services/category    100% ← perfeito
src/controllers/account  100% ← perfeito
src/controllers/auth     96%  ← ótimo
⚠️ Baixa cobertura (não crítico pro portfólio)
src/services/service     37%  ← não testamos Service
src/services/user        51%  ← parcialmente testado
src/controllers/category 37%  ← só Create foi testado
src/controllers/service  29%  ← só Create foi testado
❌ Zero cobertura (infraestrutura)
ErrorHandler.ts          0%
PostgresErrorAdapter.ts  0%
StorageService.ts        10%
Conclusão: o que realmente importa para o VaultHub — account, auth e category services — está com cobertura excelente. O restante é infraestrutura ou módulos que decidimos não cobrir.




##### 🎖️ FASE 14 — Documentação — Swagger
- [] escolha, 1.Swagger padrão ou 2.Swagger UI mais moderna? (2)
- [] npm install @fastify/swagger @scalar/fastify-api-reference zod-to-json-schema
- [] npm run dev
- [] Acessa no browser:: http://localhost:3333/docs


##### 🎖️ FASE 15 — Docker — Container 
- [x] Build de produção com tsup
- [x] Dockerfile multi-stage
- [x] .dockerignore
- [x] docker-compose.yml com todos os serviços
- [x] .env.production sem segredos expostos no compose
- [x] API respondendo dentro do container
- [x] Subndo a API: docker compose --env-file .env.production up -d
- [x] Testando a API: curl http://localhost:3333/docs

**Gerenciando o container com api em produção:**
*Ação*                *Como se faz*
Subir tudo            docker compose up -d (pelo CI/CD)
Atualizar a API       docker compose up -d --build api
Derrubar              docker compose down (sem -v)
Reset com dados       Nunca em produção — só com backup antes

***Conclusão***
- Os scripts do package.json ficam como estão — úteis para dev local. Em produção o CI/CD vai chamar o Docker Compose diretamente, sem passar pelo npm.







## Quais são as etapas de uma api profissional, padrão mercado de trabalho?
- *Boa pergunta para ter o benchmark correto. Vou separar por fases:*

## 1. Planejamento
* Levantamento de requisitos
* Definição de arquitetura (monolito, microsserviços, serverless)
* Escolha da stack
* Modelagem do banco de dados
* Design das rotas e contratos (OpenAPI first ou code first)

## 2. Desenvolvimento
* Estrutura de pastas e padrões (controllers, services, repositories)
* Autenticação e autorização (JWT, OAuth, RBAC)
* Validação de dados (entrada e saída)
* Tratamento de erros padronizado
* Logs estruturados

## 3. Testes
* Unitários
* Integração
* E2E (end-to-end)
* Coverage mínimo aceitável (mercado: 70~80%)

## 4. Documentação
* Documentação da API (Swagger/OpenAPI)
* README técnico
* Changelog

## 5. Segurança
* Rate limiting
* Sanitização de inputs
* Variáveis de ambiente (sem segredos no código)
* HTTPS
* Dependências auditadas (npm audit)
* CORS configurado corretamente

## 6. Build e Containerização
* Build de produção otimizado
* Dockerfile multi-stage
* Docker Compose (dev e prod)
* .dockerignore

## 7. CI/CD
* Pipeline automatizado (GitHub Actions, GitLab CI, etc)
* Rodar testes a cada PR
* Build e push de imagem Docker
* Deploy automatizado

## 8. Infraestrutura
* Escolha do ambiente (VPS, cloud, PaaS)
* Variáveis de ambiente de produção
* Banco de dados de produção
* Storage de produção
* Domínio e HTTPS (TLS)
* Reverse proxy (Nginx, Caddy)

## 9. Observabilidade
* Logs centralizados (Datadog, Grafana Loki, etc)
* Métricas (tempo de resposta, erros, uso de recursos)
* Alertas
* Health check endpoint (/health)

## 10. Manutenção
* Versionamento da API (/v1, /v2)
* Estratégia de migrations do banco
* Monitoramento de dependências desatualizadas
* Runbook (o que fazer quando algo quebra)
------------------------------------------------------------

###### 🎖️ FASE 15 — Onde seu projeto está nisso
*Etapa*	                        *Status*
Planejamento                   ✅
Desenvolvimento                ✅
Testes	                       ✅
Documentação da API            ✅
Segurança (parcial)            ✅ Rate limit, JWT, RBAC
Build e Containerização        🔄 em andamento
CI/CD	                         ⏳
Infraestrutura	               ⏳
Observabilidade	               ⏳
Manutenção	                   ⏳

***Seu projeto já tem uma base sólida. O que falta é a camada de entrega e operação — que é exatamente o DevOps.***

