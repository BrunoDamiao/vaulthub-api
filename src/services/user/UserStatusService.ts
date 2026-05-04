import { UserRepositoryInterface } from '@/entities/User/UserRepositoryInterface';
import { ForbiddenError, NotFoundError } from '@/core/errors/customized';

interface ToggleStatusResponse {
    id: string;
    name: string;
    email: string;
    role: string;
    active: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface UserStatusServiceInterface {
    exec(id: string, adminId: string): Promise<ToggleStatusResponse>
}

export class UserStatusService implements UserStatusServiceInterface {
    constructor(private readonly userRepository: UserRepositoryInterface) {}

    async exec(userId: string, adminId: string): Promise<ToggleStatusResponse> {

        if (userId === adminId) throw new ForbiddenError('Atenção: Não pode alterar sua própria conta');
        
        const userExists = await this.userRepository.findById(userId)
        if (!userExists) throw new NotFoundError('Usuário não encontrado');

        // update status no banco
        const updated = await this.userRepository.toggleStatus(userExists.id);
        
        return {
            id: updated.id,
            name: updated.name,
            email: updated.email,
            role: updated.role,
            active: updated.active,
            createdAt: updated.created_at,
            updatedAt: updated.updated_at
        };
    
    }
}