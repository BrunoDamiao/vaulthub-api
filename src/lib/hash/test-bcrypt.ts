// src/lib/hash/test-hash.ts
import { hashPassword, comparePassword } from '@/lib/hash/bcrypt';

async function test() {
  const password = 'minha-senha-secreta';

  console.log('Original:', password);

  const hashed = await hashPassword(password);
  console.log('Hashed:', hashed);

  const isMatch = await comparePassword(password, hashed);
  console.log('Match:', isMatch ? '✅' : '❌');

  const wrongMatch = await comparePassword('senha-errada', hashed);
  console.log('Wrong Match:', wrongMatch ? '❌' : '✅');
}

test();