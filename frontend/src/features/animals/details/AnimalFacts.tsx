import type { Animal } from '../../../lib/types.ts'
import { formatAge } from '../../../lib/formatAge.ts'

const getFacts = (animal: Animal) => [
    { label: 'Type', value: animal.type },
    { label: 'Age', value: formatAge(animal.dateOfBirth) },
    { label: 'Sex', value: animal.sex },
    { label: 'Size', value: animal.size > 0 ? `${animal.size} lbs` : '—' },
]

const AnimalFacts = ({ animal }: { animal: Animal }) => (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
        {getFacts(animal).map(({ label, value }) => (
            <p key={label} className="flex flex-col text-sm">
                <span className="truncate text-2xl font-medium">{value}</span>
                {label}
            </p>
        ))}
    </div>
)

export default AnimalFacts
