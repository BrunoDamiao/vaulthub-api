import { FastifyRequest, FastifyReply } from 'fastify'
import { ControllerInterface } from '@/controllers/ControllerInterface'
import { UserStatusService, UserStatusServiceInterface } from '@/services/user/UserStatusService'
import { UserRepository } from '@/repositories/UserRepository'

export class UserStatusController implements ControllerInterface {
    private userStatusService: UserStatusServiceInterface
    
    constructor(userStatusService?: UserStatusServiceInterface) { 
        this.userStatusService = userStatusService || new UserStatusService(new UserRepository()); 
    }

    handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
        const { id } = req.params as {id: string};
        const adminId = req.user.sub;  // ID do admin logado

        const users = await this.userStatusService.exec(id, adminId)   
        return res.status(200).send({
            data: users 
        })
    }
}





/*
**** RESUMO DO FLUXO *****
  
http POST http://localhost:3333/signup name='Bruno Silva' email='bruno@example.com' password='123456'

http POST http://localhost:3333/login email='bruno@example.com' password='123456'

TOKEN="Authorization:Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiQnJ1bm8gU2lsdmEiLCJlbWFpbCI6ImJydW5vQGV4YW1wbGUuY29tIiwic3ViIjoiYWZjZmVkMGEtNDcwYy00MzczLWJkZGYtZjcyNmQzMjNiYzk3IiwiaWF0IjoxNzY4MTc3ODUwLCJleHAiOjE3NjgxNzgwMzB9.L8PwCB2s18VnOQArduLe9yP_41Cq3tUcMfLpaZbkcGY"
 
http GET :3333/me "$TOKEN"
 
*/