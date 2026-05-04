import { SignupDTO, SignupResponse } from '@/entities/User/User'
import { UserRepositoryInterface } from '@/entities/User/UserRepositoryInterface';
import { BadRequestError, ConflictError } from '@/core/errors/customized';
import { hashPassword } from '@/lib/hash/bcrypt';

export interface SignupServiceInterface {
    exec(data: SignupDTO): Promise<SignupResponse>
}

export class SignupService implements SignupServiceInterface {
    
    constructor(private readonly userRepository: UserRepositoryInterface) {}

    async exec(data: SignupDTO): Promise<SignupResponse> {
        
        /**
         * VALIDAÇÕES DE ENTRADA:
         * - name, email, password
         * - email format invalid, required for lib zod in router 
        */
        if (!data.name) throw new BadRequestError('Dados inválido ou vazio');
        if (!data.email) throw new BadRequestError('Dados inválido ou vazio');
        if (!data.password) throw new BadRequestError('Dados inválido ou vazio');

        /**
         * REGRAS DE NEGÓCIO:
         * - email must be unique
        */
        const emailAlreadyExists = await this.userRepository.findByEmail(data.email)
        if (emailAlreadyExists) throw new ConflictError('Email já cadastrado');

        /**
         * CONTRATO DE SEGURANÇA:
         * - password must be encrypted
        */
        const hashedPassword = await hashPassword(data.password)
                
        /**
         * REGISTRO NO BANCO
        */
        const inscribed = await this.userRepository.create({ ...data, password: hashedPassword, role: 'staff' });


        /**
         * CONTRATO DE RESPOSTA:
         * - password must be hidden
        */
        const { password: _, ...response } = inscribed;
        return response;
    }
}