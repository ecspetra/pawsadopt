import type { AdoptionListItem } from '../lib/types.ts'
import AdoptionRequestsList from './AdoptionRequestsList.tsx'
import Loader from './Elements/Loader.tsx'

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
        return <Loader variant="block" />
    }

    if (error) {
        return (
            <p role="alert" className="text-sm">
                {error.message}
            </p>
        )
    }

    if (!adoptionRequests?.length) {
        return <p className="text-sm">{emptyMessage}</p>
    }

    return <AdoptionRequestsList adoptionRequests={adoptionRequests} />
}

export default AdoptionRequestsCollection
