import { memo } from 'react'
import { Link } from 'react-router'
import { formatAge } from '../../lib/formatAge.ts'
import type { Animal } from '../../lib/types.ts'
import Title from '../../components/ui/Title.tsx'
import ButtonLink from '../../components/ui/ButtonLink.tsx'
import AnimalStatusBadge from './AnimalStatusBadge.tsx'
import AnimalLocation from './AnimalLocation.tsx'
import FavoriteButton from './FavoriteButton.tsx'

// The name link stretches over the whole card (after:inset-0), so the card is
// clickable without nesting the buttons inside a link
const AnimalCard = ({ animal }: { animal: Animal }) => {
    const animalPath = `/animals/${animal.id}`
    const hasApplied = !!animal.isInAdoptionListForCurrentUser

    return (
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
                classNames="absolute right-3 top-3 z-10"
            />
            <div className="flex grow flex-col gap-4 p-4">
                <div className="flex items-start justify-between gap-2">
                    <Title titleVariant="h3">
                        <Link
                            to={animalPath}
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
                <AnimalLocation
                    location={animal.location}
                    className="text-sm"
                />
                <ButtonLink
                    to={`${animalPath}/apply-to-adopt`}
                    isDisabled={hasApplied}
                    classNames="relative z-10 mt-auto"
                >
                    {hasApplied ? 'Applied' : 'Apply to Adopt'}
                </ButtonLink>
            </div>
        </div>
    )
}

export default memo(AnimalCard)
