import type { Animal } from '../../../lib/types.ts'
import { formatAge } from '../../../lib/formatAge.ts'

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
