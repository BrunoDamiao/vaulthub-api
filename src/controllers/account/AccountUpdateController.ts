import { FastifyRequest, FastifyReply } from 'fastify';
import { ControllerInterface } from '@/controllers/ControllerInterface';
import { CredentialRepository } from '@/repositories/CredentialRepository';
import { AccountUpdateService, AccountUpdateServiceInterface } from '@/services/account/AccountUpdateService';
import { UpdateCredentialDTO } from '@/entities/Credential/Credential';

export class AccountUpdateController implements ControllerInterface {
  private service: AccountUpdateServiceInterface;

  constructor(service?: AccountUpdateServiceInterface) {
    this.service = service || new AccountUpdateService(new CredentialRepository());
  }

  handle = async (req: FastifyRequest, res: FastifyReply): Promise<void> => {
    const userId = req.user.sub;
    const { id } = req.params as { id: string };
    const data = req.body as UpdateCredentialDTO;

    const account = await this.service.exec(userId, id, data);

    return res.status(200).send({ data: account });
  };
}