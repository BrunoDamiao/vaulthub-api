import { z } from 'zod';

export const createServiceSchema = z.object({
  category_id: z
    .string()
    .uuid({ message: 'Categoria inválida' }),
  title: z
    .string()
    .min(2, 'Título deve ter no mínimo 2 caracteres')
    .max(100, 'Título deve ter no máximo 100 caracteres')
    .trim(),
  image: z
    .string()
    .url({ message: 'Imagem deve ser uma URL válida' })
    .max(500, 'URL da imagem muito longa')
    .optional(),
  url: z
    .string()
    .url({ message: 'URL deve ser válida' })
    .max(500, 'URL muito longa')
    .optional(),
  notes: z
    .string()
    .max(500, 'Notas deve ter no máximo 500 caracteres')
    .trim()
    .optional(),
});

export const updateServiceSchema = z.object({
  title: z
    .string()
    .min(2, 'Título deve ter no mínimo 2 caracteres')
    .max(100, 'Título deve ter no máximo 100 caracteres')
    .trim()
    .optional(),
  image: z
    .string()
    .url({ message: 'Imagem deve ser uma URL válida' })
    .max(500, 'URL da imagem muito longa')
    .optional(),
  url: z
    .string()
    .url({ message: 'URL deve ser válida' })
    .max(500, 'URL muito longa')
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

export type CreateServiceSchema = z.infer<typeof createServiceSchema>;
export type UpdateServiceSchema = z.infer<typeof updateServiceSchema>;