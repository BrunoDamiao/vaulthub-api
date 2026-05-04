import { describe, it, expect, vi, beforeEach, type Mock} from 'vitest';
import { BadRequestError, NotFoundError } from '@/core/errors/customized';
import { CategoryDeleteService } from '@/services/category/CategoryDeleteService';

interface makeRepositoryInterface {
    findById: Mock,
    deleteById: Mock 
}

const makeCategoryRepositoryMock = (): makeRepositoryInterface => ({
    findById: vi.fn(),
    deleteById: vi.fn(),
})

describe('CategoryDeleteService', () => {

    let sut: CategoryDeleteService
    let userIdFake: string
    let categoryIdFake: string
    let categoryRepository: makeRepositoryInterface
    
    beforeEach(() => {
        vi.clearAllMocks()
        userIdFake = 'any_user_id'
        categoryIdFake = 'any_category_Id'
        categoryRepository = makeCategoryRepositoryMock()
        categoryRepository.findById.mockResolvedValue({ id: 'any_id', title: 'any_title' })
        categoryRepository.deleteById.mockResolvedValue( 'any_id' )
        sut = new CategoryDeleteService(categoryRepository as any)
    })

    // testando os inputs de entrada com it.each 
    it.each([
      ['userId',      '',             'any_category_id'],
      ['categoryId',  'any_user_id',  ''],
      ])('should throw if %s is empty', async (_, userId, categoryId) => {
        await expect(sut.exec(userId, categoryId)).rejects.toBeInstanceOf(BadRequestError)
        expect(categoryRepository.deleteById).not.toHaveBeenCalled()
        })
        
    it('should throw if category is not found', async () => {
        categoryRepository.findById.mockResolvedValue(null)
        await expect(sut.exec(userIdFake as string, categoryIdFake as string)).rejects.toBeInstanceOf(NotFoundError)
        expect(categoryRepository.deleteById).not.toHaveBeenCalled()
    });

    it('should delete on success', async () => {
      await sut.exec(userIdFake as string, categoryIdFake as string)
      expect(categoryRepository.deleteById).toHaveBeenCalledWith(categoryIdFake as string)
      expect(categoryRepository.deleteById).toHaveBeenCalledTimes(1)
      // expect(categoryRepository.deleteById).toBeDefined()
    })
})