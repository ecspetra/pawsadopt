import { memo } from 'react'
import type { AdoptionListItem } from '../lib/types.ts'
import AdoptionRequestCard from './AdoptionRequestCard.tsx'

interface AdoptionRequestsListProps {
    adoptionRequests: AdoptionListItem[]
}

const AdoptionRequestsList = ({
    adoptionRequests,
}: AdoptionRequestsListProps) => {
    return (
        <ul className="flex flex-col gap-4">
            {adoptionRequests.map((adoptionRequest) => (
                <li key={adoptionRequest.id}>
                    <AdoptionRequestCard adoptionRequest={adoptionRequest} />
                </li>
            ))}
        </ul>
    )
}

export default memo(AdoptionRequestsList)
