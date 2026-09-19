import { z } from 'zod'
import { ADOPTION_LOCATIONS } from '@cat-shelter/shared'
import { AdoptionStatus, AnimalType } from '../generated/prisma/enums.ts'

// ?type=Cat  or  ?type=Cat&type=Dog  ->  string[]
const listParam = <T extends z.ZodType>(item: T) =>
    z.preprocess(
        (value) =>
            value === undefined
                ? undefined
                : Array.isArray(value)
                  ? value
                  : [value],
        z.array(item).optional(),
    )

export const getAllAnimalsQuery = z.object({
    status: listParam(z.enum(AdoptionStatus)),
    type: listParam(z.enum(AnimalType)),
    location: listParam(z.enum(ADOPTION_LOCATIONS)),
})

export type GetAllAnimalsQuery = z.infer<typeof getAllAnimalsQuery>
