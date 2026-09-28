import { useModal } from '../lib/modal.ts'
import Button from './Elements/Button.tsx'
import { FormError } from './Elements/FormField.tsx'
import Loader from './Elements/Loader.tsx'
import { useDeleteAccount } from '../lib/auth.ts'
import { useNavigate } from 'react-router'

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
                adoption requests
            </p>
            <div className="flex justify-end items-center gap-2">
                <Button variant="secondary" onClick={closeModal}>
                    Cancel
                </Button>
                <Button onClick={handleDelete} isDisabled={isPending}>
                    {isPending ? <Loader /> : 'Delete'}
                </Button>
                <FormError message={error?.message} />
            </div>
        </>
    )
}

export default DeleteAccountForm
