import { ForbiddenError, NotFoundError } from '@/core/errors/customized';
import { UserRepositoryInterface } from '@/entities/User/UserRepositoryInterface';

export interface UserDeleteServiceInterface {
    exec(id: string, adminId: string): Promise<void>; 
}

export class UserDeleteService implements UserDeleteServiceInterface {
    constructor(private readonly userRepository: UserRepositoryInterface) {}

    async exec(id: string, adminId: string): Promise<void> {
        // 1. Impede admin de deletar a si mesmo
        if (id === adminId) throw new ForbiddenError('Atenção: Não pode excluir sua própria conta');

        // 2. Valida se usuário existe
        const user = await this.userRepository.findById(id);
        if (!user) throw new NotFoundError('Usuário não encontrado');

        // 3. Deleta
        await this.userRepository.deleteById(id);
               
    }
}