import { pool } from '@/infrastructure/database/database';
import { User, UserCreateDTO, UserUpdateDTO } from '@/entities/User/User'
import { config } from '@/config/env/envConfig';
import { getErrorDataBase } from '@/infrastructure/database/helpers/getErrorDataBase';
import { NotFoundError } from '@/core/errors/customized';
import { UserRepositoryInterface } from '@/entities/User/UserRepositoryInterface';

export class UserRepository implements UserRepositoryInterface  {
    private DB_Schema = config.db.schema

    async create(data: UserCreateDTO): Promise<User> {        
    
        return getErrorDataBase( async () => {            
            const user: UserCreateDTO = {
                name: data.name,
                email: data.email,
                password: data.password,
            }        
            const query = `
            INSERT INTO ${this.DB_Schema}.users (name, email, password, role)
            VALUES ($1, $2, $3, $4)
            RETURNING *;
            `            
            const result = await pool.query(query, [
                data.name,
                data.email,
                data.password,
                data.role ?? 'staff'
            ]); 
            return result.rows[0];
        });

    }

    async update(id: string, data: UserUpdateDTO): Promise<User> {
        return getErrorDataBase( async () => {
            const query = `
                UPDATE ${this.DB_Schema}.users
                SET name = $1, email = $2, role = $3, updated_at = NOW()
                WHERE id = $4
                RETURNING *;
            `
            const queryStaff = `
                UPDATE ${this.DB_Schema}.users
                SET name = $1, email = $2, updated_at = NOW()
                WHERE id = $3
                RETURNING *;
            `            
            // const values = [data.name, data.email, data.role, id];        
            const values = (data.role) ? 
                [data.name, data.email, data.role, id] : 
                [data.name, data.email, id];
            
            // const result = await pool.query(query, values);
            const result = (data.role) ?
                await pool.query(query, values) :
                await pool.query(queryStaff, values)
            
            if (result.rows.length === 0) throw new NotFoundError('Usuário não encontrado');

            return result.rows[0];
        });
    }

    async toggleStatus(id: string): Promise<User> {
        return getErrorDataBase( async () => {            
            const query = `
            UPDATE ${this.DB_Schema}.users
            SET active = NOT active -- ← Toggle direto no SQL
            WHERE id = $1
            RETURNING *;
            `            
            // const values = [newStatus, id];        
            const result = await pool.query(query, [id]);
            if (result.rows.length === 0) throw new NotFoundError('Usuário não encontrado');

            return result.rows[0];
        });
    }
    
    async findAll(): Promise<User[]> {
        return getErrorDataBase( async () => {
            const query = `
            SELECT 
                id, name, email, role, active, created_at, updated_at 
            FROM 
                ${this.DB_Schema}.users;
            `;
            const result = await pool.query(query);
            return result.rows;
        });
    }

    async findById(id: string): Promise<User | null> {
        return getErrorDataBase( async () => {            
            const query = `
            SELECT 
                id, name, email, password, role, active, created_at, updated_at 
            FROM 
                ${this.DB_Schema}.users 
            WHERE
                id = $1;
            `;
            const result = await pool.query(query, [id]);
            if (result.rows.length === 0) return null;
            
            return result.rows[0];        
        });
    }

    async findByEmail(email: string): Promise<User | null> {
        return getErrorDataBase( async () => {            
            const query = `
            SELECT 
                id, name, email, password, role, active, created_at, updated_at 
            FROM 
                ${this.DB_Schema}.users 
            WHERE 
                email = $1;
            `;
            const result = await pool.query(query, [email]);    
            // Se não encontrar nada, o rows[0] será undefined
            if (result.rows.length === 0) return null;

            return result.rows[0];         
        });
    }

    async deleteById(id: string): Promise<void> {
        return getErrorDataBase( async () => {            
            const query = `
                DELETE FROM ${this.DB_Schema}.users 
                WHERE id = $1
                RETURNING id;
            `;
            const result = await pool.query(query, [id]);

            if (result.rows.length === 0) throw new NotFoundError('Usuário não encontrado');
            
        });
    }

}