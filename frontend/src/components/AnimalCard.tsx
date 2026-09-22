import { memo } from 'react'
import { Link } from 'react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse } from '@fortawesome/free-solid-svg-icons'
import Button from './Elements/Button.tsx'
import ButtonLink from './Elements/ButtonLink.tsx'
import Title from './Elements/Title.tsx'
import StatusBadge from './Elements/StatusBadge.tsx'
import { formatAge } from '../lib/formatAge.ts'
import { apiPost } from '../lib/api.ts'
import type { Animal } from '../lib/types.ts'

interface AnimalCardProps {
    animal: Animal
}

const AnimalCard = ({ animal }: AnimalCardProps) => {
    const animalPath = `/animals/${animal.id}`
    const queryClient = useQueryClient()
    const {
        mutate: addFavorite,
        isPending,
        error,
    } = useMutation({
        mutationFn: () => apiPost('/favorite', { id: animal.id }),
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: ['favorite'] }),
    })

    return (
        <article className="flex h-full flex-col rounded-3xl overflow-hidden border border-neutral-200">
            <div className="relative">
                <Link to={animalPath} className="block">
                    <img
                        src={animal.imgSrc}
                        alt={animal.name}
                        loading="lazy"
                        decoding="async"
                        className="aspect-square w-full object-cover"
                    />
                </Link>
                <span className="absolute left-6 bottom-6 bg-white rounded-xl px-3 py-0.5">
                    {animal.type}
                </span>
                <Button
                    onClick={() => addFavorite()}
                    isDisabled={isPending}
                    className="absolute right-6 top-6"
                >
                    {animal.isInFavoriteListForCurrentUser
                        ? 'Remove from Favorite'
                        : 'Add to Favorite'}
                </Button>
            </div>
            <div className="p-6 flex flex-col grow">
                <div className="flex items-start justify-between">
                    <Title titleVariant="h3">
                        <Link to={animalPath} className="hover:underline">
                            {animal.name}
                        </Link>
                    </Title>
                    <span className="text-sm text-neutral-600 font-normal">
                        {formatAge(animal.dateOfBirth)}
                    </span>
                </div>
                <StatusBadge status={animal.status} className="mb-4" />
                <span className="border-t border-t-neutral-300 pt-3 text-sm text-mist-500 flex gap-1 items-center justify-start mb-4">
                    <FontAwesomeIcon icon={faHouse} className="text-2xl" />
                    {animal.location}
                </span>
                {error && (
                    <p role="alert" className="mb-2 text-sm text-red-600">
                        {error.message}
                    </p>
                )}
                <ButtonLink
                    to={`${animalPath}/apply-to-adopt`}
                    className="mt-auto text-center"
                    isDisabled={animal.isInAdoptionListForCurrentUser}
                >
                    {animal.isInAdoptionListForCurrentUser
                        ? 'Applied'
                        : 'Apply to Adopt'}
                </ButtonLink>
            </div>
        </article>
    )
}

export default memo(AnimalCard)
