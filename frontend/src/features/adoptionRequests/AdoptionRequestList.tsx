import type { AdoptionListItem } from '../../lib/types.ts'
import {
    type AdoptionRequestView,
    adoptionRequestCards,
} from './adoptionRequestCards.ts'

interface AdoptionRequestListProps {
    requests: AdoptionListItem[]
    view: AdoptionRequestView
}

const AdoptionRequestList = ({ requests, view }: AdoptionRequestListProps) => {
    const Card = adoptionRequestCards[view]

    return (
        <div className="flex flex-col gap-4">
            {requests.map((request) => (
                <Card key={request.id} request={request} />
            ))}
        </div>
    )
}

export default AdoptionRequestList
