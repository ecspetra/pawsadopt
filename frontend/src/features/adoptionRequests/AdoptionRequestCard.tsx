import { memo } from 'react'
import type { AdoptionRequest } from '../../lib/types.ts'
import Card from '../../components/ui/Card.tsx'
import RequestedAnimal from './RequestedAnimal.tsx'
import ApplicantDetails from './ApplicantDetails.tsx'
import RequestNote from './RequestNote.tsx'
import OwnerRequestActions from './OwnerRequestActions.tsx'

const AdoptionRequestCard = ({ request }: { request: AdoptionRequest }) => (
    <Card className="flex h-full flex-col gap-5 p-4 sm:p-6">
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
    </Card>
)

export default memo(AdoptionRequestCard)
