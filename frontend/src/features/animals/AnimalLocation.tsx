import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse } from '@fortawesome/free-regular-svg-icons'
import { cn } from '../../lib/cn.ts'

interface AnimalLocationProps {
    location: string
    className?: string
}

const AnimalLocation = ({ location, className }: AnimalLocationProps) => (
    <p className={cn('flex items-center gap-1', className)}>
        <FontAwesomeIcon icon={faHouse} className="text-[0.75em]" />
        <span className="truncate">{location}</span>
    </p>
)

export default AnimalLocation
