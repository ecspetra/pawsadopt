import { memo } from 'react'
import { Link } from 'react-router'
import { formatAge } from '../../lib/format.ts'
import type { AnimalWithUserState } from '../../lib/types.ts'
import Title from '../../components/ui/Title.tsx'
import AnimalStatusBadge from './AnimalStatusBadge.tsx'
import AnimalLocation from './AnimalLocation.tsx'
import FavoriteButton from './FavoriteButton.tsx'
import ApplyToAdoptLink from './ApplyToAdoptLink.tsx'

const AnimalCard = ({ animal }: { animal: AnimalWithUserState }) => (
    <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white">
        <img
            src={animal.imgSrc}
            alt=""
            loading="lazy"
            decoding="async"
            className="aspect-square w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-xl bg-white px-3 py-0.5 text-xs font-medium">
            {animal.type}
        </span>
        <FavoriteButton
            animal={animal}
            size="small"
            className="absolute right-3 top-3 z-10"
        />
        <div className="flex grow flex-col gap-4 p-4">
            <div className="flex items-start justify-between gap-2">
                <Title titleVariant="h3">
                    {/* Stretched over the whole card; the buttons sit above it */}
                    <Link
                        to={`/animals/${animal.id}`}
                        className="after:absolute after:inset-0"
                    >
                        {animal.name}
                    </Link>
                </Title>
                <span className="mt-1 text-sm">
                    {formatAge(animal.dateOfBirth)}
                </span>
            </div>
            <AnimalStatusBadge status={animal.status} className="-mt-2" />
            <AnimalLocation location={animal.location} className="text-sm" />
            <ApplyToAdoptLink
                animal={animal}
                className="relative z-10 mt-auto"
            />
        </div>
    </div>
)

export default memo(AnimalCard)
