import { useNavigate } from 'react-router'
import { useDeleteAccount } from '../../lib/auth.ts'
import { useModal } from '../../lib/modal.ts'
import FormError from '../../components/form/FormError.tsx'
import FormActions from '../../components/form/FormActions.tsx'
import Button from '../../components/ui/Button.tsx'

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
        <>
            <p>
                This will permanently delete your account, favorites and
                adoption requests.
            </p>
            <FormActions onCancel={closeModal}>
                <Button isLoading={isPending} onClick={handleDelete}>
                    Delete
                </Button>
            </FormActions>
            <FormError message={error?.message} />
        </>
    )
}

export default DeleteAccountForm
