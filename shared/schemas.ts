import { z } from 'zod'
import {
    ADOPTION_LOCATIONS,
    ANIMAL_TYPES,
    FRIENDLY_GROUPS,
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
    preferableFood: z.string(),
    friendlyWithAnimals: z.array(z.enum(ANIMAL_TYPES)),
    friendlyWithGroups: z.array(z.enum(FRIENDLY_GROUPS)),
    description: required,
    isNeuteredOrSprayed: z.boolean(),
    isPlayful: z.boolean(),
})

export type LoginInput = z.infer<typeof loginSchema>
export type SignupInput = z.infer<typeof signupSchema>
export type AdoptionRequestInput = z.infer<typeof adoptionRequestSchema>
export type AddAnimalInput = z.infer<typeof addAnimalSchema>
