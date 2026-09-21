import { useQuery } from '@tanstack/react-query'
import AnimalList from '../components/AnimalList.tsx'
import { adoptableAnimalsQueryOptions } from '../lib/animalQueries.ts'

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
            {isPending && <p className="text-sm text-neutral-600">Loading…</p>}
            {error && (
                <p role="alert" className="text-sm text-red-600">
                    {error.message}
                </p>
            )}
            {animals &&
                (animals.length > 0 ? (
                    <AnimalList animals={animals} />
                ) : (
                    <p className="text-sm text-neutral-600">
                        No animals found.
                    </p>
                ))}
        </>
    )
}

export default Animals
