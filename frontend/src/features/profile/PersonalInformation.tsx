import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
    faEnvelope,
    faPenToSquare,
    faUser,
} from '@fortawesome/free-regular-svg-icons'
import type { AuthUser } from '../../lib/types.ts'
import { useModal } from '../../lib/modal.ts'
import Title from '../../components/ui/Title.tsx'
import Button from '../../components/ui/Button.tsx'
import EditProfileForm from './EditProfileForm.tsx'

interface InfoFieldProps {
    label: string
    icon: IconDefinition
    value: string
}

const InfoField = ({ label, icon, value }: InfoFieldProps) => (
    <p className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2">
        <span className="col-span-2 text-sm font-medium">{label}</span>
        <FontAwesomeIcon icon={icon} className="text-neutral-500" />
        <span className="truncate">{value}</span>
    </p>
)

const PersonalInformation = ({ user }: { user: AuthUser }) => {
    const { openModal } = useModal()

    const openEditModal = () =>
        openModal({
            title: 'Edit personal information',
            content: <EditProfileForm user={user} />,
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
                className="self-center justify-self-start sm:justify-self-end"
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
            {user.pendingEmail && (
                <p className="text-sm text-neutral-500 sm:col-span-2">
                    Waiting for confirmation of{' '}
                    <strong className="break-all">{user.pendingEmail}</strong>.
                    Open the link we sent to that address to finish changing
                    your email.
                </p>
            )}
        </div>
    )
}

export default PersonalInformation
