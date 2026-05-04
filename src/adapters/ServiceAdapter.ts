// src/adapters/ServiceAdapter.ts
import { ServiceResponse } from '@/entities/Service/Service';

export class ServiceAdapter {

  /**
   * Converte dados brutos do banco para ServiceResponse
   */
  static toResponse(dbRow: any): ServiceResponse {
    return {
      id: dbRow.id,
      category_id: dbRow.category_id,
      title: dbRow.title,
      image: dbRow.image,
      url: dbRow.url,
      notes: dbRow.notes,
      active: dbRow.active,
      created_at: dbRow.created_at,
      updated_at: dbRow.updated_at,
    };
  }

  /**
   * Converte array de dados brutos para array de ServiceResponse
   */
  static toResponseArray(dbRows: any[]): ServiceResponse[] {
    return dbRows.map(row => this.toResponse(row));
  }
}