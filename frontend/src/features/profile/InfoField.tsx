import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

interface InfoFieldProps {
    label: string
    icon: IconDefinition
    value: string
}

// Read-only "label over icon + value" pair
const InfoField = ({ label, icon, value }: InfoFieldProps) => (
    <p className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2">
        <span className="col-span-2 text-sm font-medium">{label}</span>
        <FontAwesomeIcon icon={icon} className="text-neutral-500" />
        <span className="truncate">{value}</span>
    </p>
)

export default InfoField
