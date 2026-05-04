import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { ServiceRepository } from '@/repositories/ServiceRepository';
import { ServiceListService, ServiceListServiceInterface } from '@/services/service/ServiceListService';

export class ServiceListController implements ControllerInterface {
  private service: ServiceListServiceInterface;

  constructor(service?: ServiceListServiceInterface) {
    this.service = service || new ServiceListService(new ServiceRepository());
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;
    const { categoryId } = req.query as { categoryId?: string };

    const services = await this.service.exec(userId, categoryId);

    return res.status(200).send({ data: services });
  };
}