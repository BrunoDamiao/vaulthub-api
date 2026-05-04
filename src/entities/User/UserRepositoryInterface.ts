import { User, UserCreateDTO, UserUpdateDTO } from "@/entities/User/User"

export interface UserRepositoryInterface {
    create(data: UserCreateDTO): Promise<User> 
    update(id: string, data: UserUpdateDTO): Promise<User> 
    findAll(): Promise<User[]>
    findById(id: string): Promise<User | null> 
    findByEmail(email: string): Promise<User | null> 
    deleteById(id: string): Promise<void>
    toggleStatus(id: string): Promise<User>
}

