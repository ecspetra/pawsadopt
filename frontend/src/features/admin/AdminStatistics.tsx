import { useQuery } from '@tanstack/react-query'
import { adminStatisticsOptions } from '../../lib/queries/adminQueries.ts'
import StatisticCard from './StatisticCard.tsx'
import { getStatistics } from './adminStatistics.ts'

const AdminStatistics = () => {
    const { data } = useQuery(adminStatisticsOptions())

    return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {getStatistics(data).map((statistic) => (
                <StatisticCard key={statistic.name} {...statistic} />
            ))}
        </div>
    )
}

export default AdminStatistics
