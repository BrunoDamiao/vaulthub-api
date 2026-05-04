import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { CategoryRepository } from '@/repositories/CategoryRepository';
import { CategoryListService, CategoryListServiceInterface } from '@/services/category/CategoryListService';

export class CategoryListController implements ControllerInterface {
  private service: CategoryListServiceInterface;

  constructor(service?: CategoryListServiceInterface) {
    this.service = service || new CategoryListService(new CategoryRepository());
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;

    const categories = await this.service.exec(userId);

    return res.status(200).send({ data: categories });
  };
}