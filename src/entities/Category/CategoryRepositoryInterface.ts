import {
  Category,
  CreateCategoryDTO,
  UpdateCategoryDTO
} from '@/entities/Category/Category';

export interface CategoryRepositoryInterface {
  create(userId: string, data: CreateCategoryDTO): Promise<Category>;
  update(id: string, data: UpdateCategoryDTO): Promise<Category>;
  deleteById(id: string): Promise<void>;
  findById(userId: string, id: string): Promise<Category | null>;
  findByTitle(userId: string, title: string): Promise<Category | null>;
  
  findAll(userId: string): Promise<any[]>; 
}