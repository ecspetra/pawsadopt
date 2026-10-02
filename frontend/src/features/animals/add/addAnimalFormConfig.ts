import type { AddAnimalInput } from '../../../lib/validation.ts'
import { ADOPTION_LOCATIONS } from '../../../lib/constants.ts'

export const addAnimalDefaultValues: Partial<AddAnimalInput> = {
    type: 'Cat',
    sex: 'Female',
    location: ADOPTION_LOCATIONS[0],
    price: 0,
    preferableFood: '',
    friendlyWithAnimals: [],
    friendlyWithGroups: [],
    isNeuteredOrSprayed: false,
    isPlayful: false,
    isVaccinated: false,
    isMicrochipped: false,
    isHouseTrained: false,
}

export const CARE_FLAGS = [
    { name: 'isVaccinated', label: 'Vaccinated' },
    { name: 'isNeuteredOrSprayed', label: 'Neutered / spayed' },
    { name: 'isMicrochipped', label: 'Microchipped' },
    { name: 'isHouseTrained', label: 'House trained' },
    { name: 'isPlayful', label: 'Playful' },
] as const
