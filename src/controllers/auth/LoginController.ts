import { FastifyRequest, FastifyReply } from 'fastify'
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { LoginService, LoginServiceInterface, SignTokenFn } from '@/services/auth/LoginService'
import { LoginDTO } from '@/entities/User/User'
import { UserRepository } from '@/repositories/UserRepository'
import { makeGenerateToken } from '@/security/auth/generateToken';

export default class LoginController implements ControllerInterface {
    private loginService: LoginServiceInterface
    
    constructor (loginService?: LoginServiceInterface) {
        this.loginService = loginService || new LoginService(new UserRepository())
    }

    handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
        const data = req.body as LoginDTO;

        // colocar '3m' || '7d' para 7 dias
        /*const generateToken: SignTokenFn = (userId: string, role: Role) =>
        req.server.jwt.sign(
            { sub: userId, role },
            { expiresIn: config.jwt.expiresIn }
        );*/
        const generateToken = makeGenerateToken(req.server.jwt)

        const users = await this.loginService.exec( data, generateToken );

        return res.status(200).send({ 
            data: users 
        })
    }
}