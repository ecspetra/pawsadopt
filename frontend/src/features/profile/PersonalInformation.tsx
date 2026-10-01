import {
    faEnvelope,
    faPenToSquare,
    faUser,
} from '@fortawesome/free-regular-svg-icons'
import type { AuthUser } from '../../lib/types.ts'
import { useModal } from '../../lib/modal.ts'
import Title from '../../components/ui/Title.tsx'
import Button from '../../components/ui/Button.tsx'
import InfoField from './InfoField.tsx'
import EditProfileForm from './EditProfileForm.tsx'

const PersonalInformation = ({ user }: { user: AuthUser }) => {
    const { openModal } = useModal()

    const openEditModal = () =>
        openModal({
            title: 'Edit personal information',
            content: (
                <EditProfileForm
                    defaultValues={{
                        firstName: user.firstName,
                        lastName: user.lastName,
                        email: user.email,
                    }}
                />
            ),
        })

    return (
        <div className="mb-12 grid grid-cols-1 gap-6 rounded-3xl border border-neutral-200 bg-white p-8 sm:grid-cols-2">
            <div className="mb-2 flex flex-col gap-1">
                <Title titleVariant="h2">Personal Information</Title>
                <p className="text-neutral-500">
                    Your contact details and basic information.
                </p>
            </div>
            <Button
                variant="secondary"
                icon={faPenToSquare}
                onClick={openEditModal}
                classNames="self-center justify-self-start sm:justify-self-end"
            >
                Edit
            </Button>
            <InfoField
                label="Full name"
                icon={faUser}
                value={`${user.firstName} ${user.lastName}`}
            />
            <InfoField
                label="Email address"
                icon={faEnvelope}
                value={user.email}
            />
        </div>
    )
}

export default PersonalInformation
