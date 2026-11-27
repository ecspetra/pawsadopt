import type { AdoptionRequest } from '../../lib/types.ts'
import AdoptionRequestCard from './AdoptionRequestCard.tsx'
import AdminAdoptionRequestCard from './AdminAdoptionRequestCard.tsx'

const cardsByView = {
    admin: AdminAdoptionRequestCard,
    owner: AdoptionRequestCard,
}

export type AdoptionRequestView = keyof typeof cardsByView

interface AdoptionRequestListProps {
    requests: AdoptionRequest[]
    view: AdoptionRequestView
}

const AdoptionRequestList = ({ requests, view }: AdoptionRequestListProps) => {
    const Card = cardsByView[view]

    return (
        <div className="flex flex-col gap-4">
            {requests.map((request) => (
                <Card key={request.id} request={request} />
            ))}
        </div>
    )
}

export default AdoptionRequestList
