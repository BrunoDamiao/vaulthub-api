import {
  Service,
  CreateServiceDTO,
  UpdateServiceDTO
} from '@/entities/Service/Service';

export interface ServiceRepositoryInterface {
  create(userId: string, data: CreateServiceDTO): Promise<Service>;
  updateImage(id: string, imageUrl: string): Promise<Service>;
  
  update(id: string, data: UpdateServiceDTO): Promise<Service>;
  deleteById(id: string): Promise<void>;
  findById(userId: string, id: string): Promise<Service | null>;
  findByTitle(userId: string, categoryId: string, title: string): Promise<Service | null>;
  
  findAll(userId: string): Promise<any[]>; 
  findAllByCategory(userId: string, categoryId: string): Promise<any[]>;

}