// src/repositories/ServiceRepository.ts
import { pool } from '@/infrastructure/database/database';
import { getErrorDataBase } from '@/infrastructure/database/helpers/getErrorDataBase';
import { config } from '@/config/env/envConfig';
import {
  Service,
  CreateServiceDTO,
  UpdateServiceDTO
} from '@/entities/Service/Service';
import { ServiceRepositoryInterface } from '@/entities/Service/ServiceRepositoryInterface';

export class ServiceRepository implements ServiceRepositoryInterface {
    private DB_Schema = config.db.schema

  async create(userId: string, data: CreateServiceDTO): Promise<Service> {
    return getErrorDataBase(async () => {
      const query = `
        INSERT INTO ${this.DB_Schema}.services (user_id, category_id, title, image, url, notes)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *;
      `;
      const values = [
        userId,
        data.category_id,
        data.title,
        data.image ?? null,
        data.url ?? null,
        data.notes ?? null,
      ];
      const result = await pool.query(query, values);
      return result.rows[0];
    });
  }

  async updateImage(id: string, imageUrl: string): Promise<Service> {
  return getErrorDataBase(async () => {
    const query = `
      UPDATE vaulthub.services
      SET
        image = $1,
        updated_at = NOW()
      WHERE id = $2
      RETURNING *;
    `;
    const result = await pool.query(query, [imageUrl, id]);
    if (result.rows.length === 0) throw new Error('Serviço não encontrado');
    return result.rows[0];
  });
}

  async update(id: string, data: UpdateServiceDTO): Promise<Service> {
    return getErrorDataBase(async () => {
      const query = `
        UPDATE ${this.DB_Schema}.services
        SET
          title      = COALESCE($1, title),
          image      = COALESCE($2, image),
          url        = COALESCE($3, url),
          notes      = COALESCE($4, notes),
          updated_at = NOW()
        WHERE id = $5
        RETURNING *;
      `;
      const values = [
        data.title ?? null,
        data.image ?? null,
        data.url ?? null,
        data.notes ?? null,
        id,
      ];
      const result = await pool.query(query, values);
      return result.rows[0];
    });
  }

  async deleteById(id: string): Promise<void> {
    return getErrorDataBase(async () => {
      const query = `
        DELETE FROM ${this.DB_Schema}.services
        WHERE id = $1
        RETURNING id;
      `;
      const result = await pool.query(query, [id]);
      if (result.rows.length === 0) {
        throw new Error('Serviço não encontrado');
      }
    });
  }

  async findById(userId: string, id: string): Promise<Service | null> {
    return getErrorDataBase(async () => {
      const query = `
        SELECT 
          id, user_id, category_id, title, image, url, notes, active, created_at, updated_at
        FROM ${this.DB_Schema}.services
        WHERE id = $1
          AND user_id = $2;
      `;
      const result = await pool.query(query, [id, userId]);
      if (result.rows.length === 0) return null;
      return result.rows[0];
    });
  }

  async findByTitle(userId: string, categoryId: string, title: string): Promise<Service | null> {
    return getErrorDataBase(async () => {
      const query = `
        SELECT 
          id, user_id, category_id, title, image, url, notes, active, created_at, updated_at
        FROM ${this.DB_Schema}.services
        WHERE user_id = $1
          AND category_id = $2
          AND title ILIKE $3;
      `;
      const result = await pool.query(query, [userId, categoryId, title]);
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
        SELECT 
          id, user_id, category_id, title, image, url, notes, active, created_at, updated_at
        FROM ${this.DB_Schema}.services
        WHERE user_id = $1
          AND active = TRUE
        ORDER BY title ASC;
      `;
      const result = await pool.query(query, [userId]);
      return result.rows;
    });
  }

  async findAllByCategory(userId: string, categoryId: string): Promise<any[]> { 
    return getErrorDataBase(async () => {
      const query = `
        SELECT 
          id, user_id, category_id, title, image, url, notes, active, created_at, updated_at
        FROM ${this.DB_Schema}.services
        WHERE user_id = $1
          AND category_id = $2
          AND active = TRUE
        ORDER BY title ASC;
      `;
      const result = await pool.query(query, [userId, categoryId]);
      return result.rows;
    });
  }
}