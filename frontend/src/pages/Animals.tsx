import { useEffect, useState } from 'react'
import { apiGet } from '../lib/api.ts'
import type { Animal } from '../lib/types.ts'
import Title from '../components/Elements/Title.tsx'
import { formatAge } from '../lib/formatAge.ts'

const Animals = () => {
    const [animals, setAnimals] = useState<Animal[]>([])
    const [error, setError] = useState('')

    const getAllAnimals = async () => {
        const statusQuery = 'status=Available&status=RequestSubmitted'

        try {
            const res = await apiGet<{ data: { animals: Animal[] } }>(
                `/animals?${statusQuery}`,
            )
            setAnimals(res.data.animals)
        } catch (err) {
            setAnimals([])
            setError(
                err instanceof Error ? err.message : 'Something went wrong',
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
            <div className="mx-auto flex justify-start items-stretch flex-wrap max-w-5xl gap-3 px-4 py-16">
                {error && <p className="text-sm text-red-600">{error}</p>}
                {animals.map((animal) => (
                    <div
                        key={animal.id}
                        className="rounded-2xl overflow-hidden border border-neutral-200 w-full max-w-[calc(25%-2rem)]"
                    >
                        <div className="relative">
                            <img
                                src={animal.imgSrc}
                                alt="animal-image"
                                className="aspect-square object-cover"
                            />
                            <span className="absolute left-6 bottom-6 bg-white rounded-xl px-3 py-0.5">
                                {animal.type}
                            </span>
                        </div>
                        <div className="p-6">
                            <div className="flex items-start justify-between">
                                <Title titleVariant={'h3'}>{animal.name}</Title>
                                <span className="text-sm text-neutral-600">
                                    {formatAge(animal.dateOfBirth)}
                                </span>
                            </div>
                            <span className="text-sm text-mist-500 block">
                                {animal.status}
                            </span>
                            <span className="text-sm text-mist-500 block">
                                {animal.location}
                            </span>
                            <button>Apply to Adopt</button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Animals
