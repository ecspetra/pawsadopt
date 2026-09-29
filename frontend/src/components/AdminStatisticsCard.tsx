import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { StatisticsItem } from '../lib/types.ts'
import { faCircleInfo } from '@fortawesome/free-solid-svg-icons'

interface AdminStatisticsCardProps {
    card: StatisticsItem
}

const AdminStatisticsCard = ({ card }: AdminStatisticsCardProps) => {
    return (
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <span className="text-sm font-medium uppercase tracking-wide">
                        {card.name}
                    </span>
                    <span className="mt-1 text-3xl font-semibold block">
                        {card.count}
                    </span>
                </div>
                <span className="rounded-2xl size-12 bg-neutral-100 flex items-center justify-center">
                    <FontAwesomeIcon
                        icon={card.icon}
                        className="text-xl text-secondary"
                    />
                </span>
            </div>
            <span className="text-sm text-neutral-500">
                <FontAwesomeIcon
                    icon={faCircleInfo}
                    className="text-sm text-secondary mr-1"
                />
                {card.description}
            </span>
        </div>
    )
}

export default AdminStatisticsCard
