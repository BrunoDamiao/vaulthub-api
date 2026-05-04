import { UserRepositoryInterface } from '@/entities/User/UserRepositoryInterface';
import { ConflictError, NotFoundError } from '@/core/errors/customized';
import { UserUpdateDTO } from '@/entities/User/User';

interface UpdateMeResponse {
    id: string;
    name: string;
    email: string;
    role: string;
    active: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface UpdateMeServiceInterface {
    exec(id: string, data: UserUpdateDTO): Promise<UpdateMeResponse>
}

export class UpdateMeService implements UpdateMeServiceInterface {
    constructor(private userRepository: UserRepositoryInterface) {}

    async exec(userId: string, data: UserUpdateDTO): Promise<UpdateMeResponse> {

        const user = await this.userRepository.findById(userId)
        if (!user) throw new NotFoundError('Usuário não encontrado');
        
        if (data.email !== user.email) {
            const emailExists = await this.userRepository.findByEmail(data.email);
            if (emailExists) throw new ConflictError('Email já está em uso');
        }

        // update no banco
        const updated = await this.userRepository.update(userId, data);
        
        // console.log(updated);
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