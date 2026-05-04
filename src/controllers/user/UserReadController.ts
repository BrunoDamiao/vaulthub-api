import { FastifyRequest, FastifyReply } from "fastify"
import { ControllerInterface } from "@/controllers/ControllerInterface"
import { UserRepository } from "@/repositories/UserRepository"
import { UserReadService, UserReadServiceInterface } from "@/services/user/UserReadService"


export class UserReadController implements ControllerInterface {
    private userReadService: UserReadServiceInterface
    
    constructor (userReadService?: UserReadServiceInterface) {
        this.userReadService = userReadService || new UserReadService(new UserRepository())
    }

    handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
        
        const { id } = req.params as {id: string};
        const user = await this.userReadService.exec(id)

        return res.status(200).send({
            data: user
        });
        // ✅ 200 OK (padrão REST para GET)
    }
    
}