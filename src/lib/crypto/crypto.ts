// src/config/crypto/crypto.ts
import crypto from 'crypto';
import { config } from '@/config/env/envConfig';

const ALGORITHM = 'aes-256-cbc';
const KEY = Buffer.from(config.crypto.cryptoKey, 'hex');  // 32 bytes

/**
 * Encripta uma string usando AES-256-CBC
 * @param text - Texto em plain text
 * @returns String encriptada no formato "iv:encrypted"
 */
export function encrypt(text: string): string {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
  return `${iv.toString('hex')}:${encrypted.toString('hex')}`;
}

/**
 * Descriptografa uma string encriptada
 * @param text - String no formato "iv:encrypted"
 * @returns Texto em plain text
 */
export function decrypt(text: string): string {
  const [ivHex, encryptedHex] = text.split(':');
  const iv = Buffer.from(ivHex, 'hex');
  const encrypted = Buffer.from(encryptedHex, 'hex');
  const decipher = crypto.createDecipheriv(ALGORITHM, KEY, iv);
  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString('utf8');
}