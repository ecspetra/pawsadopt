import type { AdoptionListItem } from '../../lib/types.ts'
import AdoptionRequestCard from './AdoptionRequestCard.tsx'
import AdminAdoptionRequestCard from './AdminAdoptionRequestCard.tsx'

// 'admin' answers requests, 'owner' edits or withdraws their own
export type AdoptionRequestView = 'admin' | 'owner'

const cardComponents = {
    admin: AdminAdoptionRequestCard,
    owner: AdoptionRequestCard,
} satisfies Record<AdoptionRequestView, unknown>

interface AdoptionRequestListProps {
    requests: AdoptionListItem[]
    view: AdoptionRequestView
}

// One request per row: admins get a wide horizontal card, owners a compact one next to their profile
const AdoptionRequestList = ({ requests, view }: AdoptionRequestListProps) => {
    const Card = cardComponents[view]

    return (
        <div className="flex flex-col gap-4">
            {requests.map((request) => (
                <Card key={request.id} request={request} />
            ))}
        </div>
    )
}

export default AdoptionRequestList
