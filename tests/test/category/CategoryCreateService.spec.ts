import { describe, it, expect, vi, beforeEach, type Mock} from 'vitest';
import { CategoryCreateService } from '@/services/category/CategoryCreateService';
import { CreateCategoryDTO } from '@/entities/Category/Category';
import { BadRequestError, ConflictError } from '@/core/errors/customized';

interface makeRepositoryInterface {
    findByTitle: Mock,
    create: Mock 
}

const makeCategoryRepositoryMock = (): makeRepositoryInterface => ({
    findByTitle: vi.fn(),
    create: vi.fn(),
})

describe('CategoryCreateService', () => {

    let sut: CategoryCreateService
    let userIdFake: string
    let categorydataFake: CreateCategoryDTO
    let categoryRepository: makeRepositoryInterface
    
    beforeEach(() => {
        vi.clearAllMocks()
        categoryRepository = makeCategoryRepositoryMock()
        categoryRepository.findByTitle.mockResolvedValue({ title: 'any_title' })
        categoryRepository.create.mockResolvedValue({ id: 'any_id', title: 'any_title' })
        userIdFake = 'any_id'
        categorydataFake = { title: 'any_title', notes: 'any_notes' }  
        sut = new CategoryCreateService(categoryRepository as any)
    })

    it('should throw if id is empty', async () => {
        await expect(sut.exec('', categorydataFake as CreateCategoryDTO)).rejects.toBeInstanceOf(BadRequestError)
        expect(categoryRepository.create).not.toHaveBeenCalled()
    });

    it('should throw if data is empty', async () => {
        await expect(sut.exec(userIdFake as string, {} as CreateCategoryDTO)).rejects.toBeInstanceOf(BadRequestError)
        expect(categoryRepository.create).not.toHaveBeenCalled()
    });

    it('should throw if category already exists', async () => {
        await expect(sut.exec(userIdFake as string, categorydataFake as CreateCategoryDTO)).rejects.toBeInstanceOf(ConflictError)
        expect(categoryRepository.create).not.toHaveBeenCalled()
    });

    it('should create and return category on success', async () => {
        categoryRepository.findByTitle.mockResolvedValue(null)

        const result = await sut.exec(userIdFake as string, categorydataFake as CreateCategoryDTO)
        
        // await expect(sut.exec(userIdFake as string, dataFake as CreateCategoryDTO)).resolves.not.toThrow()
        expect(categoryRepository.create).toHaveBeenCalledWith(userIdFake, categorydataFake)
        expect(result).toMatchObject({ id: 'any_id', title: 'any_title' })
    });
})