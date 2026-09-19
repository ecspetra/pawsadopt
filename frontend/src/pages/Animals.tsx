import { useEffect, useState } from 'react'
import { apiGet } from '../lib/api.ts'
import type { Animal } from '../lib/types.ts'
import Title from '../components/Elements/Title.tsx'
import { formatAge } from '../lib/formatAge.ts'
import Button from '../components/Elements/Button.tsx'
import StatusBadge from '../components/Elements/StatusBadge.tsx'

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
            <div className="mx-auto flex justify-start items-stretch flex-wrap max-w-5xl gap-6">
                {error && <p className="text-sm text-red-600">{error}</p>}
                {animals.map((animal) => (
                    <div
                        key={animal.id}
                        className="flex flex-col rounded-3xl overflow-hidden border border-neutral-200 w-[calc((100%-4.5rem)/4)]"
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
                        <div className="p-6 flex flex-col h-full">
                            <div className="flex items-start justify-between">
                                <Title titleVariant="h3">{animal.name}</Title>
                                <span className="text-sm text-neutral-600 font-normal">
                                    {formatAge(animal.dateOfBirth)}
                                </span>
                            </div>
                            <StatusBadge
                                status={animal.status}
                                className="mb-4"
                            />
                            <span className="border-t border-t-neutral-300 pt-3 text-sm text-mist-500 flex gap-1 items-center justify-start mb-4">
                                <span className="material-icons-outlined">
                                    home
                                </span>
                                {animal.location}
                            </span>
                            <Button className="mt-auto">Apply to Adopt</Button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Animals
