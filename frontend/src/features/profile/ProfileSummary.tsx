import { useInfiniteQuery } from '@tanstack/react-query'
import { myAdoptionRequestsQueryOptions } from '../../api/adoptionRequests.ts'
import { ADOPTION_REQUESTS_PER_PAGE } from '../../lib/constants.ts'
import { formatMonthYear } from '../../lib/format.ts'
import type { AuthUser } from '../../lib/types.ts'
import Card from '../../components/ui/Card.tsx'
import Title from '../../components/ui/Title.tsx'
import AvatarUpload from './AvatarUpload.tsx'
import AccountActions from './AccountActions.tsx'

const useProfileCounts = () => {
    const { data: all } = useInfiniteQuery(
        myAdoptionRequestsQueryOptions({ limit: ADOPTION_REQUESTS_PER_PAGE }),
    )
    const { data: approved } = useInfiniteQuery(
        myAdoptionRequestsQueryOptions({
            status: 'Approved',
            limit: ADOPTION_REQUESTS_PER_PAGE,
        }),
    )

    return {
        requestsCount: all?.pages[0]?.pagination.total,
        adoptionsCount: approved?.pages[0]?.pagination.total,
    }
}

const ProfileStat = ({
    label,
    value,
}: {
    label: string
    value: number | undefined
}) => (
    <p className="flex flex-1 flex-col items-center gap-1 text-sm font-medium uppercase tracking-wide text-blue">
        {label}
        <span className="text-3xl font-semibold normal-case tracking-normal text-text-primary">
            {value ?? '—'}
        </span>
    </p>
)

const ProfileSummary = ({ user }: { user: AuthUser }) => {
    const { requestsCount, adoptionsCount } = useProfileCounts()

    return (
        <Card
            as="section"
            aria-label="Profile summary"
            className="flex w-full flex-col items-center gap-6 p-6 text-center sm:p-8"
        >
            <AvatarUpload user={user} />
            <Title titleVariant="h2">
                {user.firstName} {user.lastName}
            </Title>
            <p className="-mt-5 text-neutral-500">
                Member since {formatMonthYear(user.createdAt)}
            </p>
            <div className="flex w-full divide-x divide-neutral-200 border-t border-neutral-200 pt-6">
                <ProfileStat label="Requests" value={requestsCount} />
                <ProfileStat label="Adoptions" value={adoptionsCount} />
            </div>
            <AccountActions hasPassword={user.hasPassword} />
        </Card>
    )
}

export default ProfileSummary
