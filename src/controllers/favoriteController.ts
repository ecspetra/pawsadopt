import { prisma } from '../config/db.ts'
import type { Request, Response } from 'express'

const getFavorite = async (req: Request, res: Response) => {
    const userId = req.user!.id

    const favorites = await prisma.favoriteListItem.findMany({
        where: { userId: userId },
        include: { animal: true },
    })

    res.status(200).json({
        status: 'success',
        data: { favorites },
    })
}

const addFavorite = async (req: Request, res: Response) => {
    const body = req.body

    const { animalId } = body

    const userId = req.user!.id

    const animal = await prisma.favoriteListItem.create({
        data: {
            userId: userId,
            animalId: animalId,
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            animal: {
                id: animal.id,
                userId: animal.userId,
                animalId: animal.animalId,
            },
        },
    })
}

const deleteFavorite = async (req: Request<{ id: string }>, res: Response) => {
    const animalId = req.params.id

    const deletedAnimal = await prisma.favoriteListItem.delete({
        where: { id: animalId },
    })

    res.status(200).json({
        status: 'success',
        data: { deletedAnimal },
    })
}

export { getFavorite, addFavorite, deleteFavorite }
