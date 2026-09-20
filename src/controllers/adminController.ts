import { prisma } from '../config/db.ts'
import type { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import type { GetAllAdoptionRequestsQuery } from '../schemas/adoptionRequests.ts'
import { AdoptionRequestStatus, AnimalType } from '../generated/prisma/enums.ts'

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

const updateUser = async (req: Request<{ id: string }>, res: Response) => {
    const body = req.body
    const userId = req.params.id

    const { name, email, password, isAdmin } = body

    let updatedPassword = password

    if (password !== undefined) {
        const salt = await bcrypt.genSalt(10)
        updatedPassword = await bcrypt.hash(password, salt)
    }

    const updatedUser = await prisma.user.update({
        where: {
            id: userId,
        },
        data: {
            name: name,
            email: email,
            password: updatedPassword,
            isAdmin: isAdmin,
        },
    })

    res.status(200).json({
        status: 'success',
        data: { updatedUser },
    })
}

const deleteUser = async (req: Request<{ id: string }>, res: Response) => {
    const userId = req.params.id

    const deletedUser = await prisma.user.delete({
        where: { id: userId },
    })

    res.status(200).json({
        status: 'success',
        data: { deletedUser },
    })
}

const getAllAdoptionRequests = async (req: Request, res: Response) => {
    const { status, page, limit } = res.locals
        .query as GetAllAdoptionRequestsQuery

    const where = {
        ...(status && { status: { in: status } }),
    }

    const [adoptionRequests, total] = await prisma.$transaction([
        prisma.adoptionListItem.findMany({
            where,
            select: {
                id: true,
                userPhone: true,
                status: true,
                createdAt: true,
                updatedAt: true,
                message: true,
                reviewNote: true,
                reviewedBy: true,
                user: { select: { id: true, name: true, email: true } },
                animal: true,
            },
            orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.adoptionListItem.count({ where }),
    ])

    res.status(200).json({
        status: 'success',
        data: {
            adoptionRequests,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        },
    })
}

const getAdminStatistics = async (req: Request, res: Response) => {
    const allAnimalsCount = await prisma.animal.count()

    const catsCount = await prisma.animal.count({
        where: { type: AnimalType.Cat },
    })

    const dogsCount = await prisma.animal.count({
        where: { type: AnimalType.Dog },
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
                dogsCount,
                pendingAdoptionRequestsCount,
            },
        },
    })
}

export {
    getAllUsers,
    updateUser,
    deleteUser,
    getAllAdoptionRequests,
    getAdminStatistics,
}
