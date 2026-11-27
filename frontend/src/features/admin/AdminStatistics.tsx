import { useQuery } from '@tanstack/react-query'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
    faCampground,
    faCat,
    faCircleInfo,
    faDog,
    faFolderOpen,
} from '@fortawesome/free-solid-svg-icons'
import { adminStatisticsQueryOptions } from '../../api/admin.ts'
import type { AdminStatistics as Statistics } from '../../lib/types.ts'

interface Statistic {
    name: string
    /** Undefined while loading */
    count: number | undefined
    icon: IconDefinition
    description: string
}

const requestsLabel = (count = 0) =>
    `${count} adoption ${count === 1 ? 'request' : 'requests'}`

const getStatistics = (statistics?: Statistics): Statistic[] => [
    {
        name: 'Active Residents',
        count: statistics?.allAnimalsCount,
        icon: faCampground,
        description: 'Total animals currently in care',
    },
    {
        name: 'Cats',
        count: statistics?.catsCount,
        icon: faCat,
        description: requestsLabel(statistics?.catsAdoptionRequestsCount),
    },
    {
        name: 'Dogs',
        count: statistics?.dogsCount,
        icon: faDog,
        description: requestsLabel(statistics?.dogsAdoptionRequestsCount),
    },
    {
        name: 'Pending Adoptions',
        count: statistics?.pendingAdoptionRequestsCount,
        icon: faFolderOpen,
        description: 'Awaiting adoption processing',
    },
]

const StatisticCard = ({ name, count, icon, description }: Statistic) => (
    <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 rounded-3xl border border-neutral-200 bg-white p-6">
        <span className="text-sm font-medium uppercase tracking-wide">
            {name}
        </span>
        <span className="row-span-2 flex size-12 items-center justify-center rounded-2xl bg-neutral-100">
            <FontAwesomeIcon icon={icon} className="text-xl text-secondary" />
        </span>
        <span className="text-3xl font-semibold">{count ?? '—'}</span>
        <p className="col-span-2 mt-3 text-sm text-neutral-500">
            <FontAwesomeIcon
                icon={faCircleInfo}
                className="mr-1 text-secondary"
            />
            {description}
        </p>
    </div>
)

const AdminStatistics = () => {
    const { data, isError } = useQuery(adminStatisticsQueryOptions)

    return (
        <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {getStatistics(data).map((statistic) => (
                    <StatisticCard key={statistic.name} {...statistic} />
                ))}
            </div>
            {isError && (
                <p role="alert" className="text-sm">
                    Could not load statistics.
                </p>
            )}
        </div>
    )
}

export default AdminStatistics
