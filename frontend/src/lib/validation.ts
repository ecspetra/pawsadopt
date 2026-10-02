import { z } from 'zod'
import {
    ADOPTION_LOCATIONS,
    ADOPTION_REQUEST_STATUS,
    ADOPTION_REQUESTS_SORT_OPTIONS,
    ADOPTION_STATUS,
    AGE_GROUPS,
    ANIMAL_SEXES,
    ANIMAL_SORT_OPTIONS,
    ANIMAL_TYPES,
    FRIENDLY_GROUPS,
    IMAGE_MIME_TYPES,
    MAX_IMAGE_SIZE,
    SIZE_GROUPS,
} from './constants.ts'

const required = z.string().trim().min(1, 'Required')
const email = required.pipe(z.email('Enter a valid email'))
const phone = z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{7,20}$/, 'Enter a valid phone number')
const date = z.iso.date('Enter a valid date')

export const loginSchema = z.object({
    email,
    password: z.string().min(1, 'Required'),
})

export const signupSchema = z.object({
    firstName: required,
    lastName: required,
    email,
    password: z.string().min(8, 'Password must be at least 8 characters'),
})

export const forgotPasswordSchema = loginSchema.pick({ email: true })

export const resetPasswordSchema = z
    .object({
        newPassword: z
            .string()
            .min(8, 'Password must be at least 8 characters'),
        confirmPassword: z.string().min(1, 'Required'),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        path: ['confirmPassword'],
        message: 'Passwords do not match',
    })

export const editProfileSchema = signupSchema.pick({
    firstName: true,
    lastName: true,
    email: true,
})

export const updatePasswordSchema = z
    .object({
        // Empty for accounts without a password; the server enforces it otherwise
        currentPassword: z.string(),
        newPassword: signupSchema.shape.password,
        confirmPassword: z.string().min(1, 'Required'),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        path: ['confirmPassword'],
        message: 'Passwords do not match',
    })
    .refine(
        (data) =>
            !data.currentPassword || data.newPassword !== data.currentPassword,
        {
            path: ['newPassword'],
            message: 'New password must be different from the current one',
        },
    )

export const animalSearchSchema = z.object({
    name: z
        .string()
        .trim()
        .transform((v) => v || undefined)
        .optional(),
    status: z.array(z.enum(ADOPTION_STATUS)).optional(),
    type: z.array(z.enum(ANIMAL_TYPES)).optional(),
    sex: z.array(z.enum(ANIMAL_SEXES)).optional(),
    location: z.array(z.enum(ADOPTION_LOCATIONS)).optional(),
    price: z
        .number({ error: 'Enter a price' })
        .int('Must be a whole number')
        .min(0, 'Cannot be negative')
        .optional(),
    friendlyWithGroups: z.array(z.enum(FRIENDLY_GROUPS)).optional(),
    isPlayful: z.boolean().optional(),
    isVaccinated: z.boolean().optional(),
    isNeuteredOrSprayed: z.boolean().optional(),
    isMicrochipped: z.boolean().optional(),
    isHouseTrained: z.boolean().optional(),
    age: z.array(z.enum(AGE_GROUPS)).optional(),
    size: z.array(z.enum(SIZE_GROUPS)).optional(),
    sort: z.enum(ANIMAL_SORT_OPTIONS).optional(),
})

export const adoptionRequestsSearchSchema = z.object({
    name: z
        .string()
        .trim()
        .transform((v) => v || undefined)
        .optional(),
    status: z.array(z.enum(ADOPTION_REQUEST_STATUS)).optional(),
    type: z.array(z.enum(ANIMAL_TYPES)).optional(),
    location: z.array(z.enum(ADOPTION_LOCATIONS)).optional(),
    sort: z.enum(ADOPTION_REQUESTS_SORT_OPTIONS).optional(),
})

export const animalSortBySchema = z.object({
    sortBy: z.enum([
        'name',
        'type',
        'status',
        'price',
        'dateOfIntake',
        'location',
    ]),
    order: z.enum(['asc', 'desc']),
})

export const adoptionRequestSchema = z.object({
    userFirstName: required,
    userLastName: required,
    userEmail: email,
    userPhone: phone,
    userAddress: required,
    hasOtherPets: z.boolean(),
    message: z.string().trim().min(10, 'Tell us a bit more (10+ characters)'),
})

export const addAnimalSchema = z.object({
    name: required,
    dateOfBirth: date,
    dateOfIntake: date,
    type: z.enum(ANIMAL_TYPES),
    sex: z.enum(ANIMAL_SEXES),
    color: required,
    location: z.enum(ADOPTION_LOCATIONS),
    price: z
        .number({ error: 'Enter a price' })
        .int('Must be a whole number')
        .min(0, 'Cannot be negative'),
    preferableFood: z
        .string()
        .trim()
        .refine(
            (value) => value.split(',').some((food) => food.trim()),
            'Add at least one food',
        ),
    friendlyWithAnimals: z.array(z.enum(ANIMAL_TYPES)),
    friendlyWithGroups: z.array(z.enum(FRIENDLY_GROUPS)),
    description: required,
    isNeuteredOrSprayed: z.boolean(),
    isVaccinated: z.boolean(),
    isMicrochipped: z.boolean(),
    isHouseTrained: z.boolean(),
    size: z
        .number({ error: 'Enter a size' })
        .int('Must be a whole number')
        .min(1, 'Must be at least 1'),
    isPlayful: z.boolean(),
    imgSrc: z
        .instanceof(FileList)
        .refine(
            (files) =>
                files.length === 0 || IMAGE_MIME_TYPES.includes(files[0].type),
            'Select a JPG, PNG or WebP image',
        )
        .refine(
            (files) => files.length === 0 || files[0].size <= MAX_IMAGE_SIZE,
            'The photo must be 5 MB or smaller',
        ),
})

export const answerAdoptionRequestSchema = z.object({
    status: z.enum(ADOPTION_REQUEST_STATUS),
    reviewNote: required,
})

export type LoginInput = z.infer<typeof loginSchema>
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
export type AnimalSearchInput = z.infer<typeof animalSearchSchema>
export type AdoptionRequestsSearchInput = z.infer<
    typeof adoptionRequestsSearchSchema
>
export type AnimalSortByInput = z.infer<typeof animalSortBySchema>
export type SignupInput = z.infer<typeof signupSchema>
export type EditProfileInput = z.infer<typeof editProfileSchema>
export type UpdatePasswordInput = z.infer<typeof updatePasswordSchema>
export type AdoptionRequestInput = z.infer<typeof adoptionRequestSchema>
export type AddAnimalInput = z.infer<typeof addAnimalSchema>
export type AnswerAdoptionRequestInput = z.infer<
    typeof answerAdoptionRequestSchema
>
