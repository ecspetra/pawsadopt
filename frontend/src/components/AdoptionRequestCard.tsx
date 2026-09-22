import { memo } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons'
import Button from './Elements/Button.tsx'
import Title from './Elements/Title.tsx'
import AdoptionRequestStatusBadge from './Elements/AdoptionRequestStatusBadge.tsx'
import type { AdoptionListItem } from '../lib/types.ts'
import { useCurrentUser } from '../lib/auth.ts'
import { useLocation } from 'react-router'
import AnswerAdoptionRequestForm from './AnswerAdoptionRequestForm.tsx'
import type { AnswerAdoptionRequestInput } from '@cat-shelter/shared'
import { useModal } from '../lib/modal.ts'
import EditAdoptionRequestForm from './EditAdoptionRequestForm.tsx'
import DeleteAdoptionRequestForm from './DeleteAdoptionRequestForm.tsx'

interface AdoptionRequestCardProps {
    adoptionRequest: AdoptionListItem
}

const formatDate = (date: string) => new Date(date).toLocaleDateString()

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
        <article className="flex h-full flex-col gap-4 rounded-3xl border border-neutral-200 p-6">
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                    <img
                        src={animal.imgSrc}
                        alt={animal.name}
                        className="size-16 shrink-0 rounded-2xl object-cover"
                    />
                    <div>
                        <Title titleVariant="h3">{animal.name}</Title>
                        <span className="text-sm text-neutral-500">
                            Requested {formatDate(createdAt)}
                        </span>
                    </div>
                </div>
                <AdoptionRequestStatusBadge status={status} />
            </div>

            <dl className="grid grid-cols-[max-content_1fr] gap-x-3 gap-y-1 border-t border-t-neutral-200 pt-4 text-sm">
                <dt className="text-neutral-500">Applicant</dt>
                <dd className="text-neutral-900">
                    {userFirstName} {userLastName}
                </dd>
                <dt className="text-neutral-500">
                    <FontAwesomeIcon icon={faEnvelope} />
                </dt>
                <dd className="text-neutral-900">{userEmail}</dd>
                <dt className="text-neutral-500">
                    <FontAwesomeIcon icon={faPhone} />
                </dt>
                <dd className="text-neutral-900">{userPhone}</dd>
                <dd className="text-neutral-900">{userAddress}</dd>
            </dl>

            <p className="line-clamp-3 text-sm text-neutral-700">{message}</p>

            {reviewNote && (
                <p className="text-xs text-neutral-500">
                    Review note: {reviewNote}
                </p>
            )}

            {status === 'Pending' && (
                <div className="mt-auto flex gap-2 pt-2">
                    {isAdminView ? (
                        <>
                            <Button onClick={() => openAnswerModal('Approved')}>
                                Approve
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => openAnswerModal('Rejected')}
                            >
                                Reject
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button
                                variant="secondary"
                                onClick={openDeleteModal}
                            >
                                Delete
                            </Button>
                            <Button onClick={openEditModal}>Edit</Button>
                        </>
                    )}
                </div>
            )}
        </article>
    )
}

export default memo(AdoptionRequestCard)
