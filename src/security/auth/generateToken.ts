import { JWT } from "@fastify/jwt";
import { Role } from "@/security/rbac/role-enum";
import { config } from "@/config/env/envConfig";


export const makeGenerateToken = (jwt: JWT) => (
    userId: string, 
    role: Role
): string => 
jwt.sign(
    { sub: userId, role },
    { expiresIn: config.jwt.expiresIn }
)