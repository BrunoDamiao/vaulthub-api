import { Role } from '@/security/rbac/role-enum';
import { NotFoundError } from '@/core/errors/customized';
import { UserRepositoryInterface } from '@/entities/User/UserRepositoryInterface';

interface UserReadResponse {
    id: string;
    name: string;
    email: string;
    role: Role;
    active: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface UserReadServiceInterface {
    exec(id: string): Promise<UserReadResponse>; 
}

export class UserReadService implements UserReadServiceInterface {
    constructor(private readonly userRepository: UserRepositoryInterface) {}

    async exec(id: string): Promise<UserReadResponse> {
        const user = await this.userRepository.findById(id);
        if (!user) throw new NotFoundError('Usuário não encontrado');
        
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            active: user.active,
            createdAt: user.created_at,
            updatedAt: user.updated_at,
        };
    }
}