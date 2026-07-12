# VaultHub API

**API RESTful para gerenciamento seguro de credenciais e senhas, com controle de acesso baseado em papéis (RBAC).**

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Fastify](https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white)](https://fastify.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

> **VaultHub** resolve o problema real de gerenciar dezenas de logins espalhados pela internet de forma organizada, segura e centralizada.

---

## ✨ Funcionalidades

- **Autenticação completa** com JWT, bcrypt e RBAC (Roles: admin, manager, staff)
- **Controle de acesso por papéis**: `admin`, `manager` e `staff`
- **Hierarquia inteligente**: Categories → Services → Accounts (Credentials)
- **Gerenciamento de serviços com upload de imagem** (MinIO S3 + ImageKit + Sharp)
- **Gerenciamento de contas com Criptografia forte** das senhas com **AES-256**
- **Rate limiting** por **rota**
- **Health check** (liveness e readiness)
- **Documentação interativa** com Swagger + Scalar

---

## 🛠 Tecnologias

- **Backend**: Node.js + TypeScript + Fastify
- **Banco de Dados**: PostgreSQL + node-pg-migrate
- **Validação**: Zod
- **Autenticação**: JWT + bcrypt
- **Armazenamento**: AWS S3 SDK (compatível com MinIO e Cloudflare R2)
- **Processamento de Imagens**: Sharp
- **Testes**: Vitest
- **Observabilidade**: Pino + Error Handling customizado
- **Infra**: Docker, Docker Compose, Multi-stage builds
- **Documentação**: Swagger + Scalar

---

## 🏗 Arquitetura

O projeto segue princípios de **Clean Architecture** com clara separação de responsabilidades:

```
src/
├── main/           # Inicialização do app e servidor
├── controllers/    # Camada de entrada HTTP
├── services/       # Regras de negócio
├── repositories/   # Acesso ao banco de dados
├── entities/       # Interfaces e entidades de domínio
├── schemas/        # Validações com Zod
├── middlewares/    # Auth, autorização, validação
├── routes/         # Registro de rotas
├── security/       # Autenticação JWT e autorização RBAC
├── docs/           # Configuração do Swagger
├── infrastructure/ # Banco, storage, logger, rate limit
└── config/         # Variáveis de ambiente
```

## 🔐 RBAC — Controle de Acesso

| Papel       | Nível de Acesso                          | Principais Restrições |
|-------------|------------------------------------------|-----------------------|
| `admin`     | **Total**                                | Nenhuma |
| `manager`   | **Alto** (sem exclusão)                  | Não pode deletar registros |
| `staff`     | **Limitado** (próprias contas)           | Só acessa seus próprios dados |

---

## 🌐 Rotas disponíveis

| Módulo | Prefixo | Acesso |
|---|---|---|
| Demo | `/api-vaulthub/v1` | Público |
| Health | `/api-vaulthub/v1/health` | Público |
| Auth | `/api-vaulthub/v1/auth` | Público |
| Usuários | `/api-vaulthub/v1/users` | Admin |
| Categorias | `/api-vaulthub/v1/categories` | Admin |
| Serviços | `/api-vaulthub/v1/services` | Admin |
| Contas | `/api-vaulthub/v1/accounts` | Autenticado |

---

## Documentação da API

A documentação interativa está disponível via Swagger/Scalar em:

```
http://localhost:3333/docs
```

---

## Pré-requisitos

- [Node.js](https://nodejs.org) v22+
- [Docker](https://www.docker.com) e Docker Compose
- [npm](https://www.npmjs.com) v10+

---

## 🚀 Como rodar localmente

### 1. Clone o repositório

```bash
git clone git@github.com:BrunoDamiao/vaulthub-api.git
cd vaulthub-api
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

```bash
cp .env.example .env
# Edite o .env com suas credenciais
```

### 4. Suba o ambiente completo (Banco + MinIO + Adminer)

```bash
npm run dev:full
```

Esse comando:
- Sobe a infraestrutura (PostgreSQL, MinIO, Adminer) via Docker
- Aguarda os serviços ficarem saudáveis
- Roda as migrations
- Cria o bucket no MinIO
- Inicia a API em modo de desenvolvimento com hot reload

A API estará disponível em: **http://localhost:3333**.

**Documentação interativa**: [http://localhost:3333/docs](http://localhost:3333/docs)
---

## Como rodar com Docker

### 1. Configure as variáveis de produção

Crie um arquivo `.env.production` na raiz do projeto com base no `.env.example`.

### 2. Suba todos os serviços

```bash
docker compose --env-file .env.production up -d
```

---

## Testes

```bash
# Todos os testes
npm run test:all

# Apenas unitários
npm run test:unit

# Apenas integração (modo watch)
npm run test:integration

# Coverage
npm run test:coverage
```

---

## Variáveis de Ambiente

Crie um arquivo `.env` baseado no `.env.example`. As principais variáveis são:

| Variável | Descrição |
|---|---|
| `NODE_ENV` | Ambiente (`development`, `test`, `production`) |
| `PORT` | Porta da API (padrão: `3333`) |
| `DATABASE_URL` | URL de conexão com o PostgreSQL |
| `DATABASE_SCHEMA` | Schema do banco (padrão: `vaulthub`) |
| `JWT_SECRET` | Chave secreta para geração de tokens JWT (mín. 32 caracteres) |
| `JWT_EXPIRES_IN` | Tempo de expiração do token (ex: `15m`, `1d`) |
| `CRYPTO_KEY` | Chave AES-256 para criptografia (64 caracteres hexadecimais) |
| `BCRYPT_SALT` | Rounds do bcrypt para hash de senhas (padrão: `10`) |
| `STORAGE_ENDPOINT` | Endpoint do storage (MinIO ou S3-compatible) |
| `STORAGE_ACCESS_KEY` | Chave de acesso do storage |
| `STORAGE_SECRET_KEY` | Chave secreta do storage |
| `STORAGE_BUCKET` | Nome do bucket |
| `STORAGE_URL_PUBLIC` | URL pública do storage |

---

## 📋 Scripts disponíveis

| Script | Descrição |
|---|---|
| `npm run dev` | Inicia a API em modo de desenvolvimento |
| `npm run dev:full` | Sobe infra + migrations + API em modo dev |
| `npm run build` | Gera o build de produção |
| `npm start` | Inicia a API a partir do build |
| `npm run test:all` | Roda todos os testes |
| `npm run test:coverage` | Gera relatório de cobertura |
| `npm run migrate:up` | Roda as migrations |
| `npm run migrate:down` | Reverte as migrations |
| `npm run infra:up` | Sobe apenas a infraestrutura (sem a API) |
| `npm run infra:down` | Derruba a infraestrutura |
| `npm run infra:reset` | Derruba a infraestrutura e apaga os volumes |

---

## 🔐 Segurança

- Senhas das credenciais criptografadas com **AES-256**
- JWT com tempo de expiração configurável
- Rate limiting
- Validação rigorosa de entrada (Zod)
- Proteção contra injeção SQL (Prepared Statements)
- Graceful Shutdown
- Health checks (liveness + readiness)

---

## 📊 Status do Projeto

**✅ Concluído**
- [x] Autenticação e Gestão de Usuários
- [x] CRUD completo (Categories, Services, Accounts)
- [x] Criptografia AES-256 das credenciais
- [x] Infraestrutura Docker completa
- [x] Testes + Documentação Swagger

**🔄 Em progresso / Planejado**
- [ ] Workflow CI/CD (GitHub Actions)
- [ ] Paginação e filtros avançados
- [ ] Frontend (React + React Native)
- [ ] Busca textual
- [ ] Toggle de visibilidade de senhas

---

## 🎯 Objetivos

Desenvolvido com o objetivo de:
1. Resolver um problema real (gestão de credenciais)
2. Demonstrar domínio de **arquitetura backend moderna**
3. Praticar **boas práticas de produção** (Clean Architecture, testes, Docker, segurança)

---

## 💡 Aprendizados e Destaques Técnicos

- Implementação de **Clean Architecture** em TypeScript
- Uso avançado de design patterns (Repository, Service, Factory)
- Criptografia em camada de aplicação (não só hash de senha)
- RBAC granular com middlewares reutilizáveis
- Infraestrutura reproduzível com Docker Compose
- Testes unitários e de integração
- Documentação interativa com Swagger

---

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

---

## 📄 Licença

Este projeto está sob a licença **ISC**.

---

**Desenvolvido por [Bruno Damião](https://github.com/BrunoDamiao)**

---

Feito com ❤️ e muito TypeScript.
