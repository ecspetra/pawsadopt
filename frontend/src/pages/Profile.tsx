import { useCurrentUser } from '../lib/auth.ts'

const Profile = () => {
    const { data: user } = useCurrentUser()

    return (
        <div className="mx-auto max-w-sm px-4 py-16">
            <h2>{user?.firstName}</h2>
            <h2>{user?.lastName}</h2>
            <h2>{user?.email}</h2>
        </div>
    )
}

export default Profile
