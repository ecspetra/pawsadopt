import type { Prisma } from '../generated/prisma/client.ts'

/** Includes the current user's favorite/adoption list entries of an animal (at most one each). */
export const currentUserListsInclude = (userId: string) =>
    ({
        favoriteList: { where: { userId }, select: { id: true } },
        adoptionList: { where: { userId }, select: { id: true } },
    }) satisfies Prisma.AnimalInclude

interface CurrentUserLists {
    favoriteList: unknown[]
    adoptionList: unknown[]
}

export const getCurrentUserFlags = ({
    favoriteList,
    adoptionList,
}: CurrentUserLists) => ({
    isInFavoriteListForCurrentUser: favoriteList.length > 0,
    isInAdoptionListForCurrentUser: adoptionList.length > 0,
})

/** Replaces the included list entries with the `isIn...ForCurrentUser` flags. */
export const withCurrentUserFlags = <T extends CurrentUserLists>({
    favoriteList,
    adoptionList,
    ...animal
}: T) => ({
    ...animal,
    ...getCurrentUserFlags({ favoriteList, adoptionList }),
})
