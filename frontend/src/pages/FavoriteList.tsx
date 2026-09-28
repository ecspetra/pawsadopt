import { useQuery } from '@tanstack/react-query'
import AnimalCollection from '../components/AnimalCollection.tsx'
import { favoriteAnimalsQueryOptions } from '../lib/queries/animalQueries.ts'
import TopBanner from '../components/TopBanner.tsx'

const FavoriteList = () => {
    const {
        data: animals,
        isPending,
        error,
    } = useQuery(favoriteAnimalsQueryOptions)

    return (
        <>
            <TopBanner title="Your Favorite Companions">
                Manage the animals you've saved. You can track their status,
                share their profiles with friends, or proceed to the adoption
                application.
            </TopBanner>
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
