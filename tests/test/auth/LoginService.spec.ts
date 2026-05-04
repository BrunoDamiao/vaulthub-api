vi.mock('@/lib/hash/bcrypt', () => ({
    comparePassword: vi.fn().mockResolvedValue(false)
}))

import { describe, it, expect, vi, beforeEach, type Mock} from 'vitest';
import { LoginService, SignTokenFn } from '@/services/auth/LoginService';
import { LoginDTO } from '@/entities/User/User';
import { BadRequestError, UnauthorizedError } from '@/core/errors/customized';
import { comparePassword } from '@/lib/hash/bcrypt';

interface makeRepositoryInterface {
    findByEmail: Mock 
}

const makeLoginRepositoryMock = (): makeRepositoryInterface => ({
    findByEmail: vi.fn(),
})


describe('LoginServer', () => {

    let sut: LoginService
    let mockLogin: LoginDTO
    let signTokenfake: SignTokenFn
    let loginRepository: makeRepositoryInterface
    
    beforeEach(() => {
        vi.clearAllMocks()
        loginRepository = makeLoginRepositoryMock()
        loginRepository.findByEmail.mockResolvedValue({id: 'any_id', name: 'any_name', email: 'any_email', password: 'any_password', role: 'any_role'})
        signTokenfake = vi.fn().mockReturnValue('any_token')        
        mockLogin = { email: 'any_email', password: 'any_password' }  
        sut = new LoginService(loginRepository as any)
    })

    /*******************************************************|
     * Testes de Unitário - LoginServer                     |
     *******************************************************/ 

    it('should throw if email is empty', async () => {
        const mockLogin = { password: 'any_password' }
        await expect(sut.exec(mockLogin as LoginDTO, signTokenfake as SignTokenFn)).rejects.toBeInstanceOf(BadRequestError)
    });

    it('should throw if password is empty', async () => {
        const mockLogin = { email: 'any_email' }
        await expect(sut.exec(mockLogin as LoginDTO, signTokenfake as SignTokenFn)).rejects.toBeInstanceOf(BadRequestError)
    })

    it('should throw if email not found', async () => {
        loginRepository.findByEmail.mockResolvedValueOnce(null)
        await expect(sut.exec(mockLogin as LoginDTO, signTokenfake as SignTokenFn)).rejects.toBeInstanceOf(UnauthorizedError)
        expect(comparePassword).not.toHaveBeenCalled()
    })

    it('should throw if password is incorrect', async () => {
        await expect(sut.exec(mockLogin as LoginDTO, signTokenfake as SignTokenFn)).rejects.toBeInstanceOf(UnauthorizedError)
    })

    it('should return token on success', async () => {
        vi.mocked(comparePassword).mockResolvedValueOnce(true)
        const result = await sut.exec(mockLogin as LoginDTO, signTokenfake as SignTokenFn)        
        expect(result.token).toBeDefined()
        expect(result).toHaveProperty('token', 'any_token')
        // expect(result.token).toBe('any_token')
    })

    it('should never return password in response', async () => {
        vi.mocked(comparePassword).mockResolvedValueOnce(true)
        const result = await sut.exec(mockLogin as LoginDTO, signTokenfake as SignTokenFn)
        expect(result).toBeDefined()
        expect(result.user).not.toHaveProperty('password')
        expect(result).toEqual({
            token: 'any_token',
            user: {
                id: 'any_id', 
                name: 'any_name',
                email: 'any_email',
                role: 'any_role'
            }
        })
    })

})