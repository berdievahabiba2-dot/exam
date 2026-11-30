import { z } from "zod";
export const registerSchema = z.object({
  display_name: z.string().min(1, "Номро нависед"),
  email: z.string().email("Email нодуруст аст"),
  password: z.string().min(8, "Камаш 8 аломат"),
});
export const loginSchema = z.object({
  email: z.string().email("Email нодуруст аст"),
  password: z.string().min(1, "Паролро нависед"),
});
export type RegisterForm = z.infer<typeof registerSchema>;
export type LoginForm = z.infer<typeof loginSchema>;
