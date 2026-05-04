#!/usr/bin/env bash
set -e

echo "🔵 Subindo infraestrutura (db + minio + adminer)..."
docker compose up -d db minioR2 adminer

echo "⏳ Esperando Postgres ficar healthy..."

until [ "$(docker inspect -f '{{.State.Health.Status}}' postgres-vaulthub)" = "healthy" ]; do
  sleep 2
done

echo "✅ Postgres pronto."

echo "⏳ Esperando MinIO ficar healthy..."

until [ "$(docker inspect -f '{{.State.Health.Status}}' minio-vaulthub)" = "healthy" ]; do
  sleep 2
done

echo "✅ MinIO pronto."

echo "📦 Rodando migrations..."
npm run migrate:up

echo "🪣 Criando bucket..."
npm run storage:createBucket

echo "🚀 Iniciando API em modo dev..."
npm run dev
