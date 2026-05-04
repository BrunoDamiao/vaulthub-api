import { NotFoundError } from '@/core/errors/customized';
import { CredentialRepositoryInterface } from '@/entities/Credential/CredentialRepositoryInterface';
import { UpdateCredentialDTO } from '@/entities/Credential/Credential';
import { AccountResponse } from '@/entities/Account/Account';
import { encrypt } from '@/lib/crypto/crypto';

export interface AccountUpdateServiceInterface {
  exec(userId: string, id: string, data: UpdateCredentialDTO): Promise<AccountResponse>;
}

export class AccountUpdateService implements AccountUpdateServiceInterface {
  constructor(private readonly credentialRepo: CredentialRepositoryInterface) {}

  async exec(userId: string, id: string, data: UpdateCredentialDTO): Promise<AccountResponse> {
    // Valida se existe e pertence ao usuário
    const account = await this.credentialRepo.findById(userId, id);
    if (!account) throw new NotFoundError('Conta não encontrada');

    // ✅ Encripta senha se foi enviada
    const payload = {
      ...data,
      password: data.password ? encrypt(data.password) : undefined,
    };

    await this.credentialRepo.update(id, payload);

    // Busca atualizado com composição
    const updated = await this.credentialRepo.findById(userId, id);

    return updated!;
  }
}