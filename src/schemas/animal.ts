import { z } from 'zod'
import {
    ADOPTION_LOCATIONS,
    adoptionRequestSchema,
    priceSchema,
} from '@cat-shelter/shared'
import {
    AdoptionStatus,
    AnimalType,
    FriendlyGroup,
} from '../generated/prisma/enums.ts'
import { listParam } from './helpers.ts'

export const getAllAnimalsQuery = z.object({
    status: listParam(z.enum(AdoptionStatus)),
    type: listParam(z.enum(AnimalType)),
    location: listParam(z.enum(ADOPTION_LOCATIONS)),
    price: listParam(z.string().min(1).transform(Number).pipe(priceSchema)),
    friendlyWithAnimals: listParam(z.enum(AnimalType)),
    friendlyWithGroups: listParam(z.enum(FriendlyGroup)),
    isNeuteredOrSprayed: z.stringbool().optional(),
    isPlayful: z.stringbool().optional(),
    createdBy: listParam(z.uuid()),
})

const required = z.string().trim().min(1, 'Required')

const jsonArray = <T extends z.ZodType>(item: T) =>
    z
        .string()
        .transform((value, ctx) => {
            try {
                return JSON.parse(value)
            } catch {
                ctx.addIssue({ code: 'custom', message: 'Invalid JSON' })
                return z.NEVER
            }
        })
        .pipe(z.array(item))

const animalFields = {
    name: required,
    dateOfBirth: z.iso.datetime(),
    type: z.enum(AnimalType),
    color: required,
    location: z.enum(ADOPTION_LOCATIONS),
    description: required,
}

export const addAnimalBody = z.object({
    ...animalFields,
    dateOfIntake: z.iso.datetime(),
    price: z.string().min(1).transform(Number).pipe(priceSchema),
    preferableFood: jsonArray(z.string()),
    friendlyWithAnimals: jsonArray(z.enum(AnimalType)),
    friendlyWithGroups: jsonArray(z.enum(FriendlyGroup)),
    isNeuteredOrSprayed: z.stringbool(),
    isPlayful: z.stringbool(),
})

export const updateAnimalBody = z
    .object({
        ...animalFields,
        price: priceSchema,
        preferableFood: z.array(z.string()),
        friendlyWithAnimals: z.array(z.enum(AnimalType)),
        friendlyWithGroups: z.array(z.enum(FriendlyGroup)),
        isNeuteredOrSprayed: z.boolean(),
        isPlayful: z.boolean(),
    })
    .partial()

export const getAnimalsCountQuery = z.object({
    status: listParam(z.enum(AdoptionStatus)),
    type: listParam(z.enum(AnimalType)),
    location: listParam(z.enum(ADOPTION_LOCATIONS)),
})

export const applyToAdoptBody = adoptionRequestSchema

export type GetAllAnimalsQuery = z.infer<typeof getAllAnimalsQuery>
export type GetAnimalsCountQuery = z.infer<typeof getAnimalsCountQuery>
export type AddAnimalBody = z.infer<typeof addAnimalBody>
export type UpdateAnimalBody = z.infer<typeof updateAnimalBody>
export type ApplyToAdoptBody = z.infer<typeof applyToAdoptBody>
