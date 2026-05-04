import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { CredentialRepository } from '@/repositories/CredentialRepository';
import { AccountListService, AccountListServiceInterface } from '@/services/account/AccountListService';

export class AccountListController implements ControllerInterface {
  private service: AccountListServiceInterface;

  constructor(service?: AccountListServiceInterface) {
    this.service = service || new AccountListService(new CredentialRepository());
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;

    const accounts = await this.service.exec(userId);

    return res.status(200).send({ data: accounts });
  };
}