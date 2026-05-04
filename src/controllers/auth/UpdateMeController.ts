import { FastifyRequest, FastifyReply } from 'fastify'
import { ControllerInterface } from '@/controllers/ControllerInterface'
import { UpdateMeService, UpdateMeServiceInterface } from '@/services/auth/UpdateMeService'
import { UserUpdateDTO } from '@/entities/User/User'
import { UserRepository } from '@/repositories/UserRepository'

export default class UpdateMeController implements ControllerInterface {
    private updateMeService: UpdateMeServiceInterface
    
    constructor(updateMeService?: UpdateMeServiceInterface) { 
        this.updateMeService = updateMeService || new UpdateMeService(new UserRepository()); 
    }

    handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
        
        const userId = req.user.sub; // get userId from token
        const data = req.body as UserUpdateDTO

        const profile = await this.updateMeService.exec(userId, data)
        
        return res.status(200).send({ data: profile })
    }
}





/*
**** RESUMO DO FLUXO *****
  
http POST http://localhost:3333/signup name='Bruno Silva' email='bruno@example.com' password='123456'

http POST http://localhost:3333/login email='bruno@example.com' password='123456'

TOKEN="Authorization:Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiQnJ1bm8gU2lsdmEiLCJlbWFpbCI6ImJydW5vQGV4YW1wbGUuY29tIiwic3ViIjoiYWZjZmVkMGEtNDcwYy00MzczLWJkZGYtZjcyNmQzMjNiYzk3IiwiaWF0IjoxNzY4MTc3ODUwLCJleHAiOjE3NjgxNzgwMzB9.L8PwCB2s18VnOQArduLe9yP_41Cq3tUcMfLpaZbkcGY"
 
http GET :3333/me "$TOKEN"
 
*/