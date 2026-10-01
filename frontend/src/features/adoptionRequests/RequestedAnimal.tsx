import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendar } from '@fortawesome/free-regular-svg-icons'
import type { AdoptionListItem } from '../../lib/types.ts'
import { formatDate } from '../../lib/formatDate.ts'
import Title from '../../components/ui/Title.tsx'
import AnimalMeta from '../animals/AnimalMeta.tsx'
import AdoptionRequestStatusBadge from './AdoptionRequestStatusBadge.tsx'

type RequestedAnimalProps = Pick<
    AdoptionListItem,
    'animal' | 'status' | 'createdAt'
>

// Card header: which animal the request is for, its status and when it was sent
const RequestedAnimal = ({
    animal,
    status,
    createdAt,
}: RequestedAnimalProps) => (
    <div className="flex items-start gap-4">
        <img
            src={animal.imgSrc}
            alt={animal.name}
            className="size-20 shrink-0 rounded-2xl object-cover"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex flex-wrap items-start justify-between gap-2">
                <Title titleVariant="h3" classNames="truncate">
                    {animal.name}
                </Title>
                <AdoptionRequestStatusBadge status={status} />
            </div>
            <AnimalMeta animal={animal} className="text-sm text-neutral-600" />
            <p className="flex items-center gap-1 text-neutral-500">
                <FontAwesomeIcon icon={faCalendar} />
                Requested {formatDate(createdAt)}
            </p>
        </div>
    </div>
)

export default RequestedAnimal
