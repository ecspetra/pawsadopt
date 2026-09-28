import { memo } from 'react'
import type { AdoptionListItem } from '../lib/types.ts'
import AdoptionRequestCard from './AdoptionRequestCard.tsx'

interface AdoptionRequestsListProps {
    adoptionRequests: AdoptionListItem[]
    isGridLayout?: boolean
}

const AdoptionRequestsList = ({
    adoptionRequests,
    isGridLayout = false,
}: AdoptionRequestsListProps) => {
    const listClassNames = isGridLayout
        ? 'grid grid-cols-1 gap-3 sm:grid-cols-2'
        : 'flex flex-col gap-4'

    return (
        <ul className={listClassNames}>
            {adoptionRequests.map((adoptionRequest) => (
                <li key={adoptionRequest.id}>
                    <AdoptionRequestCard adoptionRequest={adoptionRequest} />
                </li>
            ))}
        </ul>
    )
}

export default memo(AdoptionRequestsList)
