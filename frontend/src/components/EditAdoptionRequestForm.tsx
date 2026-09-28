import { useQueryClient } from '@tanstack/react-query'
import type { AdoptionRequestInput } from '../lib/validation.ts'
import { useModal } from '../lib/modal.ts'
import { apiPatch } from '../lib/api.ts'
import AdoptionRequestForm from './AdoptionRequestForm.tsx'

interface EditAdoptionRequestFormProps {
    adoptionRequestId: string
    defaultValues: AdoptionRequestInput
}

const EditAdoptionRequestForm = ({
    adoptionRequestId,
    defaultValues,
}: EditAdoptionRequestFormProps) => {
    const queryClient = useQueryClient()
    const { closeModal } = useModal()

    const handleSuccess = () => {
        queryClient.invalidateQueries({ queryKey: ['adoptionRequests', 'me'] })
        queryClient.invalidateQueries({
            queryKey: ['admin', 'adoptionRequests'],
        })
        closeModal()
    }

    return (
        <AdoptionRequestForm
            defaultValues={defaultValues}
            submitLabel="Save changes"
            mutationFn={(values) =>
                apiPatch(`/adoptionRequests/me/${adoptionRequestId}`, values)
            }
            onSuccess={handleSuccess}
            onCancel={closeModal}
        />
    )
}

export default EditAdoptionRequestForm
