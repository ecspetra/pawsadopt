import type { Animal } from '../../lib/types.ts'
import Title from '../../components/ui/Title.tsx'
import AnimalMeta from './AnimalMeta.tsx'
import AnimalLocation from './AnimalLocation.tsx'

// Compact animal preview with the animated border, shown above the adoption form
const AnimalSummary = ({ animal }: { animal: Animal }) => (
    <div className="mb-4 flex items-center gap-4 rounded-3xl bg-adopt-gradient p-4 animated-border">
        <img
            src={animal.imgSrc}
            alt={animal.name}
            className="size-22 flex-none rounded-2xl object-cover"
        />
        <div className="flex min-w-0 flex-col gap-1">
            <Title titleVariant="h3">{animal.name}</Title>
            <AnimalMeta
                animal={animal}
                className="mb-2 text-sm text-neutral-600"
            />
            <AnimalLocation
                location={animal.location}
                className="text-sm text-neutral-500"
            />
        </div>
    </div>
)

export default AnimalSummary
