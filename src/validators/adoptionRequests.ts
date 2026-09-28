import { z } from 'zod'
import { ADOPTION_REQUEST_STATUS } from '../constants.ts'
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
    status: listParam(z.enum(ADOPTION_REQUEST_STATUS)),
    userId: z.string().optional(),
    ...paginationShape,
})

export const getCurrentUserAdoptionRequestsQuery =
    getAllAdoptionRequestsQuery.omit({ userId: true })

export type AdoptionRequestInput = z.infer<typeof adoptionRequestSchema>
export type AnswerAdoptionRequestInput = z.infer<
    typeof answerAdoptionRequestSchema
>

export type GetAllAdoptionRequestsQuery = z.infer<
    typeof getAllAdoptionRequestsQuery
>

export type GetCurrentUserAdoptionRequestsQuery = z.infer<
    typeof getCurrentUserAdoptionRequestsQuery
>
