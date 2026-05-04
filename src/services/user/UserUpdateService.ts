import { UserRepositoryInterface } from '@/entities/User/UserRepositoryInterface';
import { NotFoundError } from '@/core/errors/customized/index';
import { UserUpdateDTO } from '@/entities/User/User';

interface UserUpdateResponse {
    id: string;
    name: string;
    email: string;
    role: string;
    active: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface UserUpdateServiceInterface {
    exec(id: string, data: UserUpdateDTO): Promise<UserUpdateResponse>
}

export class UserUpdateService implements UserUpdateServiceInterface {
    constructor(private readonly userRepository: UserRepositoryInterface) {}

    async exec(userId: string, data: UserUpdateDTO): Promise<UserUpdateResponse> {

        const userExists = await this.userRepository.findById(userId)
        if (!userExists) throw new NotFoundError('Usuário não encontrado');

        // update status no banco
        const updated = await this.userRepository.update(userId, {
            ...data, role: data.role ?? userExists.role
        });
        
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