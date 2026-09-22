import { useQuery } from '@tanstack/react-query'
import AnimalCollection from '../components/AnimalCollection.tsx'
import { adoptableAnimalsQueryOptions } from '../lib/queries/animalQueries.ts'

const Animals = () => {
    const {
        data: animals,
        isPending,
        error,
    } = useQuery(adoptableAnimalsQueryOptions)

    return (
        <>
            <h1 className="mb-3 text-2xl font-semibold text-neutral-900">
                Animals
            </h1>
            <AnimalCollection
                animals={animals}
                isPending={isPending}
                error={error}
                emptyMessage="No animals found."
            />
        </>
    )
}

export default Animals
