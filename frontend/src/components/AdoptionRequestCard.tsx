import { memo } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
    faEnvelope,
    faLocationDot,
    faPaw,
    faPhone,
} from '@fortawesome/free-solid-svg-icons'
import {
    faCalendar,
    faPenToSquare,
    faTrashCan,
} from '@fortawesome/free-regular-svg-icons'
import Button from './Elements/Button.tsx'
import Title from './Elements/Title.tsx'
import ExpandableText from './Elements/ExpandableText.tsx'
import AdoptionRequestStatusBadge from './Elements/AdoptionRequestStatusBadge.tsx'
import type { AdoptionListItem } from '../lib/types.ts'
import { useCurrentUser } from '../lib/auth.ts'
import { useLocation } from 'react-router'
import AnswerAdoptionRequestForm from './AnswerAdoptionRequestForm.tsx'
import type { AdoptionRequestStatus } from '../lib/constants.ts'
import type { AnswerAdoptionRequestInput } from '../lib/validation.ts'
import { useModal } from '../lib/modal.ts'
import EditAdoptionRequestForm from './EditAdoptionRequestForm.tsx'
import DeleteAdoptionRequestForm from './DeleteAdoptionRequestForm.tsx'
import { formatAge } from '../lib/formatAge.ts'
import UserProfileIcon from './Elements/UserProfileIcon.tsx'

interface AdoptionRequestCardProps {
    adoptionRequest: AdoptionListItem
}

const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    })

const reviewNoteStyles: Record<AdoptionRequestStatus, string> = {
    Pending: 'bg-warm-blush text-brown',
    Approved: 'bg-primary-light text-text-primary',
    Rejected: 'bg-red/10 text-red',
}

const AdoptionRequestCard = ({ adoptionRequest }: AdoptionRequestCardProps) => {
    const { data: currentUser } = useCurrentUser()
    const location = useLocation()
    const isProfileRoute = location.pathname === '/profile'
    const isAdminView = !!currentUser?.isAdmin && !isProfileRoute
    const {
        id,
        userFirstName,
        userLastName,
        animal,
        status,
        userPhone,
        userEmail,
        userAddress,
        hasOtherPets,
        message,
        createdAt,
        reviewNote,
    } = adoptionRequest
    const { openModal } = useModal()

    const openAnswerModal = (
        initialStatus: AnswerAdoptionRequestInput['status'],
    ) =>
        openModal({
            title: `Answer adoption request for ${animal.name}`,
            content: (
                <AnswerAdoptionRequestForm
                    adoptionRequestId={id}
                    initialStatus={initialStatus}
                />
            ),
        })

    const openEditModal = () =>
        openModal({
            title: `Edit adoption request for ${animal.name}`,
            content: (
                <EditAdoptionRequestForm
                    adoptionRequestId={id}
                    defaultValues={{
                        userFirstName,
                        userLastName,
                        userEmail,
                        userPhone,
                        userAddress,
                        hasOtherPets,
                        message,
                    }}
                />
            ),
        })

    const openDeleteModal = () =>
        openModal({
            title: `Are you sure you want to delete adoption request for ${animal.name}?`,
            content: <DeleteAdoptionRequestForm adoptionRequestId={id} />,
        })

    return (
        <div className="flex h-full flex-col gap-5 rounded-3xl border border-neutral-200 bg-white p-6">
            <div className="flex items-start gap-4">
                <img
                    src={animal.imgSrc}
                    alt={animal.name}
                    className="size-20 shrink-0 rounded-2xl object-cover"
                />
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                        <Title titleVariant="h3" classNames="truncate">
                            {animal.name}
                        </Title>
                        <AdoptionRequestStatusBadge status={status} />
                    </div>
                    <ul className="flex flex-wrap items-center gap-2 text-sm font-normal text-neutral-600 mb-1 [&>li+li]:before:mr-2 [&>li+li]:before:content-['·']">
                        <li>{animal.type}</li>
                        <li>{animal.sex}</li>
                        <li>{formatAge(animal.dateOfBirth)}</li>
                    </ul>
                    <p className="flex items-center gap-1 text-neutral-500">
                        <FontAwesomeIcon icon={faCalendar} />
                        Requested{' '}
                        <time dateTime={createdAt}>
                            {formatDate(createdAt)}
                        </time>
                    </p>
                </div>
            </div>

            <div
                aria-label="Applicant"
                className="rounded-2xl bg-light-gray p-4 text-sm"
            >
                <div className="flex justify-start items-center gap-2 mb-4">
                    <UserProfileIcon />
                    <Title titleVariant="h3" classNames="truncate">
                        {userFirstName} {userLastName}
                    </Title>
                </div>
                <ul className="flex flex-col gap-2 text-base">
                    <li className="flex items-center gap-2">
                        <span className="flex justify-center items-center bg-neutral-200 size-7 rounded-full">
                            <FontAwesomeIcon
                                icon={faEnvelope}
                                className="w-4 text-secondary"
                            />
                        </span>
                        <a
                            href={`mailto:${userEmail}`}
                            className="truncate hover:underline"
                        >
                            {userEmail}
                        </a>
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="flex justify-center items-center bg-neutral-200 size-7 rounded-full">
                            <FontAwesomeIcon
                                icon={faPhone}
                                className="w-4 text-secondary"
                            />
                        </span>
                        <a
                            href={`tel:${userPhone}`}
                            className="hover:underline"
                        >
                            {userPhone}
                        </a>
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="flex justify-center items-center bg-neutral-200 size-7 rounded-full">
                            <FontAwesomeIcon
                                icon={faLocationDot}
                                className="w-4 text-secondary"
                            />
                        </span>
                        <span>{userAddress}</span>
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="flex justify-center items-center bg-neutral-200 size-7 rounded-full">
                            <FontAwesomeIcon
                                icon={faPaw}
                                className="w-4 text-secondary"
                            />
                        </span>
                        <span>
                            {hasOtherPets ? 'Has other pets' : 'No other pets'}
                        </span>
                    </li>
                </ul>
                {message && (
                    <ExpandableText className="text-sm text-neutral-500 mt-8">
                        {message}
                    </ExpandableText>
                )}
            </div>

            {reviewNote && (
                <div
                    className={`rounded-2xl px-4 py-3 text-sm ${reviewNoteStyles[status]}`}
                >
                    <p className="text-xs font-medium uppercase tracking-wide">
                        Shelter response
                    </p>
                    <ExpandableText className="mt-1">
                        {reviewNote}
                    </ExpandableText>
                </div>
            )}

            {status === 'Pending' && (
                <div className="mt-auto flex justify-end gap-2">
                    {isAdminView ? (
                        <>
                            <Button
                                variant="secondary"
                                onClick={() => openAnswerModal('Rejected')}
                                classNames="flex-1"
                            >
                                Reject
                            </Button>
                            <Button
                                onClick={() => openAnswerModal('Approved')}
                                classNames="flex-1"
                            >
                                Approve
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button
                                variant="secondary"
                                onClick={openDeleteModal}
                                icon={faTrashCan}
                            >
                                Delete
                            </Button>
                            <Button
                                variant="secondaryIcon"
                                onClick={openEditModal}
                                icon={faPenToSquare}
                                aria-label={`Edit adoption request for ${animal.name}`}
                            />
                        </>
                    )}
                </div>
            )}
        </div>
    )
}

export default memo(AdoptionRequestCard)
