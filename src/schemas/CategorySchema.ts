import { z } from 'zod';

export const createCategorySchema = z.object({
  title: z
    .string()
    .min(2, 'Título deve ter no mínimo 2 caracteres')
    .max(100, 'Título deve ter no máximo 100 caracteres')
    .trim(),
  notes: z
    .string()
    .max(500, 'Notas deve ter no máximo 500 caracteres')
    .trim()
    .optional(),
});

export const updateCategorySchema = z.object({
  title: z
    .string()
    .min(2, 'Título deve ter no mínimo 2 caracteres')
    .max(100, 'Título deve ter no máximo 100 caracteres')
    .trim()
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

export type CreateCategorySchema = z.infer<typeof createCategorySchema>;
export type UpdateCategorySchema = z.infer<typeof updateCategorySchema>;