vi.mock('@/lib/hash/bcrypt', () => ({
    //mockando o hash para o valor = 'hashed_password'
    hashPassword: vi.fn().mockResolvedValue('hashed_password')
}))

import { describe, it, expect, vi, beforeEach, type Mock} from 'vitest';
import { SignupService } from '@/services/auth/SignupService';
import { BadRequestError, ConflictError } from '@/core/errors/customized';
import { SignupDTO } from '@/entities/User/User';
import { hashPassword } from '@/lib/hash/bcrypt';


interface makeRepositoryInterface {
    create: Mock,
    findByEmail: Mock 
}

const makeUserRepositoryMock = (): makeRepositoryInterface => ({
    create: vi.fn(),
    findByEmail: vi.fn()
})

describe('SignUpServer', () => {
    
    let sut: SignupService
    let mockUser: SignupDTO
    let userRepository: makeRepositoryInterface
    
    beforeEach(() => {
        vi.clearAllMocks()
        userRepository = makeUserRepositoryMock()
        userRepository.findByEmail.mockResolvedValue(null)
        userRepository.create.mockResolvedValue({
            id: 'any_id', name: 'any', email: 'any', password: 'hashed_password', role: 'any_role', active: true, created_at: new Date(), updated_at: new Date()
        })
        mockUser = {
            name: 'any_name', email: 'any_email', password: 'any_password'
        }  
        sut = new SignupService(userRepository as any)
    })
    
    /***********************************************************|
     * Testes de Unitário - SignupService                       |
     * Decisão arquitetural: o Service protege o domínio        |
     * independentede outras camadas (Zod, middlewares, etc).   |
     ***********************************************************/ 

    /** Validações de entrada
     * - name, email, password by not empty
     */    
    it('should throw if name is empty', async () => {
        const mockUser = { email: 'any_email', password: 'any_password' }
        await expect(sut.exec(mockUser as SignupDTO)).rejects.toBeInstanceOf(BadRequestError)
    });

    it('should throw if email is empty', async () => {
        const mockUser = { name: 'any_name', password: 'any_password' }
        await expect(sut.exec(mockUser as any)).rejects.toMatchObject({ 
            statusCode: 400,
            message: 'Dados inválido ou vazio',
            name: 'BadRequestError'
        })
    })

    it('should throw if password is empty', async () => {
        const mockUser = { name: 'any_name', email: 'any_email' }
        await expect(sut.exec(mockUser as any)).rejects.toThrow();
        // await expect(sut.exec(mockUser as any)).rejects.toBeInstanceOf(BadRequestError)
    })


    /** Regras de negócio
     * - email must be unique
    */
    it('should throw if email already exists', async () => {
        userRepository.findByEmail.mockResolvedValueOnce({id: 'any_id', name: 'any_name', email: 'any_email'})
        await expect(sut.exec(mockUser as SignupDTO)).rejects.toThrow(ConflictError)
        // await expect(sut.exec(mockUser as SignupDTO)).rejects.toThrow(new ConflictError('Email já cadastrado'))
    })

    it('should not throw if email is not duplicated', async () => {
        await expect(sut.exec(mockUser as SignupDTO)).resolves.not.toThrow()
    })


    /** Contrato de segurança
     * - password must be encrypted before save
    */
    it('should HASH password before save', async () => {
        await sut.exec(mockUser as SignupDTO)        
        // Assert
        // verifica se o hashPassword foi chamado com a senha_input = any_password
        expect(vi.mocked(hashPassword)).toHaveBeenCalledWith(mockUser.password)
        // verifica se o create foi chamado com o password = 'hashed_password'
        expect(userRepository.create).toHaveBeenCalledWith(
            expect.objectContaining({ password: 'hashed_password' })
        )
    })

    it('should never save plain password', async () => {
        await sut.exec(mockUser as SignupDTO)        
        expect(userRepository.create).not.toHaveBeenCalledWith(
            expect.objectContaining({ password: 'any_password' })
        )
    })
        
    /** Contrato de resposta
     * - create user successfully
     * - user without password field
    */
   it('should create user successfully', async () => {
        const user = await sut.exec(mockUser as SignupDTO)
        // console.log(sut)
        // console.log(userRepository.create.mock.calls[0][0])
        // console.log(userRepository.findByEmail.mock.calls[0][0])
        expect(userRepository.create).toHaveBeenCalledTimes(1)
        expect(userRepository.findByEmail).toHaveBeenCalledWith(mockUser.email)
        expect(user).not.toHaveProperty('password')
    })

});