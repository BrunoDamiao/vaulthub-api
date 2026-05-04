import { NotFoundError } from '@/core/errors/customized';
import { CredentialRepositoryInterface } from '@/entities/Credential/CredentialRepositoryInterface';

export interface AccountDeleteServiceInterface {
  exec(userId: string, id: string): Promise<void>;
}

export class AccountDeleteService implements AccountDeleteServiceInterface {
  constructor(private readonly credentialRepo: CredentialRepositoryInterface) {}

  async exec(userId: string, id: string): Promise<void> {
    // Valida se existe e pertence ao usuário
    const account = await this.credentialRepo.findById(userId, id);
    if (!account) throw new NotFoundError('Conta não encontrada');

    await this.credentialRepo.deleteById(id);
  }
}