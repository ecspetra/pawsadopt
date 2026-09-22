import { useQuery } from '@tanstack/react-query'
import AnimalCollection from '../components/AnimalCollection.tsx'
import { favoriteAnimalsQueryOptions } from '../lib/queries/animalQueries.ts'

const FavoriteList = () => {
    const {
        data: animals,
        isPending,
        error,
    } = useQuery(favoriteAnimalsQueryOptions)

    return (
        <>
            <h1 className="mb-3 text-2xl font-semibold text-neutral-900">
                Favorite List
            </h1>
            <AnimalCollection
                animals={animals}
                isPending={isPending}
                error={error}
                emptyMessage="You have no favorite animals yet."
            />
        </>
    )
}

export default FavoriteList
