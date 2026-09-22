import { memo } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons'
import Button from './Elements/Button.tsx'
import Title from './Elements/Title.tsx'
import AdoptionRequestStatusBadge from './Elements/AdoptionRequestStatusBadge.tsx'
import type { AdoptionListItem } from '../lib/types.ts'
import { useCurrentUser } from '../lib/auth.ts'
import { useLocation } from 'react-router'
import { apiPatch } from '../lib/api.ts'

interface AdoptionRequestCardProps {
    adoptionRequest: AdoptionListItem
}

const formatDate = (date: string) => new Date(date).toLocaleDateString()

const AdoptionRequestCard = ({ adoptionRequest }: AdoptionRequestCardProps) => {
    const { data: currentUser } = useCurrentUser()
    const location = useLocation()
    const isProfileRoute = location.pathname === '/profile'
    const { animal, user, status, userPhone, message, createdAt, reviewNote } =
        adoptionRequest

    const editAdoptionRequest = () => {}

    const answerAdoptionRequest = () => {
        apiPatch(`admin/adoptionRequests/${adoptionRequest.id}`, {
            status: status,
            reviewNote: reviewNote,
        })
    }

    const deleteAdoptionRequest = () => {}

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
                    {user.firstName} {user.lastName}
                </dd>
                <dt className="text-neutral-500">
                    <FontAwesomeIcon icon={faEnvelope} />
                </dt>
                <dd className="text-neutral-900">{user.email}</dd>
                <dt className="text-neutral-500">
                    <FontAwesomeIcon icon={faPhone} />
                </dt>
                <dd className="text-neutral-900">{userPhone}</dd>
            </dl>

            <p className="line-clamp-3 text-sm text-neutral-700">{message}</p>

            {reviewNote && (
                <p className="text-xs text-neutral-500">
                    Review note: {reviewNote}
                </p>
            )}

            {status === 'Pending' && (
                <div className="mt-auto flex gap-2 pt-2">
                    <Button>Approve</Button>
                    <Button variant="secondary">
                        {currentUser?.isAdmin && !isProfileRoute
                            ? 'Reject'
                            : 'Cancel'}
                    </Button>
                </div>
            )}
        </article>
    )
}

export default memo(AdoptionRequestCard)
