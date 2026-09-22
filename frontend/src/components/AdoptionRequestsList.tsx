import { memo } from 'react'
import type { AdoptionListItem } from '../lib/types.ts'
import AdoptionRequestCard from './AdoptionRequestCard.tsx'

interface AdoptionRequestsListProps {
    adoptionRequests: AdoptionListItem[]
}

const AdoptionRequestsList = ({
    adoptionRequests,
}: AdoptionRequestsListProps) => (
    <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
        {adoptionRequests.map((adoptionRequest) => (
            <li key={adoptionRequest.id}>
                <AdoptionRequestCard adoptionRequest={adoptionRequest} />
            </li>
        ))}
    </ul>
)

export default memo(AdoptionRequestsList)
