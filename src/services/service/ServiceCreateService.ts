import { NotFoundError, ConflictError } from '@/core/errors/customized';
import { ServiceRepositoryInterface } from '@/entities/Service/ServiceRepositoryInterface';
import { CategoryRepositoryInterface } from '@/entities/Category/CategoryRepositoryInterface';
import { CreateServiceDTO, ServiceResponse } from '@/entities/Service/Service';

export interface ServiceCreateServiceInterface {
  exec(userId: string, data: CreateServiceDTO): Promise<ServiceResponse>;
}

export class ServiceCreateService implements ServiceCreateServiceInterface {
  constructor(
    private readonly serviceRepository: ServiceRepositoryInterface,
    private readonly categoryRepository: CategoryRepositoryInterface,
  ) {}

  async exec(userId: string, data: CreateServiceDTO): Promise<ServiceResponse> {
    // Valida se categoria existe e pertence ao usuário
    const category = await this.categoryRepository.findById(userId, data.category_id);
    if (!category) throw new NotFoundError('Categoria não encontrada');

    // Valida duplicata
    const exists = await this.serviceRepository.findByTitle(userId, data.category_id, data.title);
    if (exists) throw new ConflictError('Serviço já existe nesta categoria');

    const service = await this.serviceRepository.create(userId, data);

    return {
      id: service.id,
      category_id: service.category_id,
      title: service.title,
      image: service.image,
      url: service.url,
      notes: service.notes,
      active: service.active,
      created_at: service.created_at,
      updated_at: service.updated_at,
    };
  }
}