import type { RequestHandler } from 'express'
import { prisma } from '../config/db.ts'
import {
    AdoptionRequestStatus,
    AdoptionStatus,
    AnimalType,
} from '../generated/prisma/client.ts'
import { sendSuccess } from '../utils/response.ts'

export const getAllUsers: RequestHandler = async (_req, res) => {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            isAdmin: true,
            createdAt: true,
        },
    })

    sendSuccess(res, { users })
}

export const getAdminStatistics: RequestHandler = async (_req, res) => {
    const [
        allAnimalsCount,
        catsCount,
        catsAdoptionRequestsCount,
        dogsCount,
        dogsAdoptionRequestsCount,
        pendingAdoptionRequestsCount,
    ] = await prisma.$transaction([
        prisma.animal.count({
            where: { status: { not: AdoptionStatus.Adopted } },
        }),
        prisma.animal.count({ where: { type: AnimalType.Cat } }),
        prisma.adoptionListItem.count({
            where: { animal: { type: AnimalType.Cat } },
        }),
        prisma.animal.count({ where: { type: AnimalType.Dog } }),
        prisma.adoptionListItem.count({
            where: { animal: { type: AnimalType.Dog } },
        }),
        prisma.adoptionListItem.count({
            where: { status: AdoptionRequestStatus.Pending },
        }),
    ])

    sendSuccess(res, {
        statistics: {
            allAnimalsCount,
            catsCount,
            catsAdoptionRequestsCount,
            dogsCount,
            dogsAdoptionRequestsCount,
            pendingAdoptionRequestsCount,
        },
    })
}
