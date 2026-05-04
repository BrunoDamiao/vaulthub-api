import { FastifyRequest, FastifyReply } from 'fastify';
import { AuthUser } from '@/security/auth/auth-user'
import { 
    TokenNotProvidedError,
    InvalidAuthHeaderError,
    TokenExpiredError,
    InvalidTokenError,
    UnauthorizedError,
 } from '@/core/errors/customized';
 import { Role } from '@/security/rbac/role-enum';

 /**
 * Payload esperado do JWT
 */
 interface JWTPayload {
  sub?: string;
  role?: Role;
  iat?: number;
  exp?: number;
}

/**
 * Middleware de autenticação JWT
 * Valida token e injeta dados do usuário em req.user
 */
export const authenticate = async ( req: FastifyRequest ) => {
    // 1. Valida se Authorization header existe
    const authHeader = req.headers.authorization;

    if (!authHeader) throw new TokenNotProvidedError();

    // 2. Valida formato Bearer
    if (!authHeader.startsWith('Bearer ')) throw new InvalidAuthHeaderError();

    try {
        // 3. 🔐 valida token - Verifica e decodifica o token
        await req.jwtVerify()

        /** 4. Valida payload */
        const payload = req.user as JWTPayload;

        // console.log('PAYLOAD:');
        // console.log(req.user);
        // console.log(payload);
        
        if (!payload?.sub || !payload?.role) throw new UnauthorizedError('Token sem dados obrigatórios');

        // 🎯 normaliza para o contrato do sistema
        const authUser: AuthUser = {
            sub: payload.sub,
            role: payload.role,
        };

        // 🔥 sobrescreve com contrato tipado
        req.user = authUser;
        /** */ 

    } catch (error: any) {
        // Se for erro que EU lancei, re-throw
        if (error instanceof UnauthorizedError) {
            throw error;  // ✅ Re-lança sem transformar
        }

        // Token expirado
        if (error.message?.includes('expired') || error.code === 'FST_JWT_EXPIRED') {
            throw new TokenExpiredError();
        }

        // Token inválido (assinatura errada, malformado, etc)
        throw new InvalidTokenError();
    }
}