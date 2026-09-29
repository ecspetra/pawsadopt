import AdminStatisticsCard from './AdminStatisticsCard.tsx'
import type { StatisticsItem } from '../lib/types.ts'

interface AdminStatisticsProps {
    statistics: StatisticsItem[]
}

const AdminStatistics = ({ statistics }: AdminStatisticsProps) => {
    return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {statistics.map((card) => (
                <AdminStatisticsCard key={card.name} card={card} />
            ))}
        </div>
    )
}

export default AdminStatistics
