import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { CredentialRepository } from '@/repositories/CredentialRepository';
import { AccountDeleteService, AccountDeleteServiceInterface } from '@/services/account/AccountDeleteService';

export class AccountDeleteController implements ControllerInterface {
  private service: AccountDeleteServiceInterface;

  constructor(service?: AccountDeleteServiceInterface) {
    this.service = service || new AccountDeleteService(new CredentialRepository());
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;
    const { id } = req.params as { id: string };

    await this.service.exec(userId, id);

    return res.status(204).send();
  };
}
