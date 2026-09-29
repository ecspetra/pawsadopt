import { prisma } from '../config/db.ts'
import type { Request, Response } from 'express'
import { AdoptionRequestStatus, AnimalType } from '../generated/prisma/enums.ts'
import type { GetAllAdoptionRequestsQuery } from '../validators/adoptionRequests.ts'
import { findAdoptionRequests } from './adoptionRequestsService.ts'

const getAllUsers = async (req: Request, res: Response) => {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            isAdmin: true,
            createdAt: true,
        },
    })

    res.status(200).json({
        status: 'success',
        data: { users },
    })
}

const getAdminStatistics = async (req: Request, res: Response) => {
    const allAnimalsCount = await prisma.animal.count()

    const catsCount = await prisma.animal.count({
        where: { type: AnimalType.Cat },
    })

    const catsAdoptionRequestsCount = await prisma.adoptionListItem.count({
        where: {
            animal: { type: AnimalType.Cat },
        },
    })

    const dogsCount = await prisma.animal.count({
        where: { type: AnimalType.Dog },
    })

    const dogsAdoptionRequestsCount = await prisma.adoptionListItem.count({
        where: {
            animal: { type: AnimalType.Dog },
        },
    })

    const pendingAdoptionRequestsCount = await prisma.adoptionListItem.count({
        where: { status: AdoptionRequestStatus.Pending },
    })

    res.status(200).json({
        status: 'success',
        data: {
            statistics: {
                allAnimalsCount,
                catsCount,
                catsAdoptionRequestsCount,
                dogsCount,
                dogsAdoptionRequestsCount,
                pendingAdoptionRequestsCount,
            },
        },
    })
}

const getAllAdoptionRequests = async (req: Request, res: Response) => {
    const query = res.locals.query as GetAllAdoptionRequestsQuery
    const data = await findAdoptionRequests(query)
    res.status(200).json({ status: 'success', data })
}

export { getAllUsers, getAdminStatistics, getAllAdoptionRequests }
