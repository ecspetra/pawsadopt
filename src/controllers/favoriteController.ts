import { prisma } from '../config/db.ts'
import type { Request, Response } from 'express'

const getFavorite = async (req: Request, res: Response) => {
    const userId = req.user!.id

    const favoriteItems = await prisma.favoriteListItem.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        include: {
            animal: {
                include: {
                    favoriteList: { where: { userId }, select: { id: true } },
                    adoptionList: { where: { userId }, select: { id: true } },
                },
            },
        },
    })

    const favorite = favoriteItems.map(
        ({ animal: { favoriteList, adoptionList, ...animal }, ...item }) => ({
            ...item,
            animal: {
                ...animal,
                isInFavoriteListForCurrentUser: favoriteList.length > 0,
                isInAdoptionListForCurrentUser: adoptionList.length > 0,
            },
        }),
    )

    res.status(200).json({
        status: 'success',
        data: { favorite },
    })
}

const addFavorite = async (req: Request, res: Response) => {
    const animalId = req.body.id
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
    const userId = req.user!.id

    const deletedAnimal = await prisma.favoriteListItem.delete({
        where: { userId_animalId: { userId, animalId } },
    })

    res.status(200).json({
        status: 'success',
        data: { deletedAnimal },
    })
}

export { getFavorite, addFavorite, deleteFavorite }
