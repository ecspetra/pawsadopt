import type { RequestHandler } from 'express'
import { prisma } from '../config/db.ts'
import type { AdoptionRequestsSortOption } from '../constants.ts'
import {
    AdoptionRequestStatus,
    type Prisma,
} from '../generated/prisma/client.ts'
import { getAuthUser } from '../middleware/authMiddleware.ts'
import type { BodyHandler, QueryHandler } from '../types/http.ts'
import { toPagination, toSkipTake } from '../utils/pagination.ts'
import { containsText, inList } from '../utils/queryFilters.ts'
import { rethrowNotFound } from '../utils/prismaErrors.ts'
import { sendSuccess } from '../utils/response.ts'
import type {
    AdoptionRequestInput,
    AnswerAdoptionRequestInput,
    GetAllAdoptionRequestsQuery,
} from '../validators/adoptionRequests.ts'

type AdoptionRequestParams = { requestId: string }

const SORT_ORDER: Record<
    AdoptionRequestsSortOption,
    Prisma.AdoptionListItemOrderByWithRelationInput
> = {
    newest: { createdAt: 'desc' },
    oldest: { createdAt: 'asc' },
}

const DEFAULT_SORT: AdoptionRequestsSortOption = 'newest'

const adoptionRequestSelect = {
    id: true,
    userFirstName: true,
    userLastName: true,
    userEmail: true,
    userPhone: true,
    status: true,
    userAddress: true,
    hasOtherPets: true,
    createdAt: true,
    updatedAt: true,
    message: true,
    reviewNote: true,
    reviewedBy: true,
    user: {
        select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
        },
    },
    animal: true,
} satisfies Prisma.AdoptionListItemSelect

const ownPendingRequest = (requestId: string, userId: string) =>
    ({
        id: requestId,
        userId,
        status: AdoptionRequestStatus.Pending,
    }) satisfies Prisma.AdoptionListItemWhereUniqueInput

const OWN_PENDING_REQUEST_NOT_FOUND =
    'Adoption request not found or can no longer be changed'

const findAdoptionRequests = async (
    query: GetAllAdoptionRequestsQuery,
    scope: Prisma.AdoptionListItemWhereInput = {},
) => {
    const { name, status, type, location, sort } = query

    const where: Prisma.AdoptionListItemWhereInput = {
        ...scope,
        status: inList(status),
        animal: {
            name: containsText(name),
            type: inList(type),
            location: inList(location),
        },
    }

    const [adoptionRequests, total] = await prisma.$transaction([
        prisma.adoptionListItem.findMany({
            where,
            select: adoptionRequestSelect,
            orderBy: [SORT_ORDER[sort ?? DEFAULT_SORT], { id: 'asc' }],
            ...toSkipTake(query),
        }),
        prisma.adoptionListItem.count({ where }),
    ])

    return { adoptionRequests, pagination: toPagination(query, total) }
}

export const getAllAdoptionRequests: QueryHandler<
    GetAllAdoptionRequestsQuery
> = async (_req, res) => {
    sendSuccess(res, await findAdoptionRequests(res.locals.query))
}

export const getMyAdoptionRequests: QueryHandler<
    GetAllAdoptionRequestsQuery
> = async (req, res) => {
    sendSuccess(
        res,
        await findAdoptionRequests(res.locals.query, {
            userId: getAuthUser(req).id,
        }),
    )
}

export const answerAdoptionRequest: BodyHandler<
    AnswerAdoptionRequestInput,
    AdoptionRequestParams
> = async (req, res) => {
    const { status, reviewNote } = res.locals.body

    const adoptionRequest = await prisma.adoptionListItem
        .update({
            where: {
                id: req.params.requestId,
                status: AdoptionRequestStatus.Pending,
            },
            data: {
                status,
                reviewNote,
                reviewedBy: getAuthUser(req).id,
                updatedAt: new Date(),
            },
            select: { status: true, reviewNote: true },
        })
        .catch(
            rethrowNotFound('Adoption request not found or already answered'),
        )

    sendSuccess(res, adoptionRequest)
}

export const editAdoptionRequest: BodyHandler<
    AdoptionRequestInput,
    AdoptionRequestParams
> = async (req, res) => {
    const adoptionRequest = await prisma.adoptionListItem
        .update({
            where: ownPendingRequest(req.params.requestId, getAuthUser(req).id),
            data: { ...res.locals.body, updatedAt: new Date() },
        })
        .catch(rethrowNotFound(OWN_PENDING_REQUEST_NOT_FOUND))

    sendSuccess(res, { adoptionRequest })
}

export const deleteAdoptionRequest: RequestHandler<
    AdoptionRequestParams
> = async (req, res) => {
    const deletedRequest = await prisma.adoptionListItem
        .delete({
            where: ownPendingRequest(req.params.requestId, getAuthUser(req).id),
        })
        .catch(rethrowNotFound(OWN_PENDING_REQUEST_NOT_FOUND))

    sendSuccess(res, { deletedRequest })
}
