import { useMutation } from '@tanstack/react-query'
import { apiDelete } from '../../lib/api.ts'
import { useModal } from '../../lib/modal.ts'
import { useInvalidateAdoptionRequests } from '../../lib/adoptionRequests.ts'
import FormError from '../../components/form/FormError.tsx'
import FormActions from '../../components/form/FormActions.tsx'
import Button from '../../components/ui/Button.tsx'

const DeleteAdoptionRequestForm = ({
    adoptionRequestId,
}: {
    adoptionRequestId: string
}) => {
    const { closeModal } = useModal()
    const invalidateAdoptionRequests = useInvalidateAdoptionRequests()

    const { mutate, isPending, error } = useMutation({
        mutationFn: () =>
            apiDelete(`/adoptionRequests/me/${adoptionRequestId}`),
        onSuccess: () => {
            invalidateAdoptionRequests()
            closeModal()
        },
    })

    return (
        <>
            <FormActions onCancel={closeModal}>
                <Button isLoading={isPending} onClick={() => mutate()}>
                    Delete
                </Button>
            </FormActions>
            <FormError message={error?.message} />
        </>
    )
}

export default DeleteAdoptionRequestForm
