import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { CategoryRepository } from '@/repositories/CategoryRepository';
import { CategoryCreateService, CategoryCreateServiceInterface } from '@/services/category/CategoryCreateService';
import { CreateCategoryDTO } from '@/entities/Category/Category';

export class CategoryCreateController implements ControllerInterface {
  private service: CategoryCreateServiceInterface;

  constructor(service?: CategoryCreateServiceInterface) {
    this.service = service || new CategoryCreateService(new CategoryRepository());
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;
    const data = req.body as CreateCategoryDTO;

    const category = await this.service.exec(userId, data);

    return res.status(201).send({ data: category });
  };
}