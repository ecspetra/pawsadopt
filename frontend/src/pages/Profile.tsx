import { useAuth } from '../lib/AuthContext.tsx'

const Profile = () => {
    const { user } = useAuth()

    return (
        <div className="mx-auto max-w-sm px-4 py-16">
            <h2>{user?.firstName}</h2>
            <h2>{user?.lastName}</h2>
            <h2>{user?.email}</h2>
        </div>
    )
}

export default Profile
