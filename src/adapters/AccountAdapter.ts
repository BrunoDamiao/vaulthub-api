// src/adapters/AccountAdapter.ts
import { AccountResponse, AccountListResponse } from '@/entities/Account/Account';
import { decrypt } from '@/lib/crypto/crypto';

export class AccountAdapter {

  /**
   * Converte dados brutos do banco (JOIN) para AccountListResponse
   * Usado em: GET /accounts (lista)
   */
  static toListResponse(dbRow: any): AccountListResponse {
    return {
      id: dbRow.id,
      category: {
        id: dbRow.category_id,
        title: dbRow.category_title,
      },
      service: {
        id: dbRow.service_id,
        title: dbRow.service_title,
        image: dbRow.service_image,
        url: dbRow.service_url,
      },
      name: dbRow.name,
      email: dbRow.email,
      notes: dbRow.notes,
      active: dbRow.active,
      created_at: dbRow.created_at,
      updated_at: dbRow.updated_at,
    };
  }

  /**
   * Converte dados brutos do banco (JOIN) para AccountResponse completo
   * Inclui senha descriptografada
   * Usado em: GET /accounts/:id (detalhe)
   */
  static toResponse(dbRow: any): AccountResponse {
    return {
      id: dbRow.id,
      category: {
        id: dbRow.category_id,
        title: dbRow.category_title,
      },
      service: {
        id: dbRow.service_id,
        title: dbRow.service_title,
        image: dbRow.service_image,
        url: dbRow.service_url,
      },
      name: dbRow.name,
      email: dbRow.email,
      password: dbRow.password ? decrypt(dbRow.password) : undefined,
      notes: dbRow.notes,
      active: dbRow.active,
      created_at: dbRow.created_at,
      updated_at: dbRow.updated_at,
    };
  }

  /**
   * Converte array de dados brutos para array de AccountListResponse
   */
  static toListResponseArray(dbRows: any[]): AccountListResponse[] {
    return dbRows.map(row => this.toListResponse(row));
  }
}