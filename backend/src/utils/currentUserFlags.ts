import type { Prisma } from '../generated/prisma/client.ts'

export const currentUserListsInclude = (userId: string) =>
    ({
        favoriteList: { where: { userId }, select: { id: true } },
        adoptionList: { where: { userId }, select: { id: true } },
    }) satisfies Prisma.AnimalInclude

interface CurrentUserLists {
    favoriteList: unknown[]
    adoptionList: unknown[]
}

export const withCurrentUserFlags = <T extends CurrentUserLists>({
    favoriteList,
    adoptionList,
    ...animal
}: T) => ({
    ...animal,
    isInFavoriteListForCurrentUser: favoriteList.length > 0,
    isInAdoptionListForCurrentUser: adoptionList.length > 0,
})
