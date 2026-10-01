import type { AdoptionListItem } from '../../lib/types.ts'
import type { AnswerAdoptionRequestInput } from '../../lib/validation.ts'
import { useModal } from '../../lib/modal.ts'
import Button from '../../components/ui/Button.tsx'
import AnswerAdoptionRequestForm from './AnswerAdoptionRequestForm.tsx'
import { faCheck, faXmark } from '@fortawesome/free-solid-svg-icons'

// Approve / Reject open the same answer form with the decision preselected
const AdminRequestActions = ({ request }: { request: AdoptionListItem }) => {
    const { openModal } = useModal()

    const openAnswerModal = (status: AnswerAdoptionRequestInput['status']) =>
        openModal({
            title: `Answer adoption request for ${request.animal.name}`,
            content: (
                <AnswerAdoptionRequestForm
                    adoptionRequestId={request.id}
                    initialStatus={status}
                />
            ),
        })

    return (
        <div className="flex justify-end gap-2">
            <Button
                variant="secondary"
                onClick={() => openAnswerModal('Rejected')}
                icon={faXmark}
            >
                Reject
            </Button>
            <Button onClick={() => openAnswerModal('Approved')} icon={faCheck}>
                Approve
            </Button>
        </div>
    )
}

export default AdminRequestActions
