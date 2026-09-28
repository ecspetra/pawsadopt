import { memo, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft, faHeart } from '@fortawesome/free-solid-svg-icons'
import {
    faCircleCheck,
    faCircleXmark,
    faHeart as faHeartRegular,
    faHouse,
    faShareFromSquare,
} from '@fortawesome/free-regular-svg-icons'
import type { AdoptionStatus } from '../lib/constants.ts'
import ButtonLink from './Elements/ButtonLink.tsx'
import Title from './Elements/Title.tsx'
import { formatAge } from '../lib/formatAge.ts'
import type { Animal } from '../lib/types.ts'
import Button from './Elements/Button.tsx'
import { useFavorite } from '../lib/favorite.ts'

interface AnimalDetailsProps {
    animal: Animal
}

const statusLabels: Record<AdoptionStatus, string> = {
    Available: 'Ready for Adoption',
    Pending: 'Adoption Pending',
    Adopted: 'Adopted',
    Rejected: 'Not Available',
}

const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    })

const getTraits = (animal: Animal) => {
    const traits: string[] = []

    if (animal.isPlayful) traits.push('Playful')
    if (animal.friendlyWithGroups.includes('Children')) {
        traits.push('Kid Friendly')
    }
    if (animal.friendlyWithGroups.includes('People')) {
        traits.push('People Friendly')
    }
    animal.friendlyWithAnimals.forEach((type) =>
        traits.push(`Good with ${type === 'Fish' ? type : `${type}s`}`),
    )

    return traits
}

type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed'

const shareAnimal = async (animal: Animal): Promise<ShareResult> => {
    // Built from the id so query params or a hash never end up in the link
    const url = `${window.location.origin}/animals/${animal.id}`
    // No `text`: the share sheet's "Copy" would glue it onto the link
    const data = { title: `${animal.name} is looking for a home`, url }

    if (navigator.share && navigator.canShare?.(data) !== false) {
        try {
            await navigator.share(data)
            return 'shared'
        } catch (error) {
            if (error instanceof DOMException && error.name === 'AbortError') {
                return 'cancelled'
            }
        }
    }

    try {
        await navigator.clipboard.writeText(url)
        return 'copied'
    } catch {
        return 'failed'
    }
}

const SHARE_MESSAGES: Partial<Record<ShareResult, string>> = {
    copied: 'Link copied',
    failed: "Couldn't copy the link",
}

interface FactCardProps {
    label: string
    value: string
}

const FactCard = ({ label, value }: FactCardProps) => (
    <div>
        <span className="block truncate text-2xl font-medium">{value}</span>
        <span className="block text-sm">{label}</span>
    </div>
)

