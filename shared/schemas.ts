import { z } from 'zod'
import {
    ADOPTION_LOCATIONS,
    ADOPTION_REQUEST_STATUS,
    ADOPTION_STATUS,
    AGE_GROUPS,
    ANIMAL_SORT_OPTIONS,
    ANIMAL_TYPES,
    FRIENDLY_GROUPS,
    SIZE_GROUPS,
} from './constants.ts'

const required = z.string().trim().min(1, 'Required')
const email = required.pipe(z.email('Enter a valid email'))
const phone = z
    .string()
    .trim()
    .regex(/^\+?[0-9\s()-]{7,20}$/, 'Enter a valid phone number')
const date = z.iso.date('Enter a valid date')

export const priceSchema = z
    .number({ error: 'Enter a price' })
    .int('Must be a whole number')
    .min(0, 'Cannot be negative')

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

export const animalSearchSchema = z.object({
    // .optional() goes last so the key stays optional in the output type too
    name: z
        .string()
        .trim()
        .transform((v) => v || undefined)
        .optional(),
    status: z.array(z.enum(ADOPTION_STATUS)).optional(),
    type: z.array(z.enum(ANIMAL_TYPES)).optional(),
    location: z.array(z.enum(ADOPTION_LOCATIONS)).optional(),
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

export const updateUserSchema = z
    .object({
        ...signupSchema.shape,
    })
    .partial()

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
    color: required,
    location: z.enum(ADOPTION_LOCATIONS),
    price: priceSchema,
    preferableFood: z.array(z.string().trim().min(1)),
    friendlyWithAnimals: z.array(z.enum(ANIMAL_TYPES)),
    friendlyWithGroups: z.array(z.enum(FRIENDLY_GROUPS)),
    description: required,
    isNeuteredOrSprayed: z.boolean(),
    isPlayful: z.boolean(),
})

export const updateAnimalSchema = addAnimalSchema
    .omit({ dateOfIntake: true })
    .partial()

export const answerAdoptionRequestSchema = z.object({
    status: z.enum(ADOPTION_REQUEST_STATUS),
    reviewNote: required,
})

export type LoginInput = z.infer<typeof loginSchema>
export type AnimalSearchInput = z.infer<typeof animalSearchSchema>
export type SignupInput = z.infer<typeof signupSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type AdoptionRequestInput = z.infer<typeof adoptionRequestSchema>
export type AddAnimalInput = z.infer<typeof addAnimalSchema>
export type UpdateAnimalInput = z.infer<typeof updateAnimalSchema>
export type AnswerAdoptionRequestInput = z.infer<
    typeof answerAdoptionRequestSchema
>
