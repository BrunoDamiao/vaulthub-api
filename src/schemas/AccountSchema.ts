import { z } from 'zod';

export const createAccountSchema = z.object({
  service_id: z
    .string()
    .uuid({ message: 'Serviço inválido' }),
  name: z
    .string()
    .min(2, 'Nome deve ter no mínimo 2 caracteres')
    .max(100, 'Nome deve ter no máximo 100 caracteres')
    .trim(),
  email: z
    .string()
    .email({ message: 'Email inválido' })
    .max(255, 'Email muito longo')
    .optional(),
  password: z
    .string()
    .min(1, 'Senha não pode ser vazia')
    .optional(),
  notes: z
    .string()
    .max(500, 'Notas deve ter no máximo 500 caracteres')
    .trim()
    .optional(),
});

export const updateAccountSchema = z.object({
  name: z
    .string()
    .min(2, 'Nome deve ter no mínimo 2 caracteres')
    .max(100, 'Nome deve ter no máximo 100 caracteres')
    .trim()
    .optional(),
  email: z
    .string()
    .email({ message: 'Email inválido' })
    .max(255, 'Email muito longo')
    .optional(),
  password: z
    .string()
    .min(1, 'Senha não pode ser vazia')
    .optional(),
  notes: z
    .string()
    .max(500, 'Notas deve ter no máximo 500 caracteres')
    .trim()
    .optional(),
}).refine(
  data => Object.keys(data).length > 0,
  { message: 'Informe ao menos um campo para atualizar' }
);

export type CreateAccountSchema = z.infer<typeof createAccountSchema>;
export type UpdateAccountSchema = z.infer<typeof updateAccountSchema>;