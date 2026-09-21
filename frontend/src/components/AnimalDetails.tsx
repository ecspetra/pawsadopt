import { memo } from 'react'
import { Link } from 'react-router'
import { variantStyles } from './Elements/Button.tsx'
import Title from './Elements/Title.tsx'
import StatusBadge from './Elements/StatusBadge.tsx'
import { formatAge } from '../lib/formatAge.ts'
import type { Animal } from '../lib/types.ts'

interface AnimalDetailsProps {
    animal: Animal
}

const yesNo = (value: boolean) => (value ? 'Yes' : 'No')

const formatList = (items: string[]) =>
    items.length > 0 ? items.join(', ') : '—'

const AnimalDetails = ({ animal }: AnimalDetailsProps) => {
    const facts: [label: string, value: string][] = [
        ['Type', animal.type],
        ['Age', formatAge(animal.dateOfBirth)],
        ['Color', animal.color],
        ['Location', animal.location],
        ['Intake date', animal.dateOfIntake],
        ['Neutered / spayed', yesNo(animal.isNeuteredOrSprayed)],
        ['Playful', yesNo(animal.isPlayful)],
        ['Preferable food', formatList(animal.preferableFood)],
        ['Friendly with animals', formatList(animal.friendlyWithAnimals)],
        ['Friendly with', formatList(animal.friendlyWithGroups)],
    ]

    return (
        <article className="mx-auto max-w-5xl">
            <Link
                to="/animals"
                className="mb-4 inline-block text-sm font-medium text-neutral-500 hover:text-neutral-700"
            >
                ← Back to animals
            </Link>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <img
                    src={animal.imgSrc}
                    alt={animal.name}
                    decoding="async"
                    className="aspect-square w-full rounded-3xl border border-neutral-200 object-cover"
                />
                <div className="flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-4">
                        <Title titleVariant="h1">{animal.name}</Title>
                        <StatusBadge status={animal.status} />
                    </div>
                    <p className="text-neutral-700">{animal.description}</p>
                    <dl className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 border-t border-t-neutral-300 pt-4 text-sm">
                        {facts.map(([label, value]) => (
                            <div key={label} className="contents">
                                <dt className="text-neutral-500">{label}</dt>
                                <dd className="text-neutral-900">{value}</dd>
                            </div>
                        ))}
                    </dl>
                    <Link
                        to={`/animals/${animal.id}/apply-to-adopt`}
                        className={`${variantStyles.primary} mt-auto self-start`}
                    >
                        Apply to Adopt
                    </Link>
                </div>
            </div>
        </article>
    )
}

export default memo(AnimalDetails)
