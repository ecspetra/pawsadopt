import type { AdoptionRequestInput } from '../../lib/validation.ts'
import { useModal } from '../../lib/modal.ts'
import {
    updateAdoptionRequest,
    useInvalidateAdoptionRequests,
} from '../../lib/adoptionRequests.ts'
import AdoptionRequestForm from './AdoptionRequestForm.tsx'

interface EditAdoptionRequestFormProps {
    adoptionRequestId: string
    defaultValues: AdoptionRequestInput
}

const EditAdoptionRequestForm = ({
    adoptionRequestId,
    defaultValues,
}: EditAdoptionRequestFormProps) => {
    const { closeModal } = useModal()
    const invalidateAdoptionRequests = useInvalidateAdoptionRequests()

    const handleSuccess = () => {
        invalidateAdoptionRequests()
        closeModal()
    }

    return (
        <AdoptionRequestForm
            defaultValues={defaultValues}
            submitLabel="Save changes"
            mutationFn={(values) =>
                updateAdoptionRequest(adoptionRequestId, values)
            }
            onSuccess={handleSuccess}
            onCancel={closeModal}
        />
    )
}

export default EditAdoptionRequestForm
