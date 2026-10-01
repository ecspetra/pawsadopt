import { faPenToSquare, faTrashCan } from '@fortawesome/free-regular-svg-icons'
import type { AdoptionListItem } from '../../lib/types.ts'
import { useModal } from '../../lib/modal.ts'
import Button from '../../components/ui/Button.tsx'
import EditAdoptionRequestForm from './EditAdoptionRequestForm.tsx'
import DeleteAdoptionRequestForm from './DeleteAdoptionRequestForm.tsx'

// The applicant can change or withdraw a request until the shelter answers it
const OwnerRequestActions = ({ request }: { request: AdoptionListItem }) => {
    const { openModal } = useModal()
    const { id, animal } = request

    const openEditModal = () =>
        openModal({
            title: `Edit adoption request for ${animal.name}`,
            content: (
                <EditAdoptionRequestForm
                    adoptionRequestId={id}
                    defaultValues={{
                        userFirstName: request.userFirstName,
                        userLastName: request.userLastName,
                        userEmail: request.userEmail,
                        userPhone: request.userPhone,
                        userAddress: request.userAddress,
                        hasOtherPets: request.hasOtherPets,
                        message: request.message,
                    }}
                />
            ),
        })

    const openDeleteModal = () =>
        openModal({
            title: `Are you sure you want to delete adoption request for ${animal.name}?`,
            content: <DeleteAdoptionRequestForm adoptionRequestId={id} />,
        })

    return (
        <div className="mt-auto flex justify-end gap-2">
            <Button
                variant="secondary"
                onClick={openDeleteModal}
                icon={faTrashCan}
            >
                Delete
            </Button>
            <Button
                variant="secondaryIcon"
                onClick={openEditModal}
                icon={faPenToSquare}
                aria-label={`Edit adoption request for ${animal.name}`}
            />
        </div>
    )
}

export default OwnerRequestActions
