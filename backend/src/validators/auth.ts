import { z } from 'zod'
import { email, password, required } from './helpers.ts'

export const loginSchema = z.object({
    email,
    password: z.string().min(1, 'Required'),
})

export const signupSchema = z.object({
    firstName: required,
    lastName: required,
    email,
    password: password,
})

export const forgotPasswordSchema = loginSchema.pick({ email: true })

export const resetPasswordSchema = z.object({
    token: z.string().min(1, 'Required'),
    newPassword: password,
})

export const updateUserSchema = signupSchema.partial()

export const updatePasswordSchema = z
    .object({
        // Optional for accounts without a password (e.g. Google sign-in)
        currentPassword: z.string().optional(),
        newPassword: password,
    })
    .refine((data) => data.currentPassword !== data.newPassword, {
        path: ['newPassword'],
        message: 'New password must be different from the current one',
    })

export const updateProfileImageSchema = z.object({
    imgSrc: z.string().startsWith('/uploads/tmp/'),
})

export type LoginInput = z.infer<typeof loginSchema>
export type SignupInput = z.infer<typeof signupSchema>
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type UpdatePasswordSchema = z.infer<typeof updatePasswordSchema>
export type UpdateProfileImageSchema = z.infer<typeof updateProfileImageSchema>
