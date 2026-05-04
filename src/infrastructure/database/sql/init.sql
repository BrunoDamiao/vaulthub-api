-- sql/init.sql
CREATE SCHEMA IF NOT EXISTS vaulthub;

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS vaulthub.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(255) NOT NULL DEFAULT 'staff',
    active BOOLEAN NOT NULL DEFAULT TRUE, -- Adicionado um padrão útil
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índice para busca por email
CREATE INDEX idx_users_email ON vaulthub.users(email);

-- Procedimento para limpar as tabelas
-- TRUNCATE TABLE vaulthub.users;
-- TRUNCATE TABLE vaulthub.users CASCADE;