import { FastifyInstance } from 'fastify';
import { Role } from '../../src/security/rbac/role-enum';

export const generateTestToken = (
  app: FastifyInstance,
  sub: string = 'a0000000-0000-0000-0000-000000000001',
  role: Role = 'admin'
): string => {
  return app.jwt.sign({ sub, role });
}

/*
export function generateTestToken(
  app: FastifyInstance,
  sub: string = 'a0000000-0000-0000-0000-000000000001',
  role: Role = 'admin'
): string {
  return app.jwt.sign({ sub, role });
}
*/ 