const AnimalDetails = ({ animal }: AnimalDetailsProps) => {
    const {
        mutate: toggleFavorite,
        isPending,
        error,
    } = useFavorite(animal.isInFavoriteListForCurrentUser)
    const [shareMessage, setShareMessage] = useState<string | null>(null)

    useEffect(() => {
        if (!shareMessage) return
        const timeout = setTimeout(() => setShareMessage(null), 2000)
        return () => clearTimeout(timeout)
    }, [shareMessage])

    const handleShare = async () => {
        const result = await shareAnimal(animal)
        setShareMessage(SHARE_MESSAGES[result] ?? null)
    }

    const facts: FactCardProps[] = [
        { label: 'Type', value: animal.type },
        {
            label: 'Age',
            value: formatAge(animal.dateOfBirth),
        },
        {
            label: 'Sex',
            value: animal.sex,
        },
        {
            label: 'Size',
            value: animal.size > 0 ? `${animal.size} lbs` : '—',
        },
    ]

    const health: [label: string, value: boolean][] = [
        ['Vaccinated', animal.isVaccinated],
        ['Neutered', animal.isNeuteredOrSprayed],
        ['Microchipped', animal.isMicrochipped],
        ['House Trained', animal.isHouseTrained],
    ]

    const traits = getTraits(animal)

    return (
        <div>
            <div className="flex justify-between items-center gap-4 pb-4 border-b border-b-neutral-200 mb-12">
                <Link
                    to="/animals"
                    className="inline-flex items-center gap-2 text-sm font-medium duration-300"
                >
                    <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
                    Back
                </Link>
                <div className="flex justify-end items-center gap-4">
                    <Button
                        onClick={() => toggleFavorite(animal.id)}
                        isDisabled={isPending}
                        variant="secondaryIcon"
                        icon={
                            animal.isInFavoriteListForCurrentUser
                                ? faHeart
                                : faHeartRegular
                        }
                        iconClassName={
                            animal.isInFavoriteListForCurrentUser
                                ? 'text-red'
                                : 'text-xl'
                        }
                        aria-label={
                            animal.isInFavoriteListForCurrentUser
                                ? `Remove ${animal.name} from favorites`
                                : `Add ${animal.name} to favorites`
                        }
                        aria-pressed={animal.isInFavoriteListForCurrentUser}
                    />
                    <div className="relative">
                        <Button
                            onClick={handleShare}
                            variant="secondaryIcon"
                            aria-label={`Share ${animal.name}`}
                            icon={faShareFromSquare}
                        />
                        {shareMessage && (
                            <span
                                role="status"
                                className="absolute right-0 top-full mt-2 whitespace-nowrap rounded-lg bg-text-primary px-3 py-1 text-xs text-white"
                            >
                                {shareMessage}
                            </span>
                        )}
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr] lg:grid-rows-[auto_1fr] lg:gap-x-12">
                <div className="relative overflow-hidden rounded-3xl">
                    <img
                        src={animal.imgSrc}
                        alt={animal.name}
                        decoding="async"
                        className="w-full object-cover"
                    />
                </div>
                <div className="flex flex-col gap-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                    <div>
                        <div className="flex items-start justify-between gap-4 mb-2">
                            <Title titleVariant="h1">{animal.name}</Title>
                            <span className="text-3xl font-semibold">
                                ${animal.price}
                            </span>
                        </div>
                        <Title titleVariant="h3-light">
                            <FontAwesomeIcon icon={faHouse} className="mr-1" />
                            {animal.location}
                        </Title>
                    </div>
                    <span className="text-sm">
                        Last Updated: {formatDate(animal.updatedAt)}
                    </span>
                    <ul className="grid grid-cols-2 gap-3">
                        {health.map(([label, value]) => (
                            <li
                                key={label}
                                className={`flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm font-medium ${
                                    value ? ' ' : 'border-dashed '
                                }`}
                            >
                                <FontAwesomeIcon
                                    icon={value ? faCircleCheck : faCircleXmark}
                                    className={`${value ? 'text-text-primary' : 'text-red'}`}
                                />
                                {label}
                            </li>
                        ))}
                    </ul>
                    <div className="rounded-2xl bg-adopt-gradient p-6">
                        <Title titleVariant="h3" classNames="mb-2">
                            Take {animal.name} Home
                        </Title>
                        <p className="mb-4 text-sm">
                            Start your journey with {animal.name} today. Most
                            applications are processed within 48 hours.
                        </p>
                        <ButtonLink
                            to={`/animals/${animal.id}/apply-to-adopt`}
                            classNames="w-full text-base"
                        >
                            Apply to Adopt
                        </ButtonLink>
                        <p className="mt-3 text-center text-xs">
                            By clicking apply, you agree to our adoption terms
                            and conditions.
                        </p>
                    </div>
                </div>
                <div className="flex flex-col gap-8">
                    <div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4 mb-6">
                            {facts.map((fact) => (
                                <FactCard key={fact.label} {...fact} />
                            ))}
                        </div>
                        <p className="mt-4 leading-relaxed">
                            {animal.description}
                        </p>
                        {traits.length > 0 && (
                            <ul className="mt-5 flex flex-wrap gap-2">
                                {traits.map((trait) => (
                                    <li
                                        key={trait}
                                        className="rounded-full bg-neutral-200 px-3 py-1 font-normal text-sm"
                                    >
                                        {trait}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    {animal.preferableFood.length > 0 && (
                        <div aria-labelledby="preferable-food-title">
                            <Title
                                titleVariant="h3"
                                id="preferable-food-title"
                                classNames="mb-3"
                            >
                                Favorite food
                            </Title>
                            <ul className="flex flex-wrap gap-2">
                                {animal.preferableFood.map((food) => (
                                    <li
                                        key={food}
                                        className="rounded-full border border-neutral-200 px-3 py-1 text-sm font-normal first-letter:uppercase"
                                    >
                                        {food}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default memo(AnimalDetails)
