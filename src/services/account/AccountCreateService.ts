import { NotFoundError } from '@/core/errors/customized';
import { CredentialRepositoryInterface } from '@/entities/Credential/CredentialRepositoryInterface';
import { ServiceRepositoryInterface } from '@/entities/Service/ServiceRepositoryInterface';
import { CreateCredentialDTO } from '@/entities/Credential/Credential';
import { AccountResponse } from '@/entities/Account/Account';
import { encrypt } from '@/lib/crypto/crypto';

export interface AccountCreateServiceInterface {
  exec(userId: string, data: CreateCredentialDTO): Promise<AccountResponse>;
}

export class AccountCreateService implements AccountCreateServiceInterface {
  constructor(
    private readonly credentialRepository: CredentialRepositoryInterface,
    private readonly serviceRepository: ServiceRepositoryInterface,
  ) {}

  async exec(userId: string, data: CreateCredentialDTO): Promise<AccountResponse> {
    
    // Valida se serviço existe e pertence ao usuário
    const service = await this.serviceRepository.findById(userId, data.service_id);
    if (!service) throw new NotFoundError('Serviço não encontrado');

    // ✅ Encripta senha antes de salvar
    const payload = {
      ...data,
      password: data.password ? encrypt(data.password) : undefined,
    };

    const credential = await this.credentialRepository.create(userId, payload);

    // Busca com composição para retornar objeto rico
    const account = await this.credentialRepository.findById(userId, credential.id);

    return account!;
  }
}