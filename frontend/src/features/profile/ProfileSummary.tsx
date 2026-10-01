import type { AuthUser } from '../../lib/types.ts'
import { formatMonthYear } from '../../lib/formatDate.ts'
import Title from '../../components/ui/Title.tsx'
import AvatarUpload from './AvatarUpload.tsx'
import ProfileStat from './ProfileStat.tsx'
import AccountActions from './AccountActions.tsx'
import { useProfileCounts } from './useProfileCounts.ts'

// Left column card: photo, name, counters and account actions
const ProfileSummary = ({ user }: { user: AuthUser }) => {
    const { requestsCount, adoptionsCount } = useProfileCounts()

    return (
        <div
            aria-label="Profile summary"
            className="flex w-full flex-col items-center gap-6 rounded-3xl border border-neutral-200 bg-white p-8 text-center"
        >
            <AvatarUpload user={user} />
            <Title titleVariant="h2">
                {user.firstName} {user.lastName}
            </Title>
            {user.createdAt && (
                <p className="-mt-5 text-neutral-500">
                    Member since {formatMonthYear(user.createdAt)}
                </p>
            )}
            <div className="flex w-full divide-x divide-neutral-200 border-t border-neutral-200 pt-6">
                <ProfileStat label="Requests" value={requestsCount} />
                <ProfileStat label="Adoptions" value={adoptionsCount} />
            </div>
            <AccountActions />
        </div>
    )
}

export default ProfileSummary
