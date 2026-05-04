import { BadRequestError, NotFoundError } from '@/core/errors/customized';
import { CategoryRepositoryInterface } from '@/entities/Category/CategoryRepositoryInterface';
import { UpdateCategoryDTO, CategoryResponse } from '@/entities/Category/Category';

export interface CategoryUpdateServiceInterface {
  exec(userId: string, categoryId: string, categoryData: UpdateCategoryDTO): Promise<CategoryResponse>;
}

export class CategoryUpdateService implements CategoryUpdateServiceInterface {
  constructor(private readonly categoryRepo: CategoryRepositoryInterface) {}

  async exec(userId: string, categoryId: string, categoryData: UpdateCategoryDTO): Promise<CategoryResponse> {

    // Valida dados de entrada
    if (!userId) throw new BadRequestError('Usuário inválido')
    if (!categoryId) throw new BadRequestError('ID obrigatório')
    if (!categoryData.title) throw new BadRequestError('Título obrigatório')
    
    // Valida se existe e pertence ao usuário
    const category = await this.categoryRepo.findById(userId, categoryId);
    if (!category) throw new NotFoundError('Categoria não encontrada');

    const updated = await this.categoryRepo.update(categoryId, categoryData);

    return {
      id: updated.id,
      title: updated.title,
      notes: updated.notes,
      active: updated.active,
      created_at: updated.created_at,
      updated_at: updated.updated_at,
    };
  }
}