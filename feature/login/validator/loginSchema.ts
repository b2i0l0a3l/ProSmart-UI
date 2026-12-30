import {z} from "zod";


export const loginSchema = z.object({
    email : z.string().nonempty("Email is Required").email("Invalid email address"),
    password : z.string().min(8,"password Length must be greather than 8 letters").nonempty("password is required")
});

export type LoginFormData = z.infer<typeof loginSchema>;