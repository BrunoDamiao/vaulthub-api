import { z } from 'zod';

export const signupSchema = z.object({
  name: z
    .string()
    .min(1, "O nome é obrigatório")
    .min(3, "O nome deve ter pelo menos 3 caracteres")
    .trim(),
  
  email: z
    .string()
    .min(1, "O nome é obrigatório")
    .trim()
    .email("E-mail inválido")
    .toLowerCase(),

  password: z
    .string()
    .min(6, "A senha deve ter no mínimo 6 caracteres"),
});


export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "O nome é obrigatório")
    .trim()
    .email("E-mail inválido")
    .toLowerCase(),

  password: z
    .string()
    .min(6, "A senha deve ter no mínimo 6 caracteres"),
});

export const puMeSchema = z.object({
  name: z
    .string()
    .min(1, "O nome é obrigatório")
    .min(3, "O nome deve ter pelo menos 3 caracteres")
    .trim(),
  
  email: z
    .string()
    .min(1, "O nome é obrigatório")
    .trim()
    .email("E-mail inválido")
    .toLowerCase(),
});