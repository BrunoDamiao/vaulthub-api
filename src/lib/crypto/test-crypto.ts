// test-crypto.ts
import { encrypt, decrypt } from '@/config/crypto/crypto';

const original = 'minha-senha-super-secreta';

console.log('Original:', original);

const encrypted = encrypt(original);
console.log('Encriptado:', encrypted);

const decrypted = decrypt(encrypted);
console.log('Descriptografado:', decrypted);

console.log('Match:', original === decrypted ? '✅' : '❌');