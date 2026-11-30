import { useNavigate } from 'react-router'
import { useDeleteAccount } from '../../api/auth.ts'
import { useModal } from '../../lib/modal.ts'
import ConfirmActions from '../../components/ui/ConfirmActions.tsx'

const DeleteAccountForm = () => {
    const { closeModal } = useModal()
    const { mutate, isPending, error } = useDeleteAccount()
    const navigate = useNavigate()

    const handleDelete = () =>
        mutate(undefined, {
            onSuccess: () => {
                closeModal()
                navigate('/')
            },
        })

    return (
        <ConfirmActions
            confirmLabel="Delete"
            isPending={isPending}
            error={error}
            onConfirm={handleDelete}
            onCancel={closeModal}
        >
            <p>
                This will permanently delete your account, favorites and
                adoption requests.
            </p>
        </ConfirmActions>
    )
}

export default DeleteAccountForm
