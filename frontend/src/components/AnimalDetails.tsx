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
import type { AdoptionStatus } from '@cat-shelter/shared'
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

const adoptCardGradient = [
    `radial-gradient(at 20% 70%, var(--color-light-gray) 0px, transparent 100%)`,
    `radial-gradient(at 0% 0%, var(--color-light-gray) 0px, transparent 55%)`,
    `radial-gradient(at 100% 0%, var(--color-primary-light) 0px, transparent 55%)`,
    `radial-gradient(at 100% 90%, var(--color-warm-blush) 0px, transparent 60%)`,
    `radial-gradient(at 0% 100%, var(--color-pastel-lavender) 0px, transparent 55%)`,
].join(', ')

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
    const url = window.location.href
    const data = {
        title: `${animal.name} is looking for a home`,
        text: `Meet ${animal.name}, a ${animal.type.toLowerCase()} waiting for adoption.`,
        url,
    }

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
        <div className="py-8">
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
                    >
                        {animal.isInFavoriteListForCurrentUser ? (
                            <FontAwesomeIcon
                                icon={faHeart}
                                className="text-red"
                            />
                        ) : (
                            <FontAwesomeIcon
                                icon={faHeartRegular}
                                className="text-xl"
                            />
                        )}
                    </Button>
                    <div className="relative">
                        <Button
                            onClick={handleShare}
                            variant="secondaryIcon"
                            aria-label={`Share ${animal.name}`}
                        >
                            <FontAwesomeIcon icon={faShareFromSquare} />
                        </Button>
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
                        className="aspect-[3/2] w-full object-cover"
                    />
                    <span className="absolute bottom-4 left-4 rounded-full bg-primary px-4 py-2 text-sm font-medium uppercase">
                        {statusLabels[animal.status]}
                    </span>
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
                            <FontAwesomeIcon icon={faHouse} />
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
                    <div
                        className="rounded-2xl bg-white p-6"
                        style={{ backgroundImage: adoptCardGradient }}
                    >
                        <Title titleVariant="h3" classNames="mb-2">
                            Take {animal.name} Home
                        </Title>
                        <p className="mb-4 text-sm">
                            Start your journey with {animal.name} today. Most
                            applications are processed within 48 hours.
                        </p>
                        <ButtonLink
                            to={`/animals/${animal.id}/apply-to-adopt`}
                            className="w-full text-base"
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
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 mb-6">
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
                                        className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium"
                                    >
                                        {trait}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default memo(AnimalDetails)
