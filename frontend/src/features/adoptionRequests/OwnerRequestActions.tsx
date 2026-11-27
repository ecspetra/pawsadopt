import { faPenToSquare, faTrashCan } from '@fortawesome/free-regular-svg-icons'
import type { AdoptionRequest } from '../../lib/types.ts'
import { useModal } from '../../lib/modal.ts'
import Button from '../../components/ui/Button.tsx'
import EditAdoptionRequestForm from './EditAdoptionRequestForm.tsx'
import DeleteAdoptionRequestForm from './DeleteAdoptionRequestForm.tsx'

const OwnerRequestActions = ({ request }: { request: AdoptionRequest }) => {
    const { openModal } = useModal()
    const { id, animal } = request

    const openEditModal = () =>
        openModal({
            title: `Edit adoption request for ${animal.name}`,
            content: <EditAdoptionRequestForm request={request} />,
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
