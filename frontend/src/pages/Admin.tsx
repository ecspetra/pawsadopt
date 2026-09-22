import { keepPreviousData, useQuery } from '@tanstack/react-query'
import {
    adminStatisticsOptions,
    animalsQueryOptions,
    getAllAdoptionRequestsQueryOptions,
} from '../lib/queries/adminQueries.ts'
import AdminStatistics from '../components/AdminStatistics.tsx'
import AnimalsTable from '../components/AnimalsTable.tsx'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
    faCampground,
    faCat,
    faDog,
    faFolderOpen,
} from '@fortawesome/free-solid-svg-icons'
import AdoptionRequestsCollection from '../components/AdoptionRequestsCollection.tsx'

const StatisticsSection = () => {
    const { data } = useQuery(adminStatisticsOptions())

    const statistics = [
        {
            name: 'Active Residents',
            count: data?.allAnimalsCount ?? 0,
            icon: <FontAwesomeIcon icon={faCampground} className="text-xl" />,
            description: 'Total animals currently in care',
        },
        {
            name: 'Cats',
            count: data?.catsCount ?? 0,
            icon: <FontAwesomeIcon icon={faCat} className="text-xl" />,
            description: 'Total animals currently in care',
        },
        {
            name: 'Dogs',
            count: data?.dogsCount ?? 0,
            icon: <FontAwesomeIcon icon={faDog} className="text-xl" />,
            description: 'Total animals currently in care',
        },
        {
            name: 'Pending Adoptions',
            count: data?.pendingAdoptionRequestsCount ?? 0,
            icon: <FontAwesomeIcon icon={faFolderOpen} className="text-xl" />,
            description: 'Total animals currently in care',
        },
    ]

    return <AdminStatistics statistics={statistics} />
}

const AnimalsSection = () => {
    const { data: animals, isPending, isError } = useQuery(animalsQueryOptions)

    if (isPending) return <p className="text-neutral-500">Loading animals…</p>
    if (isError) {
        return <p className="text-sm text-red-600">Failed to load animals</p>
    }

    return <AnimalsTable animals={animals} />
}

const AdoptionRequestsSection = () => {
    const [page, setPage] = useState(1)
    const { data, isPending, error } = useQuery({
        ...getAllAdoptionRequestsQueryOptions(undefined, undefined, page),
        placeholderData: keepPreviousData,
    })

    if (isPending) {
        return <p className="text-neutral-500">Loading adoption requests…</p>
    }
    if (error) {
        return (
            <p className="text-sm text-red-600">
                Failed to load adoption requests
            </p>
        )
    }

    const { adoptionRequests, pagination } = data

    if (pagination.total === 0) {
        return <p className="text-neutral-500">No adoption requests</p>
    }

    return (
        <>
            <div>
                <AdoptionRequestsCollection
                    adoptionRequests={adoptionRequests}
                    isPending={isPending}
                    error={error}
                    emptyMessage="No adoption requests found"
                />
            </div>
            <div className="mt-3 flex items-center justify-between text-sm">
                <span>
                    Page {pagination.page} of {pagination.totalPages}
                </span>
                <div className="flex gap-2">
                    <button
                        disabled={page <= 1}
                        onClick={() => setPage((p) => p - 1)}
                    >
                        Previous
                    </button>
                    <button
                        disabled={page >= pagination.totalPages}
                        onClick={() => setPage((p) => p + 1)}
                    >
                        Next
                    </button>
                </div>
            </div>
        </>
    )
}

const Admin = () => (
    <div>
        <AdoptionRequestsSection />
        <StatisticsSection />
        <AnimalsSection />
    </div>
)

export default Admin
