import { NotFoundError } from '@/core/errors/customized';
import { UpdateServiceDTO, ServiceResponse } from '@/entities/Service/Service';
import { ServiceRepositoryInterface } from '@/entities/Service/ServiceRepositoryInterface';

export interface ServiceUpdateServiceInterface {
  exec(userId: string, id: string, data: UpdateServiceDTO): Promise<ServiceResponse>;
}

export class ServiceUpdateService implements ServiceUpdateServiceInterface {
  constructor(private readonly serviceRepository: ServiceRepositoryInterface) {}

  async exec(userId: string, id: string, data: UpdateServiceDTO): Promise<ServiceResponse> {
    // Valida se existe e pertence ao usuário
    const service = await this.serviceRepository.findById(userId, id);
    if (!service) throw new NotFoundError('Serviço não encontrado');

    const updated = await this.serviceRepository.update(id, data);

    return {
      id: updated.id,
      category_id: updated.category_id,
      title: updated.title,
      image: updated.image,
      url: updated.url,
      notes: updated.notes,
      active: updated.active,
      created_at: updated.created_at,
      updated_at: updated.updated_at,
    };
  }
}