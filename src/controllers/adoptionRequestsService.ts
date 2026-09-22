import { prisma } from '../config/db.ts'
import type { AdoptionRequestStatus } from '@cat-shelter/shared'

type FindAdoptionRequestsParams = {
    status?: AdoptionRequestStatus[]
    userId?: string
    page: number
    limit: number
}

const findAdoptionRequests = async ({
    status,
    userId,
    page,
    limit,
}: FindAdoptionRequestsParams) => {
    const where = {
        ...(status && { status: { in: status } }),
        ...(userId && { userId }),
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
            orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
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

export { findAdoptionRequests }
