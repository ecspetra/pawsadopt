import { z } from 'zod'
import {
    ADOPTION_LOCATIONS,
    ADOPTION_REQUEST_STATUS,
    ADOPTION_REQUESTS_SORT_OPTIONS,
    ANIMAL_TYPES,
} from '../constants.ts'
import { listParam, paginationShape, searchText } from './helpers.ts'

export {
    type AdoptionRequestInput,
    adoptionRequestSchema,
    type AnswerAdoptionRequestInput,
    answerAdoptionRequestSchema,
} from './helpers.ts'

export const getAllAdoptionRequestsQuery = z.object({
    name: searchText,
    status: listParam(z.enum(ADOPTION_REQUEST_STATUS)),
    type: listParam(z.enum(ANIMAL_TYPES)),
    location: listParam(z.enum(ADOPTION_LOCATIONS)),
    sort: z.enum(ADOPTION_REQUESTS_SORT_OPTIONS).optional(),
    ...paginationShape(),
})

export type GetAllAdoptionRequestsQuery = z.infer<
    typeof getAllAdoptionRequestsQuery
>
