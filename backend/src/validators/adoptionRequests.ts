import { z } from 'zod'
import {
    ADOPTION_LOCATIONS,
    ADOPTION_REQUEST_STATUS,
    ADOPTION_REQUESTS_SORT_OPTIONS,
    ANIMAL_TYPES,
} from '../constants.ts'
import {
    email,
    listParam,
    paginationShape,
    phone,
    required,
} from './helpers.ts'

export const adoptionRequestSchema = z.object({
    userFirstName: required,
    userLastName: required,
    userEmail: email,
    userPhone: phone,
    userAddress: required,
    hasOtherPets: z.boolean(),
    message: z.string().trim().min(10, 'Tell us a bit more (10+ characters)'),
})

export const answerAdoptionRequestSchema = z.object({
    status: z.enum(ADOPTION_REQUEST_STATUS),
    reviewNote: required,
})

export const getAllAdoptionRequestsQuery = z.object({
    name: z
        .string()
        .trim()
        .transform((v) => v || undefined)
        .optional(),
    status: listParam(z.enum(ADOPTION_REQUEST_STATUS)),
    type: listParam(z.enum(ANIMAL_TYPES)),
    location: listParam(z.enum(ADOPTION_LOCATIONS)),
    sort: z.enum(ADOPTION_REQUESTS_SORT_OPTIONS).optional(),
    ...paginationShape(),
})

export type AdoptionRequestInput = z.infer<typeof adoptionRequestSchema>
export type AnswerAdoptionRequestInput = z.infer<
    typeof answerAdoptionRequestSchema
>

export type GetAllAdoptionRequestsQuery = z.infer<
    typeof getAllAdoptionRequestsQuery
>
