import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { ServiceRepository } from '@/repositories/ServiceRepository';
import { ServiceUpdateService, ServiceUpdateServiceInterface } from '@/services/service/ServiceUpdateService';
import { UpdateServiceDTO } from '@/entities/Service/Service';

export class ServiceUpdateController implements ControllerInterface {
  private service: ServiceUpdateServiceInterface;

  constructor(service?: ServiceUpdateServiceInterface) {
    this.service = service || new ServiceUpdateService(new ServiceRepository());
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;
    const { id } = req.params as { id: string };
    const data = req.body as UpdateServiceDTO;

    const service = await this.service.exec(userId, id, data);

    return res.status(200).send({ data: service });
  };
}