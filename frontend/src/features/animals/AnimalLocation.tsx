import { faHouse } from '@fortawesome/free-regular-svg-icons'
import IconText from '../../components/ui/IconText.tsx'

interface AnimalLocationProps {
    location: string
    className?: string
}

const AnimalLocation = ({ location, className }: AnimalLocationProps) => (
    <IconText
        icon={faHouse}
        iconClassName="text-[0.75em]"
        className={className}
    >
        <span className="truncate">{location}</span>
    </IconText>
)

export default AnimalLocation
