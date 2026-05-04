import { FastifyRequest, FastifyReply } from "fastify"
import { ControllerInterface } from "@/controllers/ControllerInterface"
import { UserAllService, UserAllServiceInterface } from "@/services/user/UserAllService"
import { UserRepository } from "@/repositories/UserRepository"

export class UserAllController implements ControllerInterface {
    private userAllService: UserAllServiceInterface
    
    constructor (userAllService?: UserAllServiceInterface) {
        this.userAllService = userAllService || new UserAllService(new UserRepository())
    }

    handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
        
        const users = await this.userAllService.exec()
        
        return res.status(200).send({ 
            data: users
        })            
    }
    
}