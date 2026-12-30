import { z } from "zod";

export const RegisterSchema = z
  .object({
    fullName: z
      .string()
      .nonempty("fullname is required")
      .min(3, "fullname lenght must be greather than 3 letters"),
    email: z.string().nonempty("email is required").email("invalid email!"),
    password: z
      .string()
      .min(8, "password length must be greahter than 8 letters"),
    confirmPassword: z
      .string()
      .min(8, "password length must be greahter than 8 letters"),
  })
  .refine((data) => data.confirmPassword === data.password, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterFromData = z.infer<typeof RegisterSchema>;
