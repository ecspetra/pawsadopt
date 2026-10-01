import { memo } from 'react'
import type { AdoptionListItem } from '../../lib/types.ts'
import RequestedAnimal from './RequestedAnimal.tsx'
import ApplicantDetails from './ApplicantDetails.tsx'
import RequestNote from './RequestNote.tsx'
import OwnerRequestActions from './OwnerRequestActions.tsx'

// Compact card for the applicant's own requests on the profile page
const AdoptionRequestCard = ({ request }: { request: AdoptionListItem }) => (
    <div className="flex h-full flex-col gap-5 rounded-3xl border border-neutral-200 bg-white p-6">
        <RequestedAnimal {...request} />
        <ApplicantDetails {...request} />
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
