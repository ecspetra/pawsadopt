import { useCurrentUser } from '../lib/auth.ts'
import AdoptionRequestsCollection from '../components/AdoptionRequestsCollection.tsx'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { currentUserAdoptionRequestsQueryOptions } from '../lib/queries/userProfileQueries.ts'

const Profile = () => {
    const { data: currentUser } = useCurrentUser()
    const [page, setPage] = useState(1)
    const { data, isPending, error } = useQuery({
        ...currentUserAdoptionRequestsQueryOptions(undefined, page),
        placeholderData: keepPreviousData,
    })

    return (
        <div className="mx-auto max-w-sm px-4 py-16">
            <h2>{currentUser?.firstName}</h2>
            <h2>{currentUser?.lastName}</h2>
            <h2>{currentUser?.email}</h2>
            <AdoptionRequestsCollection
                adoptionRequests={data?.adoptionRequests}
                isPending={isPending}
                error={error}
                emptyMessage="No adoption requests found"
            />
        </div>
    )
}

export default Profile
