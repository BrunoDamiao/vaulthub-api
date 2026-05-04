import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { CategoryRepository } from '@/repositories/CategoryRepository';
import { CategoryUpdateService, CategoryUpdateServiceInterface } from '@/services/category/CategoryUpdateService';
import { UpdateCategoryDTO } from '@/entities/Category/Category';

export class CategoryUpdateController implements ControllerInterface {
  private service: CategoryUpdateServiceInterface;

  constructor(service?: CategoryUpdateServiceInterface) {
    this.service = service || new CategoryUpdateService(new CategoryRepository());
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;
    const { id } = req.params as { id: string };
    const data = req.body as UpdateCategoryDTO;

    const category = await this.service.exec(userId, id, data);

    return res.status(200).send({ data: category });
  };
}