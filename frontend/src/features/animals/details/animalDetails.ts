import type { AnimalType } from '../../../lib/constants.ts'
import { formatAge } from '../../../lib/format.ts'
import type { Animal } from '../../../lib/types.ts'

export const getFacts = (animal: Animal) => [
    { label: 'Type', value: animal.type },
    { label: 'Age', value: formatAge(animal.dateOfBirth) },
    { label: 'Sex', value: animal.sex },
    { label: 'Size', value: animal.size > 0 ? `${animal.size} lbs` : '—' },
]

export const getHealthItems = (
    animal: Animal,
): [label: string, value: boolean][] => [
    ['Vaccinated', animal.isVaccinated],
    ['Neutered', animal.isNeuteredOrSprayed],
    ['Microchipped', animal.isMicrochipped],
    ['House Trained', animal.isHouseTrained],
]

const IRREGULAR_PLURALS: Partial<Record<AnimalType, string>> = {
    Fish: 'Fish',
    Mouse: 'Mice',
}

const pluralize = (type: AnimalType) => IRREGULAR_PLURALS[type] ?? `${type}s`

export const getTraits = (animal: Animal) => {
    const traits: string[] = []

    if (animal.isPlayful) traits.push('Playful')
    if (animal.friendlyWithGroups.includes('Children')) {
        traits.push('Kid Friendly')
    }
    if (animal.friendlyWithGroups.includes('People')) {
        traits.push('People Friendly')
    }
    animal.friendlyWithAnimals.forEach((type) =>
        traits.push(`Good with ${pluralize(type)}`),
    )

    return traits
}
