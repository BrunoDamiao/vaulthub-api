import { Role } from "@/security/rbac/role-enum";
import { rolePermissions } from "@/security/rbac/role-permissions";

export function isValidRole(role: string): role is Role {
    return Object.keys(rolePermissions).includes(role);
}