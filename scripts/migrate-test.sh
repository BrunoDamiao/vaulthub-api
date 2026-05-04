#!/bin/bash
set -a
source .env.test
set +a
echo "DATABASE_SCHEMA=$DATABASE_SCHEMA"
echo "DATABASE_URL=$DATABASE_URL"
./node_modules/.bin/tsx ./node_modules/.bin/node-pg-migrate --f migrate.config.test.json $1