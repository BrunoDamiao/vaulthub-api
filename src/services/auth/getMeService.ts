import { UserRepositoryInterface } from '@/entities/User/UserRepositoryInterface';
import { NotFoundError } from '@/core/errors/customized';

interface ProfileResponse {
    id: string;
    name: string;
    email: string;
    password: string;
    role: string;
    active: boolean;
    updatedAt?: Date;
    createdAt?: Date;
}
export interface getMeServiceInterface {
    exec(data: string): Promise<ProfileResponse>
}

export class ProfileService implements getMeServiceInterface {
    constructor(private readonly userRepository: UserRepositoryInterface) {}

    async exec(id: string): Promise<ProfileResponse> {
        
        const user = await this.userRepository.findById(id)
        if (!user) throw new NotFoundError('Usuário não encontrado x');
        
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            password: user.password,
            role: user.role,
            active: user.active,
            updatedAt: user.updated_at,
            createdAt: user.created_at
        };
    
    }
}