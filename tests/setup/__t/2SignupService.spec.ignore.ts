vi.mock('@/lib/hash/bcrypt', () => ({
    //mockando o hash para o valor = 'hashed_password'
    hashPassword: vi.fn().mockResolvedValue('hashed_password')
}))

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SignupService } from '@/services/auth/SignupService';
import { BadRequestError, ConflictError } from '@/core/errors/customized';
import { SignupDTO } from '@/entities/User/User';
import { hashPassword } from '@/lib/hash/bcrypt';

describe('SignUpServer', () => {
    
    /**
     * Testes unitários - SignupService
     * Decisão arquitetural: o Service protege o domínio independente
     * de outras camadas (Zod, middlewares, etc).
     */

    /** Validações de entrada
     * - name, email, password
     * - email format invalid, required for lib zod in router
     */
    
    /** Regras de negócio
     * - email must be unique
    */
    it('should throw if email already exists', async () => {
        // Arrange
        const mockUser = { name: 'any_name', email: 'any_email', password: 'any_password' }
        const userRepositoryMock = {
            create: vi.fn(),
            findByEmail: vi.fn()
        }
        userRepositoryMock.findByEmail.mockResolvedValue({id: 'any_id', name: 'any_name'})
        const sut = new SignupService(userRepositoryMock as any)

        // Act(sut.exec) / Assert
        await expect(sut.exec(mockUser as SignupDTO)).rejects.toThrow(new ConflictError('Email já cadastrado'))
    })

    it('should not throw if email is not duplicated', async () => {
        // Arrange
        const mockUser = { name: 'any_name', email: 'any_email', password: 'any_password' }
        const userRepositoryMock = {
            create: vi.fn(),
            findByEmail: vi.fn()
        }
        //setting the value of findByEmail to return null
        userRepositoryMock.findByEmail.mockResolvedValue(null)
        
        //setting create to return a user
        userRepositoryMock.create.mockResolvedValue({ 
            name: 'any', email: 'any', password: 'any_password', role: 'any_role'
        })
        const sut = new SignupService(userRepositoryMock as any)

        // Act(sut.exec) / Assert
        await expect(sut.exec(mockUser as SignupDTO)).resolves.not.toThrow()
    })


    /** Contrato de segurança
     * - password must be encrypted before save
    */
    it('should HASH password before save', async () => {
        // Arrange
        // crie os inputs de entrada
        const mockUser = { name: 'any_name', email: 'any_email', password: 'any_password' }
        // crie o repsositoryMock com 2 fns
        const userRepositoryMock = {
            create: vi.fn(),
            findByEmail: vi.fn()
        }
        // define o value de retorno de create = objeto user
        userRepositoryMock.create.mockResolvedValue({
            name: 'any', email: 'any', password: 'any_password', role: 'any_role'
        })
        // define o value de retorno de findByEmail = null
        userRepositoryMock.findByEmail.mockResolvedValue(null)
        const sut = new SignupService(userRepositoryMock as any)
        
        // Act
        // executa o service
        await sut.exec(mockUser as SignupDTO)
        
        // Assert
        // verifica se o hashPassword foi chamado com a senha_input = any_password
        expect(vi.mocked(hashPassword)).toHaveBeenCalledWith(mockUser.password)

        // verifica se o create foi chamado com o password = 'hashed_password'
        expect(userRepositoryMock.create).toHaveBeenCalledWith(
            expect.objectContaining({ password: 'hashed_password' })
        )
    })

    it('should never save plain password', async () => {
        const mockUser = { name: 'any_name', email: 'any_email', password: 'any_password' }
        const userRepositoryMock = {
            create: vi.fn(),
            findByEmail: vi.fn()
        }
        userRepositoryMock.create.mockResolvedValue({
            name: 'any', email: 'any', password: 'any_password', role: 'any_role'
        })
        userRepositoryMock.findByEmail.mockResolvedValue(null)
        const sut = new SignupService(userRepositoryMock as any)
        
        await sut.exec(mockUser as SignupDTO)
        
        expect(userRepositoryMock.create).not.toHaveBeenCalledWith(
            expect.objectContaining({ password: 'any_password' })
        )
    })
        
    /** Contrato de resposta
     * - create user successfully
     * - user without password field
    */
   it('should create user successfully', async () => {
        const userRepositoryMock = {
            create: vi.fn(),
            findByEmail: vi.fn()
        }
        const mockUser = {
            name: 'any_name', email: 'any_email', password: 'any_password'
        }
        userRepositoryMock.findByEmail.mockResolvedValue(null)
        userRepositoryMock.create.mockResolvedValue({
            id: 'any_id', name: 'any', email: 'any', password: 'hashed_password', role: 'any_role', active: true, created_at: new Date(), updated_at: new Date()
        })        
        const sut = new SignupService(userRepositoryMock as any)
        
        const user = await sut.exec(mockUser as SignupDTO)
        
        // console.log(sut)
        // console.log(userRepositoryMock.create.mock.calls[0][0])
        // console.log(userRepositoryMock.findByEmail.mock.calls[0][0])
        expect(userRepositoryMock.create).toHaveBeenCalledTimes(1)
        expect(userRepositoryMock.findByEmail).toHaveBeenCalledWith(mockUser.email)
        expect(user).not.toHaveProperty('password')
    })

});