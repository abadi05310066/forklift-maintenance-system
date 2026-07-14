import { z } from "zod";

export const createUserSchema = z.object({
  fullName: z.string().min(3),
  username: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  phone: z.string().optional(),
  roleId: z.number(),
  departmentId: z.number().optional(),
});

export type CreateUserDto = z.infer<typeof createUserSchema>;