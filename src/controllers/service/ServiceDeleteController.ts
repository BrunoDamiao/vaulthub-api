import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { ServiceRepository } from '@/repositories/ServiceRepository';
import { ServiceDeleteService, ServiceDeleteServiceInterface } from '@/services/service/ServiceDeleteService';

export class ServiceDeleteController implements ControllerInterface {
  private service: ServiceDeleteServiceInterface;

  constructor(service?: ServiceDeleteServiceInterface) {
    this.service = service || new ServiceDeleteService(new ServiceRepository());
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;
    const { id } = req.params as { id: string };

    await this.service.exec(userId, id);

    return res.status(204).send();
  };
}