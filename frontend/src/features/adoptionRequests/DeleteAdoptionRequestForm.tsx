import { useModal } from '../../lib/modal.ts'
import { useDeleteAdoptionRequest } from '../../api/adoptionRequests.ts'
import ConfirmActions from '../../components/ui/ConfirmActions.tsx'

const DeleteAdoptionRequestForm = ({
    adoptionRequestId,
}: {
    adoptionRequestId: string
}) => {
    const { closeModal } = useModal()
    const { mutate, isPending, error } =
        useDeleteAdoptionRequest(adoptionRequestId)

    return (
        <ConfirmActions
            confirmLabel="Delete"
            isPending={isPending}
            error={error}
            onConfirm={() => mutate(undefined, { onSuccess: closeModal })}
            onCancel={closeModal}
        />
    )
}

export default DeleteAdoptionRequestForm
