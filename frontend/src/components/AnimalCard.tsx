import Button from './Elements/Button.tsx'
import Title from './Elements/Title.tsx'
import { formatAge } from '../lib/formatAge.ts'
import StatusBadge from './Elements/StatusBadge.tsx'
import type { Animal } from '../lib/types.ts'
import { apiPost } from '../lib/api.ts'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse } from '@fortawesome/free-solid-svg-icons'

interface AnimalCardProps {
    animal: Animal
}

const AnimalCard = ({ animal }: AnimalCardProps) => {
    const [error, setError] = useState('')

    const addFavorite = async (id: string) => {
        try {
            await apiPost('/favorite', { id })
        } catch (error) {
            setError(
                error instanceof Error ? error.message : 'Something went wrong',
            )
        }
    }

    return (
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
                <Button
                    onClick={() => addFavorite(animal.id)}
                    className="absolute right-6 top-6"
                >
                    Add to Favorite
                </Button>
            </div>
            <div className="p-6 flex flex-col h-full">
                <div className="flex items-start justify-between">
                    <Title titleVariant="h3">{animal.name}</Title>
                    <span className="text-sm text-neutral-600 font-normal">
                        {formatAge(animal.dateOfBirth)}
                    </span>
                </div>
                <StatusBadge status={animal.status} className="mb-4" />
                <span className="border-t border-t-neutral-300 pt-3 text-sm text-mist-500 flex gap-1 items-center justify-start mb-4">
                    <FontAwesomeIcon icon={faHouse} className="text-2xl" />
                    {animal.location}
                </span>
                <Button className="mt-auto">Apply to Adopt</Button>
            </div>
        </div>
    )
}

export default AnimalCard
