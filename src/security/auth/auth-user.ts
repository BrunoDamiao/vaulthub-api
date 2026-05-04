import { Role } from '@/security/rbac/role-enum';

export interface AuthUser {
  sub: string;
  role: Role;
}
