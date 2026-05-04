import { NotFoundError } from '@/core/errors/customized';
import { ServiceRepositoryInterface } from '@/entities/Service/ServiceRepositoryInterface';

export interface ServiceDeleteServiceInterface {
  exec(userId: string, id: string): Promise<void>;
}

export class ServiceDeleteService implements ServiceDeleteServiceInterface {
  constructor(private readonly serviceRepo: ServiceRepositoryInterface) {}

  async exec(userId: string, id: string): Promise<void> {
    // Valida se existe e pertence ao usuário
    const service = await this.serviceRepo.findById(userId, id);
    if (!service) throw new NotFoundError('Serviço não encontrado');

    await this.serviceRepo.deleteById(id);
  }
}