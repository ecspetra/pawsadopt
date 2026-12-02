import { z } from 'zod'
import {
    ADOPTION_LOCATIONS,
    ADOPTION_REQUEST_STATUS,
    ANIMAL_SEXES,
    ANIMAL_TYPES,
    FRIENDLY_GROUPS,
} from './constants.ts'

export const normalizeEmail = (value: string) => value.trim().toLowerCase()

export const isSameEmail = (a: string, b: string) =>
    normalizeEmail(a) === normalizeEmail(b)

export const nonEmpty = z.string().min(1, 'Required')

export const required = z.string().trim().min(1, 'Required')

export const email = z
    .string()
    .overwrite(normalizeEmail)
    .min(1, 'Required')
    .pipe(z.email('Enter a valid email'))

export const password = z
    .string()
    .min(8, 'Password must be at least 8 characters')

export const phone = z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{7,20}$/, 'Enter a valid phone number')

export const date = z.iso.date('Enter a valid date')

export const price = z
    .number({ error: 'Enter a price' })
    .int('Must be a whole number')
    .min(0, 'Cannot be negative')

export const searchText = z
    .string()
    .trim()
    .transform((value) => value || undefined)
    .optional()

export const loginSchema = z.object({
    email,
    password: nonEmpty,
})

export const signupSchema = z.object({
    firstName: required,
    lastName: required,
    email,
    password,
})

export const forgotPasswordSchema = loginSchema.pick({ email: true })

export const adoptionRequestSchema = z.object({
    userFirstName: required,
    userLastName: required,
    userEmail: email,
    userPhone: phone,
    userAddress: required,
    hasOtherPets: z.boolean(),
    message: z.string().trim().min(10, 'Tell us a bit more (10+ characters)'),
})

export const answerAdoptionRequestSchema = z.object({
    status: z.enum(ADOPTION_REQUEST_STATUS).exclude(['Pending']),
    reviewNote: required,
})

export const animalFieldsSchema = z.object({
    name: required,
    dateOfBirth: date,
    dateOfIntake: date,
    type: z.enum(ANIMAL_TYPES),
    sex: z.enum(ANIMAL_SEXES),
    color: required,
    location: z.enum(ADOPTION_LOCATIONS),
    price,
    size: z
        .number({ error: 'Enter a size' })
        .int('Must be a whole number')
        .min(1, 'Must be at least 1'),
    friendlyWithAnimals: z.array(z.enum(ANIMAL_TYPES)),
    friendlyWithGroups: z.array(z.enum(FRIENDLY_GROUPS)),
    description: required,
    isNeuteredOrSprayed: z.boolean(),
    isVaccinated: z.boolean(),
    isMicrochipped: z.boolean(),
    isHouseTrained: z.boolean(),
    isPlayful: z.boolean(),
})

export type LoginInput = z.infer<typeof loginSchema>
export type SignupInput = z.infer<typeof signupSchema>
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>
export type AdoptionRequestInput = z.infer<typeof adoptionRequestSchema>
export type AnswerAdoptionRequestInput = z.infer<
    typeof answerAdoptionRequestSchema
>
