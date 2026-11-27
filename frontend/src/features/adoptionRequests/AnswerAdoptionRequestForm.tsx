import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    type AnswerAdoptionRequestInput,
    answerAdoptionRequestSchema,
} from '../../lib/validation.ts'
import { setServerErrors } from '../../lib/formErrors.ts'
import { useModal } from '../../lib/modal.ts'
import { useAnswerAdoptionRequest } from '../../api/adoptionRequests.ts'
import SelectField from '../../components/form/SelectField.tsx'
import TextAreaField from '../../components/form/TextAreaField.tsx'
import FormError from '../../components/form/FormError.tsx'
import FormActions from '../../components/form/FormActions.tsx'
import Button from '../../components/ui/Button.tsx'

const DECISION_OPTIONS = [
    { value: 'Approved', label: 'Approve' },
    { value: 'Rejected', label: 'Reject' },
] as const satisfies readonly {
    value: AnswerAdoptionRequestInput['status']
    label: string
}[]

interface AnswerAdoptionRequestFormProps {
    adoptionRequestId: string
    initialStatus: AnswerAdoptionRequestInput['status']
}

const AnswerAdoptionRequestForm = ({
    adoptionRequestId,
    initialStatus,
}: AnswerAdoptionRequestFormProps) => {
    const { closeModal } = useModal()
    const { mutate, isPending } = useAnswerAdoptionRequest(adoptionRequestId)
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<AnswerAdoptionRequestInput>({
        resolver: zodResolver(answerAdoptionRequestSchema),
        defaultValues: { status: initialStatus, reviewNote: '' },
    })

    const onSubmit = (values: AnswerAdoptionRequestInput) =>
        mutate(values, {
            onError: (error) =>
                setServerErrors(error, setError, answerAdoptionRequestSchema),
            onSuccess: closeModal,
        })

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col gap-4"
        >
            <SelectField
                label="Decision"
                options={DECISION_OPTIONS}
                error={errors.status?.message}
                {...register('status')}
            />
            <TextAreaField
                label="Review note"
                rows={4}
                placeholder="Explain your decision to the applicant"
                error={errors.reviewNote?.message}
                {...register('reviewNote')}
            />
            <FormActions onCancel={closeModal}>
                <Button type="submit" isLoading={isPending}>
                    Submit
                </Button>
            </FormActions>
            <FormError errors={errors} />
        </form>
    )
}

export default AnswerAdoptionRequestForm
