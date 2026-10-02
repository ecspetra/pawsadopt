import { useModal } from '../../lib/modal.ts'
import Button from '../../components/ui/Button.tsx'
import ChangePasswordForm from './ChangePasswordForm.tsx'
import DeleteAccountForm from './DeleteAccountForm.tsx'
import { useCurrentUser } from '../../lib/auth.ts'

const AccountActions = () => {
    const { openModal } = useModal()
    const { data: user } = useCurrentUser()
    const passwordActionLabel =
        user?.hasPassword === false ? 'Set password' : 'Change password'

    return (
        <div className="flex w-full flex-col gap-2">
            <Button
                variant="secondary"
                onClick={() =>
                    openModal({
                        title: passwordActionLabel,
                        content: <ChangePasswordForm />,
                    })
                }
            >
                {passwordActionLabel}
            </Button>
            <Button
                variant="secondary"
                classNames="text-red"
                onClick={() =>
                    openModal({
                        title: 'Delete Account',
                        content: <DeleteAccountForm />,
                    })
                }
            >
                Delete Account
            </Button>
        </div>
    )
}

export default AccountActions
