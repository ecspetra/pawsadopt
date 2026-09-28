import { memo, type MouseEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-solid-svg-icons'
import {
    faHeart as faHeartRegular,
    faHouse,
} from '@fortawesome/free-regular-svg-icons'
import Button from './Elements/Button.tsx'
import Title from './Elements/Title.tsx'
import StatusBadge from './Elements/StatusBadge.tsx'
import { formatAge } from '../lib/formatAge.ts'
import type { Animal } from '../lib/types.ts'
import { useFavorite } from '../lib/favorite.ts'

interface AnimalCardProps {
    animal: Animal
}

const AnimalCard = ({ animal }: AnimalCardProps) => {
    const animalPath = `/animals/${animal.id}`
    const navigate = useNavigate()
    const { mutate: toggleFavorite, isPending } = useFavorite(
        animal.isInFavoriteListForCurrentUser,
    )

    const handleInnerClick =
        (action: () => void) => (e: MouseEvent<HTMLButtonElement>) => {
            e.preventDefault()
            e.stopPropagation()
            action()
        }

    return (
        <Link
            to={animalPath}
            className="group flex h-full flex-col rounded-3xl overflow-hidden border border-neutral-200 bg-white"
        >
            <div className="relative">
                <img
                    src={animal.imgSrc}
                    alt={animal.name}
                    loading="lazy"
                    decoding="async"
                    className="aspect-square w-full object-cover"
                />
                <span className="absolute left-3 bottom-3 bg-white rounded-xl px-3 py-0.5 text-xs font-medium">
                    {animal.type}
                </span>
                <Button
                    onClick={handleInnerClick(() => toggleFavorite(animal.id))}
                    isDisabled={isPending}
                    classNames="absolute right-3 top-3"
                    variant="secondaryIcon"
                    size="small"
                    icon={
                        animal.isInFavoriteListForCurrentUser
                            ? faHeart
                            : faHeartRegular
                    }
                    iconClassName={
                        animal.isInFavoriteListForCurrentUser
                            ? 'text-red'
                            : undefined
                    }
                    aria-label={
                        animal.isInFavoriteListForCurrentUser
                            ? `Remove ${animal.name} from favorites`
                            : `Add ${animal.name} to favorites`
                    }
                    aria-pressed={animal.isInFavoriteListForCurrentUser}
                />
            </div>
            <div className="p-4 flex flex-col grow">
                <div className="flex items-start justify-between">
                    <Title titleVariant="h3" classNames="mb-2">
                        {animal.name}
                    </Title>
                    <span className="text-sm font-normal mt-1 block">
                        {formatAge(animal.dateOfBirth)}
                    </span>
                </div>
                <StatusBadge status={animal.status} className="mb-4" />
                <span className="text-sm flex gap-1 items-center justify-start mb-4">
                    <FontAwesomeIcon icon={faHouse} className="text-xs" />
                    {animal.location}
                </span>
                <Button
                    onClick={handleInnerClick(() =>
                        navigate(`${animalPath}/apply-to-adopt`),
                    )}
                    classNames="mt-auto text-center"
                    isDisabled={animal.isInAdoptionListForCurrentUser}
                >
                    {animal.isInAdoptionListForCurrentUser
                        ? 'Applied'
                        : 'Apply to Adopt'}
                </Button>
            </div>
        </Link>
    )
}

export default memo(AnimalCard)
