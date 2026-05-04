import { describe, it, expect, vi, beforeEach, type Mock} from 'vitest';
import { BadRequestError } from '@/core/errors/customized';
import { CategoryListService } from '@/services/category/CategoryListService';

interface makeRepositoryInterface {
    findAll: Mock
}

const makeCategoryRepositoryMock = (): makeRepositoryInterface => ({
    findAll: vi.fn()
})

describe('CategoryListService', () => {

    let sut: CategoryListService
    let userIdFake: string
    let categoryRepository: makeRepositoryInterface
    
    beforeEach(() => {
        vi.clearAllMocks()
        userIdFake = 'any_user_id'
        categoryRepository = makeCategoryRepositoryMock()
        categoryRepository.findAll.mockResolvedValue([
          { id: 'any_id', title: 'any_title', notes: 'any_notes', active: true}
        ])
        sut = new CategoryListService(categoryRepository as any)
    })

    it('should throw if userId is empty', async () => {
        await expect(sut.exec('' as string)).rejects.toBeInstanceOf(BadRequestError)
        expect(categoryRepository.findAll).not.toBeCalled()
    });
    
    it('should list categories on success', async () => {
      const result = await sut.exec(userIdFake)
      expect(result).toBeDefined()
      expect(result).toHaveLength(1)
      expect(categoryRepository.findAll).toHaveBeenCalledWith(userIdFake)
      expect(result).toMatchObject([
        { id: 'any_id', title: 'any_title', notes: 'any_notes', active: true }
      ])
    })
})