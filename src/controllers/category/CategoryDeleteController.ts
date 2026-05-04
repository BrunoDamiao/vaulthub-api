import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { CategoryRepository } from '@/repositories/CategoryRepository';
import { CategoryDeleteService, CategoryDeleteServiceInterface } from '@/services/category/CategoryDeleteService';

export class CategoryDeleteController implements ControllerInterface {
  private service: CategoryDeleteServiceInterface;

  constructor(service?: CategoryDeleteServiceInterface) {
    this.service = service || new CategoryDeleteService(new CategoryRepository());
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;
    const { id } = req.params as { id: string };

    await this.service.exec(userId, id);

    return res.status(204).send();
  };
}