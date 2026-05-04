import { CategoryAdapter } from '@/adapters/CategoryAdapter';
import { CategoryRepositoryInterface } from '@/entities/Category/CategoryRepositoryInterface';
import { CategoryResponse } from '@/entities/Category/Category';
import { BadRequestError } from '@/core/errors/customized';

export interface CategoryListServiceInterface {
  exec(userId: string): Promise<CategoryResponse[]>;
}

export class CategoryListService implements CategoryListServiceInterface {
  constructor(private readonly categoryRepository: CategoryRepositoryInterface) {}

  async exec(userId: string): Promise<CategoryResponse[]> {
    // Valida dados de entrada
    if (!userId) throw new BadRequestError('Usuário inválido')

    const dbRows = await this.categoryRepository.findAll(userId);
    
    // ✅ Adapter converte
    return CategoryAdapter.toResponseArray(dbRows);
  }
}