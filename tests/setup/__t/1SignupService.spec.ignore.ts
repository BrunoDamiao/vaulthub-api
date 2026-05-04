import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SignupService } from './SignupService';
import { BadRequestError, ConflictError } from '@/core/errors/customized';
import { SignupDTO } from '@/entities/User/User';
import { skip } from 'node:test';

vi.mock('@/lib/hash/bcrypt', () => ({
    hashPassword: vi.fn().mockResolvedValue('hashed_password')
}))

const makeMockUser = {
    name: 'any_name',
    email: 'any_email',
    password: 'any_password',
    role: 'any_role'
}

const userRepositoryMock = {
    create: vi.fn(),
    findByEmail: vi.fn()
}

let service: SignupService
beforeEach(() => {
    vi.clearAllMocks()
    userRepositoryMock.create.mockResolvedValue({ 
        name: 'any', email: 'any', password: 'any_password', role: 'any_role'})
    service = new SignupService(userRepositoryMock as any)
})


describe('SignUpServer', () => {

    /**
     * Testes unitários - SignupService
     * 
     * Decisão arquitetural: o Service protege o domínio independente
     * de outras camadas (Zod, middlewares, etc).
     * 
     * Padrões de assertion disponíveis:
     *   Opção A — tipo do erro:       .rejects.toBeInstanceOf(BadRequestError)
     *   Opção B — mensagem do erro:   .rejects.toThrow('mensagem')
     *   Opção C — props do erro:      .rejects.toMatchObject({ statusCode: 400 })
     */

    // ── Validações de entrada ──────────────────────────────────────────────
    
    it('should throw BadRequestError if name is empty', async () => {
        const mockUser = { email: 'any_email', password: 'any_password' }
        const sut = service.exec(mockUser as SignupDTO);        
        await expect(sut).rejects.toBeInstanceOf(BadRequestError);
        // await expect(sut).rejects.toThrow('Dados inválido ou vazio')
    });

    it('should return message "Email inválido" if email is empty', async () => {
        const mockUser = { name: 'any_name',password: 'any_password' }
        const sut = service.exec(mockUser as any);
        await expect(sut).rejects.toMatchObject({ 
            statusCode: 400,
            message: 'Email inválido',
            name: 'BadRequestError'
        })
    });

    it('should throw if password is empty', async () => {
        const mockUser = { name: 'any_name', email: 'any_email'}
        const sut = service.exec(mockUser as any);        
        await expect(sut).rejects.toThrow('Dados inválido ou vazio');
    });

    // ── Regras de negócio ─────────────────────────────────────────────────

    it('should throw ConflictError if email already exists', async () => {        
        userRepositoryMock.findByEmail.mockResolvedValue({id: 'any_id', name: 'any_name'})
        const sut = service.exec(makeMockUser as SignupDTO);        
        // await expect(sut).rejects.toThrow('Email já cadastrado');
        await expect(sut).rejects.toBeInstanceOf(ConflictError);
    });

    it('should not throw if email is not duplicated', async () => {        
        userRepositoryMock.findByEmail.mockResolvedValueOnce(null)
        const sut = service.exec(makeMockUser as SignupDTO);        
        await expect(sut).resolves.not.toThrow()
    });

    // ── Contrato de segurança ─────────────────────────────────────────────

    it('hould hash password before saving', async () => {        
        userRepositoryMock.findByEmail.mockResolvedValueOnce(null)
        await service.exec(makeMockUser as SignupDTO);

        expect(userRepositoryMock.create).toHaveBeenCalledWith(
            expect.objectContaining({ password: 'hashed_password' })
        )
        const createArgs = userRepositoryMock.create.mock.calls[0][0]
        // console.log('createArgs', createArgs)
        expect(createArgs.password).not.toBe('any_password',)
    });

    it('should never save plain password', async () => {
        userRepositoryMock.findByEmail.mockResolvedValueOnce(null)
        await service.exec(makeMockUser as SignupDTO)

        expect(userRepositoryMock.create).not.toHaveBeenCalledWith(
            expect.objectContaining({ password: 'any_password' })
        )
    })

    // ── Contrato de resposta ──────────────────────────────────────────────

    it('should return user without password field', async () => {
        userRepositoryMock.findByEmail.mockResolvedValueOnce(null)
        const result = await service.exec(makeMockUser as SignupDTO)

        expect(result).not.toHaveProperty('password')
    })

});