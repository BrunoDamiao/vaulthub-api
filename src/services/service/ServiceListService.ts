import { ServiceRepositoryInterface } from '@/entities/Service/ServiceRepositoryInterface';
import { ServiceResponse } from '@/entities/Service/Service';
import { ServiceAdapter } from '@/adapters/ServiceAdapter';

export interface ServiceListServiceInterface {
  exec(userId: string, categoryId?: string): Promise<ServiceResponse[]>;
}

export class ServiceListService implements ServiceListServiceInterface {
  constructor(private readonly serviceRepository: ServiceRepositoryInterface) {}

  async exec(userId: string, categoryId?: string): Promise<ServiceResponse[]> {
    const dbRows = categoryId
      ? await this.serviceRepository.findAllByCategory(userId, categoryId)
      : await this.serviceRepository.findAll(userId);

    // ✅ Adapter converte
    return ServiceAdapter.toResponseArray(dbRows);
  }
}