import { prisma } from '../config/db.ts'
import type { Request, Response } from 'express'
import bcrypt from 'bcryptjs'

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
    const adoptionRequests = await prisma.adoptionListItem.findMany({
        select: {
            id: true,
            userPhone: true,
            status: true,
            createdAt: true,
            updatedAt: true,
            message: true,
            reviewNote: true,
            reviewedBy: true,
            user: true,
            animal: true,
        },
    })

    res.status(200).json({
        status: 'success',
        data: { adoptionRequests },
    })
}

export { getAllUsers, updateUser, deleteUser, getAllAdoptionRequests }
