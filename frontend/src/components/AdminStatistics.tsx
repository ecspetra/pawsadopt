interface Statistic {
    name: string
    count: number
}

interface AdminStatisticsProps {
    statistics: Statistic[]
    className?: string
}

const AdminStatistics = ({
    statistics,
    className = '',
}: AdminStatisticsProps) => {
    return (
        <dl
            className={`grid grid-cols-2 gap-4 md:grid-cols-4 ${className}`.trim()}
        >
            {statistics.map(({ name, count }) => (
                <div
                    key={name}
                    className="rounded-2xl border border-neutral-200 bg-white p-5"
                >
                    <dt className="text-sm font-medium text-neutral-500">
                        {name}
                    </dt>
                    <dd className="mt-1 text-3xl font-semibold text-neutral-900">
                        {count}
                    </dd>
                </div>
            ))}
        </dl>
    )
}

export default AdminStatistics
