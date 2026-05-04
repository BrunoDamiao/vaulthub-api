import { z } from 'zod';

export const uuidParamSchema = z.object({
  id: z
    .string()
    .uuid({ message: 'ID inválido' }),
});

export const createUserSchema = z.object({
  name: z
    .string()
    .min(2, 'Nome deve ter no mínimo 2 caracteres')
    .max(150, 'Nome deve ter no máximo 150 caracteres')
    .trim(),
  email: z
    .string()
    .email({ message: 'Email inválido' })
    .max(255, 'Email muito longo')
    .trim(),
  password: z
    .string()
    .min(6, 'Senha deve ter no mínimo 6 caracteres')
    .max(100, 'Senha deve ter no máximo 100 caracteres'),
  role: z
    .string()
    .min(3, "O nivel acesso deve ter pelo menos 3 caracteres")
    .trim()
    .optional(),
});

export const updateUserSchema = z.object({
  name: z
    .string()
    .min(2, 'Nome deve ter no mínimo 2 caracteres')
    .max(150, 'Nome deve ter no máximo 150 caracteres')
    .trim()
    .optional(),

  email: z
    .string()
    .email({ message: 'Email inválido' })
    .max(255, 'Email muito longo')
    .trim()
    .optional(),

  role: z
    .string()
    .min(3, "O nivel acesso deve ter pelo menos 3 caracteres")
    .trim()
    .optional(),

}).refine(
  data => Object.keys(data).length > 0,
  { message: 'Informe ao menos um campo para atualizar' }
);

export type UuidParamSchema = z.infer<typeof uuidParamSchema>;
export type CreateUserSchema = z.infer<typeof createUserSchema>;
export type UpdateUserSchema = z.infer<typeof updateUserSchema>;
