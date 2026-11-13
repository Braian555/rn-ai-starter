import { z } from 'zod';

export const loginSchema = z.object({
  email: z.email('auth.errors.emailInvalid'),
  password: z.string().min(6, 'auth.errors.passwordShort'),
});

export type LoginValues = z.infer<typeof loginSchema>;
