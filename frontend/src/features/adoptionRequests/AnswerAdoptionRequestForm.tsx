import {
    type AnswerAdoptionRequestInput,
    answerAdoptionRequestSchema,
} from '../../lib/validation.ts'
import { useModal } from '../../lib/modal.ts'
import { useAnswerAdoptionRequest } from '../../api/adoptionRequests.ts'
import { useZodForm } from '../../hooks/useZodForm.ts'
import Form from '../../components/form/Form.tsx'
import SelectField from '../../components/form/SelectField.tsx'
import TextAreaField from '../../components/form/TextAreaField.tsx'
import FormError from '../../components/form/FormError.tsx'
import FormActions from '../../components/form/FormActions.tsx'
import Button from '../../components/ui/Button.tsx'

type Decision = AnswerAdoptionRequestInput['status']

const DECISION_OPTIONS = [
    { value: 'Approved', label: 'Approve' },
    { value: 'Rejected', label: 'Reject' },
] as const satisfies readonly { value: Decision; label: string }[]

interface AnswerAdoptionRequestFormProps {
    adoptionRequestId: string
    initialStatus: Decision
}

const AnswerAdoptionRequestForm = ({
    adoptionRequestId,
    initialStatus,
}: AnswerAdoptionRequestFormProps) => {
    const { closeModal } = useModal()
    const { mutate, isPending } = useAnswerAdoptionRequest(adoptionRequestId)
    const { field, handleSubmit, setServerError, formState } = useZodForm(
        answerAdoptionRequestSchema,
        { defaultValues: { status: initialStatus, reviewNote: '' } },
    )

    const onSubmit = handleSubmit((values) =>
        mutate(values, { onError: setServerError, onSuccess: closeModal }),
    )

    return (
        <Form onSubmit={onSubmit}>
            <SelectField
                label="Decision"
                options={DECISION_OPTIONS}
                {...field('status')}
            />
            <TextAreaField
                label="Review note"
                rows={4}
                placeholder="Explain your decision to the applicant"
                {...field('reviewNote')}
            />
            <FormActions onCancel={closeModal}>
                <Button type="submit" isLoading={isPending}>
                    Submit
                </Button>
            </FormActions>
            <FormError errors={formState.errors} />
        </Form>
    )
}

export default AnswerAdoptionRequestForm
