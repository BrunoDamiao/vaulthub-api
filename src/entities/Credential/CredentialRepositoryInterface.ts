import { CreateCredentialDTO, Credential, UpdateCredentialDTO } from "@/entities/Credential/Credential";
import { AccountListResponse, AccountResponse } from "@/entities/Account/Account";

export interface CredentialRepositoryInterface {
  create(userId: string, data: CreateCredentialDTO): Promise<Credential>;
  update(id: string, data: UpdateCredentialDTO): Promise<Credential>;
  deleteById(id: string): Promise<void>;
  findAll(userId: string): Promise<any[]>;
  findById(userId: string, id: string): Promise<any | null>;
}