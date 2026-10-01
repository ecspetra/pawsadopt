import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import {
    type AnswerAdoptionRequestInput,
    answerAdoptionRequestSchema,
} from '../../lib/validation.ts'
import { apiPatch } from '../../lib/api.ts'
import { setServerErrors } from '../../lib/formErrors.ts'
import { useModal } from '../../lib/modal.ts'
import { useInvalidateAdoptionRequests } from '../../lib/adoptionRequests.ts'
import SelectField from '../../components/form/SelectField.tsx'
import TextAreaField from '../../components/form/TextAreaField.tsx'
import FormError from '../../components/form/FormError.tsx'
import FormActions from '../../components/form/FormActions.tsx'
import Button from '../../components/ui/Button.tsx'

const fields = Object.keys(answerAdoptionRequestSchema.shape)

const DECISION_OPTIONS = [
    { value: 'Approved', label: 'Approve' },
    { value: 'Rejected', label: 'Reject' },
]

interface AnswerAdoptionRequestFormProps {
    adoptionRequestId: string
    initialStatus: AnswerAdoptionRequestInput['status']
}

const AnswerAdoptionRequestForm = ({
    adoptionRequestId,
    initialStatus,
}: AnswerAdoptionRequestFormProps) => {
    const { closeModal } = useModal()
    const invalidateAdoptionRequests = useInvalidateAdoptionRequests()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<AnswerAdoptionRequestInput>({
        resolver: zodResolver(answerAdoptionRequestSchema),
        defaultValues: { status: initialStatus, reviewNote: '' },
    })

    const { mutate, isPending } = useMutation({
        mutationFn: (values: AnswerAdoptionRequestInput) =>
            apiPatch(`/admin/adoptionRequests/${adoptionRequestId}`, values),
        onError: (error) => setServerErrors(error, setError, fields),
        onSuccess: () => {
            invalidateAdoptionRequests()
            closeModal()
        },
    })

    return (
        <form
            onSubmit={handleSubmit((values) => mutate(values))}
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
