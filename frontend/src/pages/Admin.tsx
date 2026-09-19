import type { UseQueryResult } from '@tanstack/react-query'
import { useQueries, useQuery } from '@tanstack/react-query'
import {
    adoptionRequestsQueryOptions,
    animalsCountQueryOptions,
    animalsQueryOptions,
} from '../lib/adminQueries.ts'
import type { AdoptionListItem } from '../lib/types.ts'
import AdminStatistics from '../components/AdminStatistics.tsx'
import AnimalsTable from '../components/AnimalsTable.tsx'

const countPendingAdoptions = (requests: AdoptionListItem[]) =>
    requests.filter(({ status }) => status === 'Pending').length

const STATISTICS = [
    { name: 'Active Residents', query: animalsCountQueryOptions() },
    { name: 'Cats', query: animalsCountQueryOptions('Cat') },
    { name: 'Dogs', query: animalsCountQueryOptions('Dog') },
    {
        name: 'Pending Adoptions',
        query: {
            ...adoptionRequestsQueryOptions,
            select: countPendingAdoptions,
        },
    },
]

const combineStatistics = (results: UseQueryResult<number>[]) =>
    results.map(({ data }, i) => ({
        name: STATISTICS[i].name,
        count: data ?? 0,
    }))

const StatisticsSection = () => {
    const statistics = useQueries({
        queries: STATISTICS.map(({ query }) => query),
        combine: combineStatistics,
    })

    return <AdminStatistics statistics={statistics} className="mb-6" />
}

const AnimalsSection = () => {
    const { data: animals, isPending, isError } = useQuery(animalsQueryOptions)

    if (isPending) return <p className="text-neutral-500">Loading animals…</p>
    if (isError) {
        return <p className="text-sm text-red-600">Failed to load animals</p>
    }

    return <AnimalsTable animals={animals} />
}

const Admin = () => (
    <div>
        <StatisticsSection />
        <AnimalsSection />
    </div>
)

export default Admin
