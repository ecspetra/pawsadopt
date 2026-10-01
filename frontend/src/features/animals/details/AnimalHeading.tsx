import type { Animal } from '../../../lib/types.ts'
import { formatDate } from '../../../lib/formatDate.ts'
import Title from '../../../components/ui/Title.tsx'
import AnimalLocation from '../AnimalLocation.tsx'

// Name, price, location and last update
const AnimalHeading = ({ animal }: { animal: Animal }) => (
    <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-4">
            <Title titleVariant="h1">{animal.name}</Title>
            <span className="text-3xl font-semibold">${animal.price}</span>
        </div>
        <AnimalLocation location={animal.location} className="text-xl" />
        <span className="mt-6 text-sm">
            Last Updated: {formatDate(animal.updatedAt)}
        </span>
    </div>
)

export default AnimalHeading
