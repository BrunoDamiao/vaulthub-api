import { FastifyRequest, FastifyReply } from 'fastify'
import { ControllerInterface } from '@/controllers/ControllerInterface'
import { SignupDTO } from '@/entities/User/User'
import { SignupService, SignupServiceInterface } from '@/services/auth/SignupService'
import { UserRepository } from '@/repositories/UserRepository'

export default class SignupController implements ControllerInterface {
    private signupService: SignupServiceInterface

    constructor(signupService?: SignupServiceInterface) {
        this.signupService = signupService || new SignupService(new UserRepository())
    }

    handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
        // já esta validado pelo middleware na rota;
        const data = req.body as SignupDTO

        const users = await this.signupService.exec(data)

        return res.status(201).send({ 
            data: users 
        })            
    }
}