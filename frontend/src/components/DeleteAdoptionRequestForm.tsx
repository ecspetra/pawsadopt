import { useModal } from '../lib/modal.ts'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiDelete } from '../lib/api.ts'
import Button from './Elements/Button.tsx'

interface DeleteAdoptionRequestFormProps {
    adoptionRequestId: string
}

const DeleteAdoptionRequestForm = ({
    adoptionRequestId,
}: DeleteAdoptionRequestFormProps) => {
    const queryClient = useQueryClient()
    const { closeModal } = useModal()

    const { mutate, isPending, error } = useMutation({
        mutationFn: () =>
            apiDelete(`/adoptionRequests/me/${adoptionRequestId}`),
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
        <>
            <Button variant="secondary" onClick={closeModal}>
                Cancel
            </Button>
            <Button onClick={() => mutate()} isDisabled={isPending}>
                {isPending ? 'Loading...' : 'Delete'}
            </Button>
            {error && (
                <p role="alert" className="text-sm text-red-600">
                    {error.message}
                </p>
            )}
        </>
    )
}

export default DeleteAdoptionRequestForm
