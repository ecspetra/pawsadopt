import type { Animal } from '../../../lib/types.ts'
import { formatDate } from '../../../lib/format.ts'
import Title from '../../../components/ui/Title.tsx'
import AnimalLocation from '../AnimalLocation.tsx'

const AnimalHeading = ({ animal }: { animal: Animal }) => (
    <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-4">
            <Title titleVariant="h1">{animal.name}</Title>
            <span className="text-2xl font-semibold sm:text-3xl">
                ${animal.price}
            </span>
        </div>
        <AnimalLocation
            location={animal.location}
            className="text-lg sm:text-xl"
        />
        <span className="mt-6 text-sm">
            Last Updated: {formatDate(animal.updatedAt)}
        </span>
    </div>
)

export default AnimalHeading
