import { z } from 'zod'
import {
    ADOPTION_LOCATIONS,
    ADOPTION_STATUS,
    ANIMAL_TYPES,
    FRIENDLY_GROUPS,
    priceSchema,
} from '@cat-shelter/shared'
import { listParam } from './helpers.ts'

export const getAllAnimalsQuery = z.object({
    status: listParam(z.enum(ADOPTION_STATUS)),
    type: listParam(z.enum(ANIMAL_TYPES)),
    location: listParam(z.enum(ADOPTION_LOCATIONS)),
    price: listParam(z.string().min(1).transform(Number).pipe(priceSchema)),
    friendlyWithAnimals: listParam(z.enum(ANIMAL_TYPES)),
    friendlyWithGroups: listParam(z.enum(FRIENDLY_GROUPS)),
    isNeuteredOrSprayed: z.stringbool().optional(),
    isPlayful: z.stringbool().optional(),
    createdBy: listParam(z.uuid()),
})

export const getAnimalsCountQuery = z.object({
    status: listParam(z.enum(ADOPTION_STATUS)),
    type: listParam(z.enum(ANIMAL_TYPES)),
    location: listParam(z.enum(ADOPTION_LOCATIONS)),
})

export type GetAllAnimalsQuery = z.infer<typeof getAllAnimalsQuery>
export type GetAnimalsCountQuery = z.infer<typeof getAnimalsCountQuery>
