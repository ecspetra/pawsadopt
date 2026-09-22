import { z } from 'zod'
import { ADOPTION_REQUEST_STATUS } from '@cat-shelter/shared'
import { listParam, paginationShape } from './helpers.ts'

export const getAllAdoptionRequestsQuery = z.object({
    status: listParam(z.enum(ADOPTION_REQUEST_STATUS)),
    userId: z.string().optional(),
    ...paginationShape,
})

export const getCurrentUserAdoptionRequestsQuery =
    getAllAdoptionRequestsQuery.omit({ userId: true })

export type GetAllAdoptionRequestsQuery = z.infer<
    typeof getAllAdoptionRequestsQuery
>

export type GetCurrentUserAdoptionRequestsQuery = z.infer<
    typeof getCurrentUserAdoptionRequestsQuery
>
