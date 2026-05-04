import { describe, it, expect, vi, beforeEach, type Mock} from 'vitest';
import { BadRequestError, NotFoundError } from '@/core/errors/customized';
import { CategoryUpdateService } from '@/services/category/CategoryUpdateService';
import { UpdateCategoryDTO } from '@/entities/Category/Category';

interface makeRepositoryInterface {
    findById: Mock,
    update: Mock 
}

const makeCategoryRepositoryMock = (): makeRepositoryInterface => ({
    findById: vi.fn(),
    update: vi.fn(),
})

describe('CategoryUpdateService', () => {

    let sut: CategoryUpdateService
    let userIdFake: string
    let categoryIdFake: string
    let categoryDataFake: UpdateCategoryDTO
    let categoryRepository: makeRepositoryInterface
    
    beforeEach(() => {
        vi.clearAllMocks()
        userIdFake = 'any_user_id'
        categoryIdFake = 'any_category_Id'
        categoryDataFake = { title: 'any_title', notes: 'any_notes' }
        categoryRepository = makeCategoryRepositoryMock()
        categoryRepository.findById.mockResolvedValue({ id: 'any_id', title: 'any_title' })
        categoryRepository.update.mockResolvedValue({ id: 'any_id', title: 'any_title' })
        sut = new CategoryUpdateService(categoryRepository as any)
    })

    // testando os inputs de entrada com it.each
    it.each([
        ['userId',      '',             'any_category_id',  { title: 'any_title' }],
        ['categoryId',  'any_user_id',  '',                 { title: 'any_title' }],
        ['data.title',  'any_user_id',  'any_category_id',  { title: '' }],
    ])('should throw if %s is empty', async (_, userId, categoryId, data) => {
        await expect(sut.exec(userId, categoryId, data)).rejects.toBeInstanceOf(BadRequestError)
        expect(categoryRepository.update).not.toHaveBeenCalled()
    })

    it('should throw if category is not found', async () => {
        categoryRepository.findById.mockResolvedValue(null)
        await expect(sut.exec(userIdFake as string, categoryIdFake as string, categoryDataFake as UpdateCategoryDTO)).rejects.toBeInstanceOf(NotFoundError)
        expect(categoryRepository.update).not.toHaveBeenCalled()
    });

    it('should update category', async () => {
        const result = await sut.exec(userIdFake as string, categoryIdFake as string, categoryDataFake as UpdateCategoryDTO)        
        expect(categoryRepository.update).toHaveBeenCalledWith(categoryIdFake, categoryDataFake)
        expect(result).toEqual({ id: 'any_id', title: 'any_title' })
    });
})