import { NotFoundError } from '@/core/errors/customized/index';
import { CredentialRepositoryInterface } from '@/entities/Credential/CredentialRepositoryInterface';
import { AccountResponse } from '@/entities/Account/Account';
import { AccountAdapter } from '@/adapters/AccountAdapter'; 
// import { decrypt } from '@/config/crypto/crypto';

export interface AccountReadServiceInterface {
  exec(userId: string, id: string): Promise<AccountResponse>;
}

export class AccountReadService implements AccountReadServiceInterface {
  constructor(private readonly credentialRepository: CredentialRepositoryInterface) {}

  async exec(userId: string, id: string): Promise<AccountResponse> {
    
    const dbRow = await this.credentialRepository.findById(userId, id);
    if (!dbRow) throw new NotFoundError('Conta não encontrada');
    
    // ✅ Adapter converte dados brutos → DTO (com senha descriptografada)
    return AccountAdapter.toResponse(dbRow);
    
  }
}