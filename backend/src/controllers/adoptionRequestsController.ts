import { prisma } from '../config/db.ts'
import type { Request, Response } from 'express'
import type {
    AdoptionRequestInput,
    AnswerAdoptionRequestInput,
    GetAllAdoptionRequestsQuery,
} from '../validators/adoptionRequests.ts'
import { Prisma } from '../generated/prisma/client.ts'
import type { AdoptionRequestsSortOption } from '../constants.ts'

const SORT_ORDER: Record<
    AdoptionRequestsSortOption,
    Prisma.AdoptionListItemOrderByWithRelationInput
> = {
    newest: { createdAt: 'desc' },
    oldest: { createdAt: 'asc' },
}

// Shared by the admin list and the applicant's own list: filters, sort and pagination.
// scope narrows the result, e.g. to one user's requests
const findAdoptionRequests = async (
    {
        name,
        status,
        type,
        location,
        sort,
        page,
        limit,
    }: GetAllAdoptionRequestsQuery,
    scope: Prisma.AdoptionListItemWhereInput = {},
) => {
    const where: Prisma.AdoptionListItemWhereInput = {
        ...scope,
        ...(status && { status: { in: status } }),
        animal: {
            ...(name && { name: { contains: name, mode: 'insensitive' } }),
            ...(type && { type: { in: type } }),
            ...(location && { location: { in: location } }),
        },
    }

    const [adoptionRequests, total] = await prisma.$transaction([
        prisma.adoptionListItem.findMany({
            where,
            select: {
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
            },
            // id breaks ties so equal dates don't shuffle between pages
            orderBy: [SORT_ORDER[sort ?? 'newest'], { id: 'asc' }],
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.adoptionListItem.count({ where }),
    ])

    return {
        adoptionRequests,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    }
}

// Admin: every request. Access is checked by requireAdmin on the route
const getAllAdoptionRequests = async (_req: Request, res: Response) => {
    const data = await findAdoptionRequests(
        res.locals.query as GetAllAdoptionRequestsQuery,
    )

    res.status(200).json({ status: 'success', data })
}

// Applicant: only their own requests. The id comes from the session, not the query
const getMyAdoptionRequests = async (req: Request, res: Response) => {
    const data = await findAdoptionRequests(
        res.locals.query as GetAllAdoptionRequestsQuery,
        { userId: req.user!.id },
    )

    res.status(200).json({ status: 'success', data })
}

const answerAdoptionRequest = async (
    req: Request<{ requestId: string }>,
    res: Response,
) => {
    const { status, reviewNote } = res.locals.body as AnswerAdoptionRequestInput

    const requestId = req.params.requestId
    const userId = req.user!.id

    const adoptionRequest = await prisma.adoptionListItem.update({
        where: { id: requestId },
        data: {
            status: status,
            reviewNote: reviewNote,
            reviewedBy: userId,
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            status: adoptionRequest.status,
            reviewNote: adoptionRequest.reviewNote,
        },
    })
}

const editAdoptionRequest = async (
    req: Request<{ requestId: string }>,
    res: Response,
) => {
    const {
        userFirstName,
        userLastName,
        userEmail,
        userPhone,
        userAddress,
        hasOtherPets,
        message,
    } = res.locals.body as AdoptionRequestInput

    const requestId = req.params.requestId
    const userId = req.user!.id

    const adoptionRequest = await prisma.adoptionListItem.update({
        where: { id: requestId, userId: userId, status: 'Pending' },
        data: {
            userFirstName: userFirstName,
            userLastName: userLastName,
            userEmail: userEmail,
            userPhone: userPhone,
            userAddress: userAddress,
            hasOtherPets: hasOtherPets,
            message: message,
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            adoptionRequest,
        },
    })
}

const deleteAdoptionRequest = async (
    req: Request<{ requestId: string }>,
    res: Response,
) => {
    const userId = req.user!.id
    const requestId = req.params.requestId

    const deletedRequest = await prisma.adoptionListItem.delete({
        where: {
            id: requestId,
            userId: userId,
            status: 'Pending',
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            deletedRequest,
        },
    })
}

export {
    getAllAdoptionRequests,
    getMyAdoptionRequests,
    answerAdoptionRequest,
    editAdoptionRequest,
    deleteAdoptionRequest,
}
