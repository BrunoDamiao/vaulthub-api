import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { CredentialRepository } from '@/repositories/CredentialRepository';
import { AccountReadService, AccountReadServiceInterface } from '@/services/account/AccountReadService';

export class AccountReadController implements ControllerInterface {
  private service: AccountReadServiceInterface;

  constructor(service?: AccountReadServiceInterface) {
    this.service = service || new AccountReadService(new CredentialRepository());
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;
    const { id } = req.params as { id: string };

    const account = await this.service.exec(userId, id);

    return res.status(200).send({ data: account });
  };
}