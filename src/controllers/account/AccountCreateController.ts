import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { CredentialRepository } from '@/repositories/CredentialRepository';
import { ServiceRepository } from '@/repositories/ServiceRepository';
import { AccountCreateService, AccountCreateServiceInterface } from '@/services/account/AccountCreateService';
import { CreateCredentialDTO } from '@/entities/Credential/Credential';

export class AccountCreateController implements ControllerInterface {
  private service: AccountCreateServiceInterface;

  constructor(service?: AccountCreateServiceInterface) {
    this.service = service || new AccountCreateService(
      new CredentialRepository(),
      new ServiceRepository(),
    );
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;
    const data = req.body as CreateCredentialDTO;

    const account = await this.service.exec(userId, data);

    return res.status(201).send({ data: account });
  };
}