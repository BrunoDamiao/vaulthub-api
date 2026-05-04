import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { ServiceRepository } from '@/repositories/ServiceRepository';
import { CategoryRepository } from '@/repositories/CategoryRepository';
import { ServiceCreateService, ServiceCreateServiceInterface } from '@/services/service/ServiceCreateService';
import { CreateServiceDTO } from '@/entities/Service/Service';

export class ServiceCreateController implements ControllerInterface {
  private service: ServiceCreateServiceInterface;

  constructor(service?: ServiceCreateServiceInterface) {
    this.service = service || new ServiceCreateService(
      new ServiceRepository(),
      new CategoryRepository(),
    );
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;
    const data = req.body as CreateServiceDTO;

    const service = await this.service.exec(userId, data);

    return res.status(201).send({ data: service });
  };
}