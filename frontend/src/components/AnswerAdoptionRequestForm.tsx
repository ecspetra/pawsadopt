import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    type AnswerAdoptionRequestInput,
    answerAdoptionRequestSchema,
} from '../lib/validation.ts'
import Button from './Elements/Button.tsx'
import FormField, { FormError, inputClassName } from './Elements/FormField.tsx'
import { setServerErrors } from '../lib/formErrors.ts'
import Select from './Elements/Select.tsx'
import { useModal } from '../lib/modal.ts'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiPatch } from '../lib/api.ts'
import Loader from './Elements/Loader.tsx'

interface AnswerAdoptionRequestFormProps {
    adoptionRequestId: string
    initialStatus: AnswerAdoptionRequestInput['status']
}

const fields = Object.keys(answerAdoptionRequestSchema.shape)

const AnswerAdoptionRequestForm = ({
    adoptionRequestId,
    initialStatus,
}: AnswerAdoptionRequestFormProps) => {
    const queryClient = useQueryClient()
    const { closeModal } = useModal()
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
            queryClient.invalidateQueries({
                queryKey: ['admin', 'adoptionRequests'],
            })
            queryClient.invalidateQueries({ queryKey: ['admin', 'statistics'] })
            closeModal()
        },
    })

    return (
        <form
            onSubmit={handleSubmit((values) => mutate(values))}
            noValidate
            className="flex flex-col gap-4"
        >
            <FormField label="Decision" error={errors.status?.message}>
                <Select aria-invalid={!!errors.status} {...register('status')}>
                    <option value="Approved">Approve</option>
                    <option value="Rejected">Reject</option>
                </Select>
            </FormField>
            <FormField label="Review note" error={errors.reviewNote?.message}>
                <textarea
                    rows={4}
                    placeholder="Explain your decision to the applicant"
                    aria-invalid={!!errors.reviewNote}
                    className={`${inputClassName} h-[150px] resize-none`}
                    {...register('reviewNote')}
                />
            </FormField>
            <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={closeModal}>
                    Cancel
                </Button>
                <Button type="submit" isDisabled={isPending}>
                    {isPending ? <Loader /> : 'Submit'}
                </Button>
            </div>
            <FormError errors={errors} />
        </form>
    )
}

export default AnswerAdoptionRequestForm
