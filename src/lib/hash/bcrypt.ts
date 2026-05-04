import bcrypt from 'bcrypt';
import { config } from '@/config/env/envConfig';

const SALT_ROUNDS = config.crypto.bcryptSalt || 10;

/**
 * Hash de senha usando bcrypt
 * @param password - Senha em texto plano
 * @returns Hash da senha
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, Number(SALT_ROUNDS));
}

/**
 * Compara senha em texto plano com hash
 * @param password - Senha em texto plano
 * @param hash - Hash armazenado no banco
 * @returns true se as senhas coincidem
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}