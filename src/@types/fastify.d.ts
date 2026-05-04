import 'fastify';
import '@fastify/jwt';
import { Role } from '@/security/auth/rbac/role-permissions';

declare module 'fastify' {
  interface FastifyRequest {
    user: {
      sub: string;
      role: Role;
    };
  }
}

declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: { sub: string; role: Role };
    user:    { sub: string; role: Role };
  }
}