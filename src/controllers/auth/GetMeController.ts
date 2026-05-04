import { FastifyRequest, FastifyReply } from 'fastify'
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { getMeServiceInterface, ProfileService } from '@/services/auth/getMeService'
import { UserRepository } from '@/repositories/UserRepository'
import { NotFoundError } from '@/core/errors';

export default class GetMeController implements ControllerInterface {
    private profileService: getMeServiceInterface

    constructor(profileService?: getMeServiceInterface) {
        this.profileService = profileService || new ProfileService(new UserRepository())
    }

    handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {        
        const userId = req.user.sub;
        const user = await this.profileService.exec(userId)
        if (!user) throw new NotFoundError('Usuário nao encontrado');
        // const { password: _, ...userWithoutPassword } = data;
        const userWithoutPassword = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            active: user.active,
            created_at: user.createdAt,
            updated_at: user.updatedAt,
        }
        
        return res.status(200).send({ 
            data: userWithoutPassword
        })
    }
}
