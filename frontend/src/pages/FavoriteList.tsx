import { useQuery } from '@tanstack/react-query'
import { favoriteAnimalsQueryOptions } from '../lib/queries/animalQueries.ts'
import PageBanner from '../components/layout/PageBanner.tsx'
import AsyncList from '../components/ui/AsyncList.tsx'
import AnimalGrid from '../features/animals/AnimalGrid.tsx'

const FavoriteList = () => {
    const { data, isPending, error } = useQuery(favoriteAnimalsQueryOptions)

    return (
        <>
            <PageBanner title="Your Favorite Companions">
                Manage the animals you've saved. You can track their status,
                share their profiles with friends, or proceed to the adoption
                application.
            </PageBanner>
            <AsyncList
                items={data}
                isPending={isPending}
                error={error}
                emptyMessage="You have no favorite animals yet."
            >
                {(animals) => <AnimalGrid animals={animals} />}
            </AsyncList>
        </>
    )
}

export default FavoriteList
