import { z } from 'zod'
import { TMP_UPLOADS_URL_PREFIX } from '../utils/uploads.ts'
import { email, password, required } from './helpers.ts'

const oneTimeToken = z.string().min(1, 'Required')

export const googleLoginSchema = z.object({
    code: z.string().min(1, 'Required'),
})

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
    token: oneTimeToken,
    newPassword: password,
})

/** Email and password have their own verified flows (`/me/email`, `/me/password`). */
export const updateUserSchema = signupSchema
    .pick({ firstName: true, lastName: true })
    .partial()

export const updatePasswordSchema = z
    .object({
        currentPassword: z.string().optional(),
        newPassword: password,
    })
    .refine((data) => data.currentPassword !== data.newPassword, {
        path: ['newPassword'],
        message: 'New password must be different from the current one',
    })

/** `currentPassword` is required unless the account has no password (Google sign-in). */
export const requestEmailChangeSchema = z.object({
    email,
    currentPassword: z.string().optional(),
})

export const confirmEmailChangeSchema = z.object({
    token: oneTimeToken,
})

export const updateProfileImageSchema = z.object({
    imgSrc: z.string().startsWith(TMP_UPLOADS_URL_PREFIX),
})

export type GoogleLoginInput = z.infer<typeof googleLoginSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type SignupInput = z.infer<typeof signupSchema>
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type UpdatePasswordInput = z.infer<typeof updatePasswordSchema>
export type RequestEmailChangeInput = z.infer<typeof requestEmailChangeSchema>
export type ConfirmEmailChangeInput = z.infer<typeof confirmEmailChangeSchema>
export type UpdateProfileImageInput = z.infer<typeof updateProfileImageSchema>
