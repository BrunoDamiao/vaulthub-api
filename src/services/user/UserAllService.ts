import { Role } from '@/security/rbac/role-enum';
import { UserRepositoryInterface } from '@/entities/User/UserRepositoryInterface';

interface UserAllResponse {
    id: string;
    name: string;
    email: string;
    role: Role;
    active: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface UserAllServiceInterface {
    exec(): Promise<UserAllResponse[]>
}

export class UserAllService implements UserAllServiceInterface {
    constructor(private readonly userRepository: UserRepositoryInterface) {}

    async exec(): Promise<UserAllResponse[]> {

        const users = await this.userRepository.findAll();
        
        return users.map( user => ({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            active: user.active,
            createdAt: user.created_at,
            updatedAt: user.updated_at
        }))
    }
}