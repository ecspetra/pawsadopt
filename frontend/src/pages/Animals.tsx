import { useEffect, useState } from 'react'
import { apiGet } from '../lib/api.ts'
import type { Animal } from '../lib/types.ts'

const Animals = () => {
    const [animals, setAnimals] = useState<Animal[]>([])
    const [error, setError] = useState('')

    useEffect(() => {
        apiGet<{ data: { animals: Animal[] } }>('/animals')
            .then((res) => setAnimals(res.data.animals))
            .catch((err) =>
                setError(
                    err instanceof Error ? err.message : 'Something went wrong',
                ),
            )
    }, [])

    return (
        <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-16">
            <h1 className="mb-3 text-2xl font-semibold text-neutral-900">
                Animals
            </h1>
            {error && <p className="text-sm text-red-600">{error}</p>}
            {animals.map((animal) => (
                <div
                    key={animal.id}
                    className="rounded-md border border-neutral-200 p-4"
                >
                    <p className="font-medium text-neutral-900">
                        {animal.name}
                    </p>
                    <p className="text-sm text-neutral-600">
                        {animal.type} · {animal.location}
                    </p>
                </div>
            ))}
        </div>
    )
}

export default Animals
