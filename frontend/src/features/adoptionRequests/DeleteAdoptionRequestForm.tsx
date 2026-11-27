import { useModal } from '../../lib/modal.ts'
import { useDeleteAdoptionRequest } from '../../api/adoptionRequests.ts'
import FormError from '../../components/form/FormError.tsx'
import FormActions from '../../components/form/FormActions.tsx'
import Button from '../../components/ui/Button.tsx'

const DeleteAdoptionRequestForm = ({
    adoptionRequestId,
}: {
    adoptionRequestId: string
}) => {
    const { closeModal } = useModal()
    const { mutate, isPending, error } =
        useDeleteAdoptionRequest(adoptionRequestId)

    return (
        <>
            <FormActions onCancel={closeModal}>
                <Button
                    isLoading={isPending}
                    onClick={() => mutate(undefined, { onSuccess: closeModal })}
                >
                    Delete
                </Button>
            </FormActions>
            <FormError message={error?.message} />
        </>
    )
}

export default DeleteAdoptionRequestForm
