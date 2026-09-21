import { useEffect, useState } from 'react'
import { apiGet } from '../lib/api.ts'
import type { Animal } from '../lib/types.ts'
import AnimalCard from '../components/AnimalCard.tsx'

const Animals = () => {
    const [animals, setAnimals] = useState<Animal[]>([])
    const [error, setError] = useState('')

    const getAllAnimals = async () => {
        const statusQuery = 'status=Available&status=Pending'

        try {
            const res = await apiGet<{ data: { animals: Animal[] } }>(
                `/animals?${statusQuery}`,
            )
            setAnimals(res.data.animals)
        } catch (error) {
            setAnimals([])
            setError(
                error instanceof Error ? error.message : 'Something went wrong',
            )
        }
    }

    useEffect(() => {
        getAllAnimals()
    }, [])

    return (
        <>
            <h1 className="mb-3 text-2xl font-semibold text-neutral-900">
                Animals
            </h1>
            <div className="mx-auto flex justify-start items-stretch flex-wrap max-w-5xl gap-6">
                {error && <p className="text-sm text-red-600">{error}</p>}
                {animals.map((animal) => (
                    <AnimalCard animal={animal} />
                ))}
            </div>
        </>
    )
}

export default Animals
