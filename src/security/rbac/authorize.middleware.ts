import { FastifyRequest } from 'fastify';
import { UnauthorizedError, ForbiddenError } from '@/core/errors/customized';
import { rolePermissions, Permission } from '@/security/rbac/role-permissions';
import { Role } from '@/security/rbac/role-enum';

/**
 * Middleware de Autorização RBAC
 * Verifica permissão do usuário com base roles-enum
 */
export function authorize(requiredPermission: Permission) {
  return async (request: FastifyRequest) => {
    
    const { user } = request;

    if (!user || !user.sub) throw new UnauthorizedError();

    
    // 2️⃣ Role inválida (configuração errada ou usuário corrompido)
    const permissions = rolePermissions[user.role];
    // const permissions = Role[user.role];
    
    if (!permissions) {
      throw new ForbiddenError('Perfil de acesso inválido');
    }

    // 3️⃣ Verificação de permissão
    const hasPermission = permissions.includes(requiredPermission);

    if (!hasPermission) {
      throw new ForbiddenError(
        'Acesso negado: sem permissão para acessar este recurso',
      );
    }
  };
}
