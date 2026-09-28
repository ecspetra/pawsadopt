import { useModal } from '../lib/modal.ts'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiDelete } from '../lib/api.ts'
import Button from './Elements/Button.tsx'
import Loader from './Elements/Loader.tsx'
import { FormError } from './Elements/FormField.tsx'

interface DeleteAdoptionRequestFormProps {
    adoptionRequestId: string
}

const DeleteAdoptionRequestForm = ({
    adoptionRequestId,
}: DeleteAdoptionRequestFormProps) => {
    const queryClient = useQueryClient()
    const { closeModal } = useModal()

    const { mutate, isPending, error } = useMutation({
        mutationFn: async () =>
            await apiDelete(`/adoptionRequests/me/${adoptionRequestId}`),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['adoptionRequests', 'me'],
            })
            queryClient.invalidateQueries({
                queryKey: ['admin', 'adoptionRequests'],
            })
            queryClient.invalidateQueries({ queryKey: ['admin', 'statistics'] })
            closeModal()
        },
    })

    return (
        <div className="flex justify-end items-center gap-2">
            <Button variant="secondary" onClick={closeModal}>
                Cancel
            </Button>
            <Button onClick={() => mutate()} isDisabled={isPending}>
                {isPending ? <Loader /> : 'Delete'}
            </Button>
            <FormError message={error?.message} />
        </div>
    )
}

export default DeleteAdoptionRequestForm
