import { formatAge } from '../../lib/formatAge.ts'
import type { Animal } from '../../lib/types.ts'

interface AnimalMetaProps {
    animal: Pick<Animal, 'type' | 'sex' | 'dateOfBirth'>
    className?: string
}

// "Cat · Female · 2 years"
const AnimalMeta = ({ animal, className }: AnimalMetaProps) => (
    <p className={className}>
        {[animal.type, animal.sex, formatAge(animal.dateOfBirth)].join(' · ')}
    </p>
)

export default AnimalMeta
