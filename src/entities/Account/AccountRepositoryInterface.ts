import { Account, AccountDTO} from '@/entities/Account/Account'

export interface AccountRepositoryInterface {
    create(data: AccountDTO): Promise<Account> 
    // update(id: string, data: UserUpdateDTO): Promise<User> 
    // findAll(): Promise<User[]>
    // findById(id: string): Promise<User | null> 
    // findByEmail(email: string): Promise<User | null> 
    // deleteById(id: string): Promise<void>
}