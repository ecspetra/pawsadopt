import type { RequestHandler } from 'express'
import { prisma } from '../config/db.ts'
import { getAuthUser } from '../middleware/authMiddleware.ts'
import type { BodyHandler } from '../types/http.ts'
import {
    currentUserListsInclude,
    withCurrentUserFlags,
} from '../utils/currentUserFlags.ts'
import { HttpError } from '../utils/httpError.ts'
import {
    isPrismaError,
    PrismaErrorCode,
    rethrowNotFound,
} from '../utils/prismaErrors.ts'
import { sendSuccess } from '../utils/response.ts'
import type { AddFavoriteInput } from '../validators/favorites.ts'

export const getFavorite: RequestHandler = async (req, res) => {
    const userId = getAuthUser(req).id

    const favoriteItems = await prisma.favoriteListItem.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        include: { animal: { include: currentUserListsInclude(userId) } },
    })

    const favorite = favoriteItems.map(({ animal, ...item }) => ({
        ...item,
        animal: withCurrentUserFlags(animal),
    }))

    sendSuccess(res, { favorite })
}

/** Idempotent: adding an animal that is already a favorite returns the existing entry. */
export const addFavorite: BodyHandler<AddFavoriteInput> = async (req, res) => {
    const userId = getAuthUser(req).id
    const animalId = res.locals.body.id

    const favorite = await prisma.favoriteListItem
        .upsert({
            where: { userId_animalId: { userId, animalId } },
            create: { userId, animalId },
            update: {},
            select: { id: true, userId: true, animalId: true },
        })
        .catch((error: unknown) => {
            throw isPrismaError(
                error,
                PrismaErrorCode.ForeignKeyConstraintFailed,
            )
                ? new HttpError(404, 'Animal not found')
                : error
        })

    sendSuccess(res, { animal: favorite })
}

export const deleteFavorite: RequestHandler<{ id: string }> = async (
    req,
    res,
) => {
    const userId = getAuthUser(req).id
    const animalId = req.params.id

    const deletedAnimal = await prisma.favoriteListItem
        .delete({ where: { userId_animalId: { userId, animalId } } })
        .catch(rethrowNotFound('Animal is not in favorites'))

    sendSuccess(res, { deletedAnimal })
}
