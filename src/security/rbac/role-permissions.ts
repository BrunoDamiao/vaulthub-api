import { Role } from "@/security/rbac/role-enum";

export type Permission =
  // Auth
  | 'auth:read'
  | 'auth:update'
  // Users
  | 'users:create'
  | 'users:read'
  | 'users:update'
  | 'users:delete'
  // Categories
  | 'categories:create'
  | 'categories:read'
  | 'categories:update'
  | 'categories:delete'
  // Services
  | 'services:create'
  | 'services:read'
  | 'services:update'
  | 'services:delete'
  // Accounts (credentials)
  | 'accounts:create'
  | 'accounts:read'
  | 'accounts:update'
  | 'accounts:delete';

export const rolePermissions: Record<Role, Permission[]> = {
  admin: [
    // Auth — controle total
    'auth:read', 'auth:update',
    // Users — controle total
    'users:create', 'users:read', 'users:update', 'users:delete',
    // Categories — controle total
    'categories:create', 'categories:read', 'categories:update', 'categories:delete',
    // Services — controle total
    'services:create', 'services:read', 'services:update', 'services:delete',
    // Accounts — controle total
    'accounts:create', 'accounts:read', 'accounts:update', 'accounts:delete'
  ],
  manager: [
    // Auth — leitura e edição do profile
    'auth:read', 'auth:update',
    // Users — leitura e edição
    'users:read', 'users:update',
    // Categories — sem delete
    'categories:create', 'categories:read', 'categories:update',
    // Services — sem delete
    'services:create', 'services:read', 'services:update',
    // Accounts — sem delete
    'accounts:create', 'accounts:read', 'accounts:update'
  ],
  staff: [
    // Auth — leitura e edição do profile
    'auth:read', 'auth:update',
    // Users — sem acesso
    // Categories — somente leitura
    'categories:read',
    // Services — somente leitura
    'services:read',
    // Accounts — controle total das suas próprias
    'accounts:create', 'accounts:read', 'accounts:update', 'accounts:delete',
  ],
};
