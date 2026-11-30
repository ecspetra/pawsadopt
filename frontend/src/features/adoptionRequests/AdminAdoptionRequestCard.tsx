import { memo } from 'react'
import { Link } from 'react-router'
import { faCalendar } from '@fortawesome/free-regular-svg-icons'
import type { AdoptionRequest } from '../../lib/types.ts'
import { formatDate } from '../../lib/format.ts'
import Card from '../../components/ui/Card.tsx'
import IconText from '../../components/ui/IconText.tsx'
import Title from '../../components/ui/Title.tsx'
import AnimalMeta from '../animals/AnimalMeta.tsx'
import AdoptionRequestStatusBadge from './AdoptionRequestStatusBadge.tsx'
import ApplicantContacts from './ApplicantContacts.tsx'
import ApplicantHeading from './ApplicantHeading.tsx'
import RequestNote from './RequestNote.tsx'
import AdminRequestActions from './AdminRequestActions.tsx'

const AdminAdoptionRequestCard = ({
    request,
}: {
    request: AdoptionRequest
}) => {
    const { animal, status } = request

    return (
        <Card className="flex flex-col overflow-hidden md:flex-row">
            <Link
                to={`/animals/${animal.id}`}
                className="group flex flex-none flex-col gap-3 p-4 md:w-60"
            >
                <img
                    src={animal.imgSrc}
                    alt=""
                    className="aspect-[4/3] w-full rounded-2xl object-cover md:aspect-square"
                />
                <div className="px-1">
                    <Title titleVariant="h3" className="truncate">
                        {animal.name}
                    </Title>
                    <AnimalMeta
                        animal={animal}
                        className="text-sm text-neutral-600"
                    />
                </div>
            </Link>

            <div className="flex min-w-0 flex-1 flex-col gap-5 p-4 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <ApplicantHeading request={request}>
                        <IconText
                            icon={faCalendar}
                            className="text-sm text-neutral-500"
                        >
                            Applied {formatDate(request.createdAt)}
                        </IconText>
                    </ApplicantHeading>
                    <AdoptionRequestStatusBadge status={status} />
                </div>

                <ApplicantContacts
                    request={request}
                    className="grid gap-3 text-sm sm:grid-cols-2"
                />

                {request.message && (
                    <RequestNote label="Message">{request.message}</RequestNote>
                )}

                {request.reviewNote && (
                    <RequestNote label="Shelter response" isResponse>
                        {request.reviewNote}
                    </RequestNote>
                )}

                {status === 'Pending' && (
                    <div className="mt-auto">
                        <AdminRequestActions request={request} />
                    </div>
                )}
            </div>
        </Card>
    )
}

export default memo(AdminAdoptionRequestCard)
