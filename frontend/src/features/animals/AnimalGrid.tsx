import type { AnimalWithUserState } from '../../lib/types.ts'
import AnimalCard from './AnimalCard.tsx'

const AnimalGrid = ({ animals }: { animals: AnimalWithUserState[] }) => (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {animals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
        ))}
    </div>
)

export default AnimalGrid
