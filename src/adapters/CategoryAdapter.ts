import { CategoryResponse } from '@/entities/Category/Category';

export class CategoryAdapter {

  /**
   * Converte dados brutos do banco para CategoryResponse
   */
  static toResponse(dbRow: any): CategoryResponse {
    return {
      id: dbRow.id,
      title: dbRow.title,
      notes: dbRow.notes,
      active: dbRow.active,
      created_at: dbRow.created_at,
      updated_at: dbRow.updated_at,
    };
  }

  /**
   * Converte array de dados brutos para array de CategoryResponse
   */
  static toResponseArray(dbRows: any[]): CategoryResponse[] {
    return dbRows.map(row => this.toResponse(row));
  }
}