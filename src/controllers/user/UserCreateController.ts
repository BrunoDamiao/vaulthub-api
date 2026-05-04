import { FastifyRequest, FastifyReply } from "fastify"
import { ControllerInterface }  from "@/controllers/ControllerInterface"
import { UserCreateDTO } from '@/entities/User/User';
import { UserCreateService, UserCreateServiceInterface } from "@/services/user/UserCreateService"
import { UserRepository } from "@/repositories/UserRepository"

export class UserCreateController implements ControllerInterface {
    private userCreateService: UserCreateServiceInterface
    
    constructor (userCreateService?: UserCreateServiceInterface) {
        this.userCreateService = userCreateService || new UserCreateService(new UserRepository())
    }

    handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
        const data = req.body
        const user = await this.userCreateService.exec(data as UserCreateDTO)
        
        return res.status(201).send({ 
            data: user
        })            
    }
    
}