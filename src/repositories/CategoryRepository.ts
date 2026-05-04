import { pool } from '@/infrastructure/database/database';
import { getErrorDataBase } from '@/infrastructure/database/helpers/getErrorDataBase';
import { config } from '@/config/env/envConfig';
import {
  Category,
  CreateCategoryDTO,
  UpdateCategoryDTO
} from '@/entities/Category/Category';
import { CategoryRepositoryInterface } from '@/entities/Category/CategoryRepositoryInterface';

export class CategoryRepository implements CategoryRepositoryInterface {
    private DB_Schema = config.db.schema

  async create(userId: string, data: CreateCategoryDTO): Promise<Category> {
    return getErrorDataBase(async () => {
      const query = `
        INSERT INTO ${this.DB_Schema}.categories (user_id, title, notes)
        VALUES ($1, $2, $3)
        RETURNING *;
      `;
      const values = [userId, data.title, data.notes ?? null];
      const result = await pool.query(query, values);
      return result.rows[0];
    });
  }
  
  async update(id: string, data: UpdateCategoryDTO): Promise<Category> {
    return getErrorDataBase(async () => {
      const query = `
        UPDATE ${this.DB_Schema}.categories
        SET
          title  = COALESCE($1, title),
          notes  = COALESCE($2, notes),
          updated_at = NOW()
        WHERE id = $3
        RETURNING *;
      `;
      const values = [data.title ?? null, data.notes ?? null, id];
      const result = await pool.query(query, values);
      return result.rows[0];
    });
  }

  async deleteById(id: string): Promise<void> {
    return getErrorDataBase(async () => {
      const query = `
        DELETE FROM ${this.DB_Schema}.categories
        WHERE id = $1
        RETURNING id;
      `;
      const result = await pool.query(query, [id]);
      if (result.rows.length === 0) {
        throw new Error('Categoria não encontrada');
      }
    });
  }

  async findById(userId: string, id: string): Promise<Category | null> {
    return getErrorDataBase(async () => {
      const query = `
        SELECT *
        FROM ${this.DB_Schema}.categories
        WHERE id = $1
          AND user_id = $2;
      `;
      const result = await pool.query(query, [id, userId]);
      if (result.rows.length === 0) return null;
      return result.rows[0];
    });
  }

  async findByTitle(userId: string, title: string): Promise<Category | null> {
    return getErrorDataBase(async () => {
      const query = `
        SELECT *
        FROM ${this.DB_Schema}.categories
        WHERE user_id = $1
          AND title ILIKE $2;
      `;
      const result = await pool.query(query, [userId, title]);
      if (result.rows.length === 0) return null;
      return result.rows[0];
    });
  }

  /**
   * 🚀 IMPLEMENTAÇÃO — DTO + ADAPTER PATTERN
  */
 async findAll(userId: string): Promise<any[]> {
    return getErrorDataBase(async () => {
      const query = `
        SELECT *
        FROM ${this.DB_Schema}.categories
        WHERE user_id = $1
          AND active = TRUE
        ORDER BY title ASC;
      `;
      const result = await pool.query(query, [userId]);
      return result.rows;
    });
  }

}