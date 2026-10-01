import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleInfo } from '@fortawesome/free-solid-svg-icons'

export interface Statistic {
    name: string
    count: number
    icon: IconDefinition
    description: string
}

const StatisticCard = ({ name, count, icon, description }: Statistic) => (
    <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 rounded-3xl border border-neutral-200 bg-white p-6">
        <span className="text-sm font-medium uppercase tracking-wide">
            {name}
        </span>
        <span className="row-span-2 flex size-12 items-center justify-center rounded-2xl bg-neutral-100">
            <FontAwesomeIcon icon={icon} className="text-xl text-secondary" />
        </span>
        <span className="text-3xl font-semibold">{count}</span>
        <p className="col-span-2 mt-3 text-sm text-neutral-500">
            <FontAwesomeIcon
                icon={faCircleInfo}
                className="mr-1 text-secondary"
            />
            {description}
        </p>
    </div>
)

export default StatisticCard
