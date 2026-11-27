import { memo } from 'react'
import type { AdoptionRequest } from '../../lib/types.ts'
import RequestedAnimal from './RequestedAnimal.tsx'
import ApplicantDetails from './ApplicantDetails.tsx'
import RequestNote from './RequestNote.tsx'
import OwnerRequestActions from './OwnerRequestActions.tsx'

/** The applicant's own view of a request */
const AdoptionRequestCard = ({ request }: { request: AdoptionRequest }) => (
    <div className="flex h-full flex-col gap-5 rounded-3xl border border-neutral-200 bg-white p-6">
        <RequestedAnimal request={request} />
        <ApplicantDetails request={request} />
        {request.reviewNote && (
            <RequestNote label="Shelter response" isResponse>
                {request.reviewNote}
            </RequestNote>
        )}
        {request.status === 'Pending' && (
            <OwnerRequestActions request={request} />
        )}
    </div>
)

export default memo(AdoptionRequestCard)
