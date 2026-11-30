import { faCalendar } from '@fortawesome/free-regular-svg-icons'
import type { AdoptionRequest } from '../../lib/types.ts'
import { formatDate } from '../../lib/format.ts'
import IconText from '../../components/ui/IconText.tsx'
import Title from '../../components/ui/Title.tsx'
import AnimalMeta from '../animals/AnimalMeta.tsx'
import AdoptionRequestStatusBadge from './AdoptionRequestStatusBadge.tsx'

const RequestedAnimal = ({ request }: { request: AdoptionRequest }) => {
    const { animal, status, createdAt } = request

    return (
        <div className="flex items-start gap-4">
            <img
                src={animal.imgSrc}
                alt={animal.name}
                className="size-20 shrink-0 rounded-2xl object-cover"
            />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                    <Title titleVariant="h3" className="truncate">
                        {animal.name}
                    </Title>
                    <AdoptionRequestStatusBadge status={status} />
                </div>
                <AnimalMeta
                    animal={animal}
                    className="text-sm text-neutral-600"
                />
                <IconText icon={faCalendar} className="text-neutral-500">
                    Requested {formatDate(createdAt)}
                </IconText>
            </div>
        </div>
    )
}

export default RequestedAnimal
