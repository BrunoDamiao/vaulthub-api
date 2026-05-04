// src/repositories/CredentialRepository.ts
import { pool } from '@/infrastructure/database/database';
import { getErrorDataBase } from '@/infrastructure/database/helpers/getErrorDataBase';
import { config } from '@/config/env/envConfig';
import {
  Credential,
  CreateCredentialDTO,
  UpdateCredentialDTO
} from '@/entities/Credential/Credential';
import { AccountResponse, AccountListResponse } from '@/entities/Account/Account';
import { CredentialRepositoryInterface } from '@/entities/Credential/CredentialRepositoryInterface';

export class CredentialRepository implements CredentialRepositoryInterface {
  private DB_Schema = config.db.schema

  async create(userId: string, data: CreateCredentialDTO): Promise<Credential> {
    return getErrorDataBase(async () => {
      const query = `
        INSERT INTO ${this.DB_Schema}.credentials (user_id, service_id, name, email, password, notes)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *;
      `;
      const values = [
        userId,
        data.service_id,
        data.name,
        data.email ?? null,
        data.password ?? null,   // ← já chega encriptado do Service
        data.notes ?? null,
      ];
      const result = await pool.query(query, values);
      return result.rows[0];
    });
  }

  async update(id: string, data: UpdateCredentialDTO): Promise<Credential> {
    return getErrorDataBase(async () => {
      const query = `
        UPDATE ${this.DB_Schema}.credentials
        SET
          name       = COALESCE($1, name),
          email      = COALESCE($2, email),
          password   = COALESCE($3, password),
          notes      = COALESCE($4, notes),
          updated_at = NOW()
        WHERE id = $5
        RETURNING *;
      `;
      const values = [
        data.name ?? null,
        data.email ?? null,
        data.password ?? null,  // ← já chega encriptado do Service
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
        DELETE FROM ${this.DB_Schema}.credentials
        WHERE id = $1
        RETURNING id;
      `;
      const result = await pool.query(query, [id]);
      if (result.rows.length === 0) {
        throw new Error('Credencial não encontrada');
      }
    });
  }

  /**
   * 🚀 IMPLEMENTAÇÃO — DTO + ADAPTER PATTERN
  */

  // ✅ findAll com DTO + ADAPTER PATTERN
  async findAll(userId: string): Promise<any[]> {
    return getErrorDataBase(async () => {
      const query = `
        SELECT
          cr.id,
          cr.name,
          cr.email,
          cr.notes,
          cr.active,
          cr.created_at,
          cr.updated_at,

          cat.id     AS category_id,
          cat.title  AS category_title,

          srv.id     AS service_id,
          srv.title  AS service_title,
          srv.image  AS service_image,
          srv.url    AS service_url

        FROM ${this.DB_Schema}.credentials cr
          JOIN ${this.DB_Schema}.services   srv ON srv.id = cr.service_id
          JOIN ${this.DB_Schema}.categories cat ON cat.id = srv.category_id

        WHERE cr.user_id = $1
          AND cr.active = TRUE
        ORDER BY cat.title, srv.title, cr.name ASC;
      `;
      const result = await pool.query(query, [userId]);
      return result.rows;  // ✅ Retorna dados brutos
    });
  }

  // ✅ findById com DTO + ADAPTER PATTERN
  async findById(userId: string, id: string): Promise<any | null> {
    return getErrorDataBase(async () => {
      const query = `
        SELECT
          cr.id,
          cr.name,
          cr.email,
          cr.password,
          cr.notes,
          cr.active,
          cr.created_at,
          cr.updated_at,

          cat.id     AS category_id,
          cat.title  AS category_title,

          srv.id     AS service_id,
          srv.title  AS service_title,
          srv.image  AS service_image,
          srv.url    AS service_url

        FROM ${this.DB_Schema}.credentials cr
          JOIN ${this.DB_Schema}.services   srv ON srv.id = cr.service_id
          JOIN ${this.DB_Schema}.categories cat ON cat.id = srv.category_id

        WHERE cr.id = $1
          AND cr.user_id = $2;
      `;
      const result = await pool.query(query, [id, userId]);
      if (result.rows.length === 0) return null;
      return result.rows[0];  // ✅ Retorna dados brutos
    });
  }
}










  /**
   * MODELO ANTIGO, COM COMPOSIÇÃO (JOIN)
  */
 // ✅ findAll com COMPOSIÇÃO (JOIN) - modelo antigo
 /*
  async findAll_Antigo(userId: string): Promise<AccountListResponse[]> {
    return getErrorDataBase(async () => {
      const query = `
        SELECT
          cr.id,
          cr.name,
          cr.email,
          cr.active,
          cr.created_at,

          cat.id     AS category_id,
          cat.title  AS category_title,

          srv.id     AS service_id,
          srv.title  AS service_title,
          srv.image  AS service_image,
          srv.url    AS service_url

        FROM ${this.DB_Schema}.credentials cr
          JOIN ${this.DB_Schema}.services   srv ON srv.id = cr.service_id
          JOIN ${this.DB_Schema}.categories cat ON cat.id = srv.category_id

        WHERE cr.user_id = $1
          AND cr.active = TRUE
        ORDER BY cat.title, srv.title, cr.name ASC;
      `;
      const result = await pool.query(query, [userId]);

      // ✅ Monta objeto composto
      return result.rows.map(row => ({
        id: row.id,
        category: {
          id: row.category_id,
          title: row.category_title,
        },
        service: {
          id: row.service_id,
          title: row.service_title,
          image: row.service_image,
          url: row.service_url,
        },
        name: row.name,
        email: row.email,
        active: row.active,
        created_at: row.created_at,
      }));
    });
  }

  // ✅ findById com COMPOSIÇÃO (JOIN) - modelo antigo
  async findById_Antigo(userId: string, id: string): Promise<AccountResponse | null> {
    return getErrorDataBase(async () => {
      const query = `
        SELECT
          cr.id,
          cr.name,
          cr.email,
          cr.password,   -- ← retorna para descriptografar no Service
          cr.notes,
          cr.active,
          cr.created_at,
          cr.updated_at,

          cat.id     AS category_id,
          cat.title  AS category_title,

          srv.id     AS service_id,
          srv.title  AS service_title,
          srv.image  AS service_image,
          srv.url    AS service_url

        FROM ${this.DB_Schema}.credentials cr
          JOIN ${this.DB_Schema}.services   srv ON srv.id = cr.service_id
          JOIN ${this.DB_Schema}.categories cat ON cat.id = srv.category_id

        WHERE cr.id = $1
          AND cr.user_id = $2;
      `;
      const result = await pool.query(query, [id, userId]);
      if (result.rows.length === 0) return null;

      const row = result.rows[0];

      // ✅ Monta objeto composto
      return {
        id: row.id,
        category: {
          id: row.category_id,
          title: row.category_title,
        },
        service: {
          id: row.service_id,
          title: row.service_title,
          image: row.service_image,
          url: row.service_url,
        },
        name: row.name,
        email: row.email,
        password: row.password,  // ← descriptografado no Service
        notes: row.notes,
        active: row.active,
        created_at: row.created_at,
        updated_at: row.updated_at,
      };
    });
  }
*/