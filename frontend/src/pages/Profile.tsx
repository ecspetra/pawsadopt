import { useCurrentUser } from '../lib/auth.ts'
import PageHeader from '../components/layout/PageHeader.tsx'
import ProfileSummary from '../features/profile/ProfileSummary.tsx'
import PersonalInformation from '../features/profile/PersonalInformation.tsx'
import MyAdoptionRequests from '../features/profile/MyAdoptionRequests.tsx'

const Profile = () => {
    const { data: currentUser } = useCurrentUser()

    // ProtectedRoute renders this page only once the user is loaded
    if (!currentUser) return null

    return (
        <>
            <PageHeader
                title="Profile"
                description="Manage your personal information and track your adoption journey."
                className="mb-12"
            />
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_2fr]">
                <ProfileSummary user={currentUser} />
                <div>
                    <PersonalInformation user={currentUser} />
                    <MyAdoptionRequests />
                </div>
            </div>
        </>
    )
}

export default Profile
