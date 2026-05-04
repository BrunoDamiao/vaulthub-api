import { BadRequestError, NotFoundError } from '@/core/errors/customized';
import { CategoryRepositoryInterface } from '@/entities/Category/CategoryRepositoryInterface';

export interface CategoryDeleteServiceInterface {
  exec(userId: string, categoryId: string): Promise<void>;
}

export class CategoryDeleteService implements CategoryDeleteServiceInterface {
  constructor(private readonly categoryRepo: CategoryRepositoryInterface) {}

  async exec(userId: string, categoryId: string): Promise<void> {
    // Valida dados de entrada
    if (!userId) throw new BadRequestError('Usuário inválido')
    if (!categoryId) throw new BadRequestError('Categoria id obrigatório')

    // Valida se existe e pertence ao usuário
    const category = await this.categoryRepo.findById(userId, categoryId);
    if (!category) throw new NotFoundError('Categoria não encontrada');

    await this.categoryRepo.deleteById(categoryId);
  }
}