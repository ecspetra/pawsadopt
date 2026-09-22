import type { AdoptionListItem } from '../lib/types.ts'
import AdoptionRequestsList from './AdoptionRequestsList.tsx'

interface AdoptionRequestsCollectionProps {
    adoptionRequests: AdoptionListItem[] | undefined
    isPending: boolean
    error: Error | null
    emptyMessage: string
}

const AdoptionRequestsCollection = ({
    adoptionRequests,
    isPending,
    error,
    emptyMessage,
}: AdoptionRequestsCollectionProps) => {
    if (isPending) {
        return <p className="text-sm text-neutral-600">Loading…</p>
    }

    if (error) {
        return (
            <p role="alert" className="text-sm text-red-600">
                {error.message}
            </p>
        )
    }

    if (!adoptionRequests?.length) {
        return <p className="text-sm text-neutral-600">{emptyMessage}</p>
    }

    return <AdoptionRequestsList adoptionRequests={adoptionRequests} />
}

export default AdoptionRequestsCollection
