import { z } from 'zod'
import {
    ADOPTION_LOCATIONS,
    ADOPTION_STATUS,
    AGE_GROUPS,
    ANIMAL_SORT_OPTIONS,
    ANIMAL_TYPES,
    FRIENDLY_GROUPS,
    priceSchema,
    SIZE_GROUPS,
} from '@cat-shelter/shared'
import { listParam } from './helpers.ts'

export const getAllAnimalsQuery = z.object({
    name: z.string().trim().min(1).optional(),
    status: listParam(z.enum(ADOPTION_STATUS)),
    type: listParam(z.enum(ANIMAL_TYPES)),
    location: listParam(z.enum(ADOPTION_LOCATIONS)),
    price: listParam(z.string().min(1).transform(Number).pipe(priceSchema)),
    friendlyWithAnimals: listParam(z.enum(ANIMAL_TYPES)),
    friendlyWithGroups: listParam(z.enum(FRIENDLY_GROUPS)),
    isNeuteredOrSprayed: z.stringbool().optional(),
    isPlayful: z.stringbool().optional(),
    isVaccinated: z.stringbool().optional(),
    isMicrochipped: z.stringbool().optional(),
    isHouseTrained: z.stringbool().optional(),
    age: listParam(z.enum(AGE_GROUPS)),
    size: listParam(z.enum(SIZE_GROUPS)),
    sort: z.enum(ANIMAL_SORT_OPTIONS).optional(),
    createdBy: listParam(z.uuid()),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(12),
})

export const getAnimalsCountQuery = z.object({
    status: listParam(z.enum(ADOPTION_STATUS)),
    type: listParam(z.enum(ANIMAL_TYPES)),
    location: listParam(z.enum(ADOPTION_LOCATIONS)),
})

export type GetAllAnimalsQuery = z.infer<typeof getAllAnimalsQuery>
export type GetAnimalsCountQuery = z.infer<typeof getAnimalsCountQuery>
