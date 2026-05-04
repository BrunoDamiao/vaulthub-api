import { FastifyRequest, FastifyReply } from "fastify"
import { ControllerInterface } from "@/controllers/ControllerInterface"
import { UserRepository } from "@/repositories/UserRepository"
import { UserDeleteService, UserDeleteServiceInterface } from "@/services/user/UserDeleteService"


export class UserDeleteController implements ControllerInterface {
    private userDeleteService: UserDeleteServiceInterface
    
    constructor (userDeleteService?: UserDeleteServiceInterface) {
        this.userDeleteService = userDeleteService || new UserDeleteService(new UserRepository())
    }

    handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
        
        const { id } = req.params as {id: string};
        const adminId = req.user.sub;
        
        await this.userDeleteService.exec(id, adminId)

        return res.status(204).send();
        // ✅ 204 No Content (padrão REST para DELETE)
    }
    
}