import type { Animal } from '../../../lib/types.ts'

// Human-readable personality tags built from the animal's flags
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
        traits.push(`Good with ${type === 'Fish' ? type : `${type}s`}`),
    )

    return traits
}
