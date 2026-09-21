import { memo } from 'react'
import AnimalCard from './AnimalCard.tsx'
import type { Animal } from '../lib/types.ts'

interface AnimalListProps {
    animals: Animal[]
}

const AnimalList = ({ animals }: AnimalListProps) => (
    <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {animals.map((animal) => (
            <li key={animal.id}>
                <AnimalCard animal={animal} />
            </li>
        ))}
    </ul>
)

export default memo(AnimalList)
