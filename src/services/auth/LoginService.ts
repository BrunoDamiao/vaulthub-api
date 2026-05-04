import { LoginDTO, LoginResponse } from '@/entities/User/User'
import { UserRepositoryInterface } from '@/entities/User/UserRepositoryInterface';
import { BadRequestError, UnauthorizedError } from '@/core/errors/customized';
import { Role } from '@/security/rbac/role-enum';
import { comparePassword } from '@/lib/hash/bcrypt';

export type SignTokenFn = (userId: string, role: Role) => string;

/**
 * LoginService
 * Responsável por autenticar usuário e gerar token JWT
 * Recebe função de assinatura como dependência injetada
 */

export interface LoginServiceInterface {
    exec(data: LoginDTO, signToken: SignTokenFn): Promise<LoginResponse>
}

export class LoginService implements LoginServiceInterface {
    constructor(private readonly userRepository: UserRepositoryInterface) {}

    async exec(data: LoginDTO, signToken: SignTokenFn): Promise<LoginResponse> {

        // validações de entrada
        if (!data.email) throw new BadRequestError('Dados inválidos');
        if (!data.password) throw new BadRequestError('Dados inválidas');

        // valida data por email 
        const isUser = await this.userRepository.findByEmail(data.email)
        if (!isUser) throw new UnauthorizedError('Credenciais inválidas');
        
        // comparar password  
        const isPasswordValid = await comparePassword(data.password, isUser.password)
        if (!isPasswordValid) throw new UnauthorizedError('Credenciais inválidas');
        
        // gerar token
        const token = signToken(isUser.id, isUser.role);

        return {
            token,
            user: {
                id: isUser.id, 
                name: isUser.name,
                email: isUser.email,
                role: isUser.role
            }
        }
    
    }
}
