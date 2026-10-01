import { memo } from 'react'
import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCalendar } from '@fortawesome/free-regular-svg-icons'
import {
    faEnvelope,
    faLocationDot,
    faPaw,
    faPhone,
} from '@fortawesome/free-solid-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import type { AdoptionListItem } from '../../lib/types.ts'
import { formatDate } from '../../lib/formatDate.ts'
import Title from '../../components/ui/Title.tsx'
import Avatar from '../../components/ui/Avatar.tsx'
import AnimalMeta from '../animals/AnimalMeta.tsx'
import AdoptionRequestStatusBadge from './AdoptionRequestStatusBadge.tsx'
import ContactItem from './ContactItem.tsx'
import RequestNote from './RequestNote.tsx'
import AdminRequestActions from './AdminRequestActions.tsx'

interface Contact {
    icon: IconDefinition
    value: string
    href?: string
}

// Email and phone are clickable, the rest is plain text
const getContacts = (request: AdoptionListItem): Contact[] => [
    {
        icon: faEnvelope,
        value: request.userEmail,
        href: `mailto:${request.userEmail}`,
    },
    {
        icon: faPhone,
        value: request.userPhone,
        href: `tel:${request.userPhone}`,
    },
    { icon: faLocationDot, value: request.userAddress },
    {
        icon: faPaw,
        value: request.hasOtherPets ? 'Has other pets' : 'No other pets',
    },
]

// Full-width row for the admin page: the animal on the left, the applicant and the decision on the right
const AdminAdoptionRequestCard = ({
    request,
}: {
    request: AdoptionListItem
}) => {
    const { animal, status } = request

    return (
        <div className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white md:flex-row">
            <Link
                to={`/animals/${animal.id}`}
                className="group flex flex-none flex-col gap-3 p-4 md:w-60"
            >
                <img
                    src={animal.imgSrc}
                    alt={animal.name}
                    className="aspect-[4/3] w-full rounded-2xl object-cover md:aspect-square"
                />
                <div className="px-1">
                    <Title titleVariant="h3" classNames="truncate">
                        {animal.name}
                    </Title>
                    <AnimalMeta
                        animal={animal}
                        className="text-sm text-neutral-600"
                    />
                </div>
            </Link>

            <div className="flex min-w-0 flex-1 flex-col gap-5 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                        <Avatar
                            firstName={request.userFirstName}
                            lastName={request.userLastName}
                        />
                        <div className="min-w-0">
                            <Title titleVariant="h3" classNames="truncate">
                                {request.userFirstName} {request.userLastName}
                            </Title>
                            <p className="flex items-center gap-1 text-sm text-neutral-500">
                                <FontAwesomeIcon icon={faCalendar} />
                                Applied {formatDate(request.createdAt)}
                            </p>
                        </div>
                    </div>
                    <AdoptionRequestStatusBadge status={status} />
                </div>

                <div
                    aria-label="Applicant contacts"
                    className="grid gap-3 text-sm sm:grid-cols-2"
                >
                    {getContacts(request).map(({ icon, value, href }) => (
                        <ContactItem key={icon.iconName} icon={icon}>
                            {href ? (
                                <a
                                    href={href}
                                    className="truncate hover:underline"
                                >
                                    {value}
                                </a>
                            ) : (
                                value
                            )}
                        </ContactItem>
                    ))}
                </div>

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
        </div>
    )
}

export default memo(AdminAdoptionRequestCard)
