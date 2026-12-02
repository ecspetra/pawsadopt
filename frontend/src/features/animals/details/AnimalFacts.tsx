import type { Animal } from '../../../lib/types.ts'
import { getFacts } from './animalDetails.ts'

const AnimalFacts = ({ animal }: { animal: Animal }) => (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {getFacts(animal).map(({ label, value }) => (
            <p key={label} className="flex flex-col text-sm">
                <span className="text-xl font-medium break-words sm:text-2xl">
                    {value}
                </span>
                {label}
            </p>
        ))}
    </div>
)

export default AnimalFacts
