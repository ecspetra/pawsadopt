import { useModal } from '../../lib/modal.ts'
import Button from '../../components/ui/Button.tsx'
import ChangePasswordForm from './ChangePasswordForm.tsx'
import DeleteAccountForm from './DeleteAccountForm.tsx'

/** Accounts created with Google have no password until the user sets one */
const AccountActions = ({ hasPassword }: { hasPassword: boolean }) => {
    const { openModal } = useModal()
    const passwordActionLabel = hasPassword ? 'Change password' : 'Set password'

    const openPasswordModal = () =>
        openModal({
            title: passwordActionLabel,
            content: <ChangePasswordForm hasPassword={hasPassword} />,
        })

    const openDeleteModal = () =>
        openModal({
            title: 'Delete Account',
            content: <DeleteAccountForm />,
        })

    return (
        <div className="flex w-full flex-col gap-2">
            <Button variant="secondary" onClick={openPasswordModal}>
                {passwordActionLabel}
            </Button>
            <Button
                variant="secondary"
                className="text-red"
                onClick={openDeleteModal}
            >
                Delete Account
            </Button>
        </div>
    )
}

export default AccountActions
