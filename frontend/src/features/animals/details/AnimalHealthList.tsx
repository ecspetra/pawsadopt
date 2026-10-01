import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
    faCircleCheck,
    faCircleXmark,
} from '@fortawesome/free-regular-svg-icons'
import type { Animal } from '../../../lib/types.ts'
import { cn } from '../../../lib/cn.ts'

const getHealthItems = (animal: Animal): [label: string, value: boolean][] => [
    ['Vaccinated', animal.isVaccinated],
    ['Neutered', animal.isNeuteredOrSprayed],
    ['Microchipped', animal.isMicrochipped],
    ['House Trained', animal.isHouseTrained],
]

// Solid pill with a check for what's done, dashed with a cross for what isn't
const AnimalHealthList = ({ animal }: { animal: Animal }) => (
    <div className="grid grid-cols-2 gap-3">
        {getHealthItems(animal).map(([label, value]) => (
            <span
                key={label}
                className={cn(
                    'flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm font-medium',
                    !value && 'border-dashed',
                )}
            >
                <FontAwesomeIcon
                    icon={value ? faCircleCheck : faCircleXmark}
                    className={value ? 'text-text-primary' : 'text-red'}
                />
                {label}
            </span>
        ))}
    </div>
)

export default AnimalHealthList
