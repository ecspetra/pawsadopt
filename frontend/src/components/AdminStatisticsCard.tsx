import type { StatisticsItem } from '../lib/types.ts'

interface AdminStatisticsCardProps {
    card: StatisticsItem
}

const AdminStatisticsCard = ({ card }: AdminStatisticsCardProps) => {
    return (
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
            <div className="flex items-center justify-between">
                <div>
                    <span className="text-sm font-medium text-neutral-500 uppercase tracking-wide">
                        {card.name}
                    </span>
                    <span className="mt-1 text-3xl font-semibold text-neutral-900 block">
                        {card.count}
                    </span>
                </div>
                <span className="rounded-2xl size-12 bg-primary/10 text-primary flex items-center justify-center">
                    {card.icon}
                </span>
            </div>

            <span className="text-neutral-900">{card.description}</span>
        </div>
    )
}

export default AdminStatisticsCard
