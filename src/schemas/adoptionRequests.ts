import { z } from 'zod'
import { AdoptionRequestStatus } from '../generated/prisma/enums.ts'
import { listParam, paginationShape } from './helpers.ts'

export const getAllAdoptionRequestsQuery = z.object({
    status: listParam(z.enum(AdoptionRequestStatus)),
    ...paginationShape,
})

export type GetAllAdoptionRequestsQuery = z.infer<
    typeof getAllAdoptionRequestsQuery
>
