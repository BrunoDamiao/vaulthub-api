import { AccountAdapter } from '@/adapters/AccountAdapter'; 
import { CredentialRepositoryInterface } from '@/entities/Credential/CredentialRepositoryInterface';
import { AccountListResponse } from '@/entities/Account/Account';

export interface AccountListServiceInterface {
  exec(userId: string): Promise<AccountListResponse[]>;
}

export class AccountListService implements AccountListServiceInterface {
  constructor(private readonly credentialRepository: CredentialRepositoryInterface) {}

  async exec(userId: string): Promise<AccountListResponse[]> {
    // return this.credentialRepo.findAll(userId);
    
    const dbRows = await this.credentialRepository.findAll(userId);
    // ✅ Adapter converte dados brutos → DTO
    return AccountAdapter.toListResponseArray(dbRows);
  }
}