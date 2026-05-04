import { ConflictError, BadRequestError } from '@/core/errors/customized';
import { CategoryRepositoryInterface } from '@/entities/Category/CategoryRepositoryInterface';
import { CreateCategoryDTO, CategoryResponse } from '@/entities/Category/Category';

export interface CategoryCreateServiceInterface {
  exec(userId: string, data: CreateCategoryDTO): Promise<CategoryResponse>;
}

export class CategoryCreateService implements CategoryCreateServiceInterface {
  constructor(private readonly categoryRepository: CategoryRepositoryInterface) {}

  async exec(userId: string, data: CreateCategoryDTO): Promise<CategoryResponse> {
    
    // Valida dados de entrada
    if (!userId) throw new BadRequestError('Usuário inválido')
    if (!data.title) throw new BadRequestError('Título obrigatório')
    
      // Valida duplicata
    const exists = await this.categoryRepository.findByTitle(userId, data.title);
    if (exists) throw new ConflictError('Categoria já existe');

    const category = await this.categoryRepository.create(userId, data);

    return {
      id: category.id,
      title: category.title,
      notes: category.notes,
      active: category.active,
      created_at: category.created_at,
      updated_at: category.updated_at,
    };
  }
}