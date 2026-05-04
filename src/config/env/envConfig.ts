import 'dotenv/config';
import { envSchema } from '@/config/env/envSchema';

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error('❌ Erro nas variáveis de ambiente');
  console.error(parsedEnv.error.format());
  process.exit(1);
}

export const config = {
  env: parsedEnv.data.NODE_ENV,
    
  server: {
    apiName: parsedEnv.data.API_NAME,
    port: parsedEnv.data.PORT,
    host: parsedEnv.data.HOST,
    logLevel: parsedEnv.data.LOG_LEVEL,
  },

  db: {
    type: parsedEnv.data.DATABASE_TYPE,
    url: parsedEnv.data.DATABASE_URL,
    schema: parsedEnv.data.DATABASE_SCHEMA,
  },

  jwt: {
    secret: parsedEnv.data.JWT_SECRET,
    expiresIn: parsedEnv.data.JWT_EXPIRES_IN || '1d' // ← 3 minutos / '7d' = 7 dias
  },

  crypto: {
    /** O salt não deve esta aqui, isso e dominio; */
    bcryptSalt: parsedEnv.data.BCRYPT_SALT,
    cryptoKey: parsedEnv.data.CRYPTO_KEY,
  },

  storage: {
    endpoint: parsedEnv.data.STORAGE_ENDPOINT,
    accessKey: parsedEnv.data.STORAGE_ACCESS_KEY,
    secretKey: parsedEnv.data.STORAGE_SECRET_KEY,
    bucket: parsedEnv.data.STORAGE_BUCKET,
    region: parsedEnv.data.STORAGE_REGION,
    urlPublic: parsedEnv.data.STORAGE_URL_PUBLIC,
  },

  imageKit: {
    privateKey: parsedEnv.data.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: parsedEnv.data.IMAGEKIT_URL_ENDPOINT,
  },

};