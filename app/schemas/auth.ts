// Schema for Validation
import { z } from "zod";

export const signUpSchema = z.object({
    // Better Auth field require Name field
    name: z.string().min(3, "Username must be at least 3 characters long").max(20, "Username must be less than 20 characters long").regex(/^\S+$/,'Username cannot have spaces'),
    email: z.email("Invalid email address"),
    // Better auth require minimum character of 9 
    password: z.string().min(9, "Password must be at least 9 characters long").max(20, "Password must be less than 20 characters long"),
})

export type SignUp = z.infer<typeof signUpSchema>
// Remember to install 
// bun add @tanstack/react-form zod


export const loginSchema = z.object({
    // Better Auth field require Name field
    email: z.email("Invalid email address"),
    // Better auth require minimum character of 9 
    password: z.string().min(9, "Password must be at least 9 characters long").max(20, "Password must be less than 20 characters long"),
})

export type Login = z.infer<typeof loginSchema>