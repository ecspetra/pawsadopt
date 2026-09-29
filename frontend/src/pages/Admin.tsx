import { keepPreviousData, useQuery } from '@tanstack/react-query'
import {
    adminStatisticsOptions,
    animalsQueryOptions,
    getAllAdoptionRequestsQueryOptions,
} from '../lib/queries/adminQueries.ts'
import AdminStatistics from '../components/AdminStatistics.tsx'
import AnimalsTable from '../components/AnimalsTable.tsx'
import { useState } from 'react'
import {
    faCampground,
    faCat,
    faDog,
    faFolderOpen,
} from '@fortawesome/free-solid-svg-icons'
import AdoptionRequestsCollection from '../components/AdoptionRequestsCollection.tsx'
import Loader from '../components/Elements/Loader.tsx'
import Tabs, { type Tab } from '../components/Elements/Tabs.tsx'
import { useSearchParams } from 'react-router'

const StatisticsSection = () => {
    const { data } = useQuery(adminStatisticsOptions())

    const statistics = [
        {
            name: 'Active Residents',
            count: data?.allAnimalsCount ?? 0,
            icon: faCampground,
            description: 'Total animals currently in care',
        },
        {
            name: 'Cats',
            count: data?.catsCount ?? 0,
            icon: faCat,
            description: `${data?.catsAdoptionRequestsCount ?? 0} awaiting adoption processing`,
        },
        {
            name: 'Dogs',
            count: data?.dogsCount ?? 0,
            icon: faDog,
            description: `${data?.dogsAdoptionRequestsCount ?? 0} awaiting adoption processing`,
        },
        {
            name: 'Pending Adoptions',
            count: data?.pendingAdoptionRequestsCount ?? 0,
            icon: faFolderOpen,
            description: 'Awaiting adoption processing',
        },
    ]

    return <AdminStatistics statistics={statistics} />
}

const AnimalsSection = () => {
    const { data: animals, isPending, isError } = useQuery(animalsQueryOptions)

    if (isPending) return <Loader variant="block" />
    if (isError) {
        return <p className="text-sm">Failed to load animals</p>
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
        return <Loader variant="block" />
    }
    if (error) {
        return <p className="text-sm">Failed to load adoption requests</p>
    }

    const { adoptionRequests, pagination } = data

    if (pagination.total === 0) {
        return <p>No adoption requests</p>
    }

    return (
        <>
            <div>
                <AdoptionRequestsCollection
                    isGridLayout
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

type AdminTab = 'animals' | 'requests'

const tabs: Tab<AdminTab>[] = [
    { id: 'animals', label: 'Animals', content: <AnimalsSection /> },
    {
        id: 'requests',
        label: 'Adoption requests',
        content: <AdoptionRequestsSection />,
    },
]

const Admin = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const tab: AdminTab =
        searchParams.get('tab') === 'requests' ? 'requests' : 'animals'

    return (
        <div className="flex flex-col gap-12">
            <StatisticsSection />
            <Tabs
                label="Admin sections"
                tabs={tabs}
                value={tab}
                onChange={(id) =>
                    setSearchParams({ tab: id }, { replace: true })
                }
            />
        </div>
    )
}

export default Admin
