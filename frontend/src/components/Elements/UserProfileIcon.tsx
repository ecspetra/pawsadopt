import { useCurrentUser } from '../../lib/auth.ts'

const UserProfileIcon = ({ isLargeSize = false }) => {
    const { data: currentUser } = useCurrentUser()

    if (!currentUser) return null

    const initials = `${currentUser.firstName.charAt(0)}${currentUser.lastName.charAt(0)}`

    const iconSize = isLargeSize ? 'size-28' : 'size-10'

    return (
        <span className={`${iconSize} rounded-full block`}>
            {currentUser.imgSrc ? (
                <img
                    src={currentUser.imgSrc}
                    alt={initials.toUpperCase()}
                    className="w-full h-full"
                />
            ) : (
                <span className="bg-primary-light size-10 flex justify-center items-center rounded-full text-medium text-base tracking-wide flex-none">
                    initials.toUpperCase()
                </span>
            )}
        </span>
    )
}

export default UserProfileIcon
