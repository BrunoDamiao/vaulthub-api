import { UserRepositoryInterface } from '@/entities/User/UserRepositoryInterface';
import { BadRequestError, ConflictError } from '@/core/errors/customized';
import { Permission, rolePermissions } from '@/security/rbac/role-permissions';
import { Role } from '@/security/rbac/role-enum';
import { hashPassword } from '@/lib/hash/bcrypt';
import { UserCreateDTO, UserCreateResponse } from '@/entities/User/User';
import { isValidRole } from '@/lib/helper/isValidRole';

export interface UserCreateServiceInterface {
    exec(data: UserCreateDTO): Promise<UserCreateResponse>
}

export class UserCreateService implements UserCreateServiceInterface {
    constructor(private readonly userRepository: UserRepositoryInterface){}

    async exec(data: UserCreateDTO): Promise<UserCreateResponse> {
        // validar data por email 
        const emailAlreadyExists = await this.userRepository.findByEmail(data.email)
        if (emailAlreadyExists) throw new ConflictError('Email já cadastrado');
        
        // Criptografar password
        const hashedPassword = await hashPassword(data.password)
            
        // validar role
        if (!isValidRole(data.role as Role)) {
            throw new BadRequestError('Role inválida!');
        }

        // registrar no banco
        const user = await this.userRepository.create({ 
            name: data.name,
            email: data.email,
            password: hashedPassword,
            role: data.role
         });

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            active: user.active,
            updatedAt: user.updated_at
        };
    }
}