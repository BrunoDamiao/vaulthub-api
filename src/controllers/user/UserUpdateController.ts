import { ControllerInterface } from '@/controllers/ControllerInterface'
import { FastifyRequest, FastifyReply } from 'fastify'
import { UserRepository } from '@/repositories/UserRepository'
import { UserUpdateDTO } from '@/entities/User/User'
import { UserUpdateServiceInterface, UserUpdateService } from '@/services/user/UserUpdateService'

export class UserUpdateController implements ControllerInterface {
    private userUpdateService: UserUpdateServiceInterface
    
    constructor(userUpdateService?: UserUpdateServiceInterface) { 
        this.userUpdateService = userUpdateService || new UserUpdateService(new UserRepository()); 
    }

    handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
        const { id } = req.params as {id: string};
        const data = req.body

        const users = await this.userUpdateService.exec(id, data as UserUpdateDTO)   
        
        return res.status(200).send({
            data: users 
        })
    }
}