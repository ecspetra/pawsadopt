import { z } from 'zod'
import { TMP_UPLOADS_URL_PREFIX } from '../utils/uploads.ts'
import { email, nonEmpty, password, signupSchema } from './helpers.ts'

export {
    type ForgotPasswordInput,
    forgotPasswordSchema,
    type LoginInput,
    loginSchema,
    type SignupInput,
    signupSchema,
} from './helpers.ts'

export const googleLoginSchema = z.object({
    code: nonEmpty,
})

export const resetPasswordSchema = z.object({
    token: nonEmpty,
    newPassword: password,
})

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

export const requestEmailChangeSchema = z.object({
    email,
    currentPassword: z.string().optional(),
})

export const confirmEmailChangeSchema = z.object({
    token: nonEmpty,
})

export const updateProfileImageSchema = z.object({
    imgSrc: z.string().startsWith(TMP_UPLOADS_URL_PREFIX),
})

export type GoogleLoginInput = z.infer<typeof googleLoginSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type UpdatePasswordInput = z.infer<typeof updatePasswordSchema>
export type RequestEmailChangeInput = z.infer<typeof requestEmailChangeSchema>
export type ConfirmEmailChangeInput = z.infer<typeof confirmEmailChangeSchema>
export type UpdateProfileImageInput = z.infer<typeof updateProfileImageSchema>
