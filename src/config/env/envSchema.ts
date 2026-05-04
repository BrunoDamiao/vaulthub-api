import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
   
  /** SERVER */
  API_NAME: z.string().default('vaulthub/v1'),
  PORT: z.coerce.number().default(3333),
  HOST: z.coerce.string().min(1).default('0.0.0.0'),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('debug'), /** LOG */

  /** DATABASE */
  DATABASE_TYPE: z.enum(['postgres', 'mysql', 'mongodb']).default('postgres'),
  DATABASE_URL: z.string().url(),
  DATABASE_SCHEMA: z.string().min(1, 'DATABASE_SCHEMA é obrigatória').toLowerCase().refine(
      (val) => ['public', 'api_v1', 'vaulthub', 'vaulthub_test'].includes(val),
      { message: 'Schema deve ser: public, api_v1, vaulthub ou vaulthub_test' }
    ),

  /** JWT */
  JWT_SECRET: z.string().min(32, 'JWT_SECRET é obrigatória'),
  JWT_EXPIRES_IN: z.string().min(2, 'JWT_EXPIRES_IN é obrigatória'),
  
  /** CRYPTO */
  BCRYPT_SALT: z.coerce.number().default(10),
  CRYPTO_KEY: z
    .string()
    .length(64, 'CRYPTO_KEY deve ter 64 caracteres hexadecimais (32 bytes)')
    .regex(/^[0-9a-fA-F]+$/, 'CRYPTO_KEY deve ser hexadecimal'),

  /** Storage (MinIO local → Cloudflare R2 produção) */
  STORAGE_ENDPOINT: z.string(),
  STORAGE_ACCESS_KEY: z.string(),
  STORAGE_SECRET_KEY: z.string(),
  STORAGE_BUCKET: z.string(),
  STORAGE_REGION: z.string().default('us-east-1'),
  STORAGE_URL_PUBLIC: z.string().url(),

  /** Storage ImageKit (produção) */
  IMAGEKIT_PRIVATE_KEY: z.string().optional(),
  IMAGEKIT_URL_ENDPOINT: z.string().url().optional(),
});
