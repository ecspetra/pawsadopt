import { z } from 'zod'
import { ADOPTION_LOCATIONS } from '@cat-shelter/shared'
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
    friendlyWithAnimals: listParam(z.enum(AnimalType)),
    friendlyWithGroups: listParam(z.enum(FriendlyGroup)),
    isNeuteredOrSprayed: z.stringbool().optional(),
    isPlayful: z.stringbool().optional(),
    createdBy: listParam(z.uuid()),
})

export const getAnimalsCountQuery = z.object({
    status: listParam(z.enum(AdoptionStatus)),
    type: listParam(z.enum(AnimalType)),
    location: listParam(z.enum(ADOPTION_LOCATIONS)),
})

export type GetAllAnimalsQuery = z.infer<typeof getAllAnimalsQuery>
export type GetAnimalsCountQuery = z.infer<typeof getAnimalsCountQuery>
