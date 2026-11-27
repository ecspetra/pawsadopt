import type { AdoptionRequest } from '../../lib/types.ts'
import { useModal } from '../../lib/modal.ts'
import { useUpdateAdoptionRequest } from '../../api/adoptionRequests.ts'
import AdoptionRequestForm from './AdoptionRequestForm.tsx'

const EditAdoptionRequestForm = ({ request }: { request: AdoptionRequest }) => {
    const { closeModal } = useModal()
    const mutation = useUpdateAdoptionRequest(request.id)

    return (
        <AdoptionRequestForm
            mutation={mutation}
            defaultValues={{
                userFirstName: request.userFirstName,
                userLastName: request.userLastName,
                userEmail: request.userEmail,
                userPhone: request.userPhone,
                userAddress: request.userAddress,
                hasOtherPets: request.hasOtherPets,
                message: request.message,
            }}
            submitLabel="Save changes"
            onSuccess={closeModal}
            onCancel={closeModal}
        />
    )
}

export default EditAdoptionRequestForm
