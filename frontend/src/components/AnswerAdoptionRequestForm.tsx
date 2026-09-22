import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    type AnswerAdoptionRequestInput,
    answerAdoptionRequestSchema,
} from '@cat-shelter/shared'
import Button from './Elements/Button.tsx'
import FormField, { inputClassName } from './Elements/FormField.tsx'
import { useModal } from '../lib/modal.ts'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiPatch } from '../lib/api.ts'

interface AnswerAdoptionRequestFormProps {
    adoptionRequestId: string
    initialStatus: AnswerAdoptionRequestInput['status']
}

const AnswerAdoptionRequestForm = ({
    adoptionRequestId,
    initialStatus,
}: AnswerAdoptionRequestFormProps) => {
    const queryClient = useQueryClient()
    const { closeModal } = useModal()
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<AnswerAdoptionRequestInput>({
        resolver: zodResolver(answerAdoptionRequestSchema),
        defaultValues: { status: initialStatus, reviewNote: '' },
    })

    const { mutate, isPending, error } = useMutation({
        mutationFn: (values: AnswerAdoptionRequestInput) =>
            apiPatch(`/admin/adoptionRequests/${adoptionRequestId}`, values),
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
                <select
                    aria-invalid={!!errors.status}
                    className={inputClassName}
                    {...register('status')}
                >
                    <option value="Approved">Approve</option>
                    <option value="Rejected">Reject</option>
                </select>
            </FormField>
            <FormField label="Review note" error={errors.reviewNote?.message}>
                <textarea
                    rows={4}
                    placeholder="Explain your decision to the applicant"
                    aria-invalid={!!errors.reviewNote}
                    className={inputClassName}
                    {...register('reviewNote')}
                />
            </FormField>
            <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={closeModal}>
                    Cancel
                </Button>
                <Button type="submit">
                    {isPending ? 'Loading...' : 'Submit'}
                </Button>
            </div>
            {error && (
                <p role="alert" className="text-sm text-red-600">
                    {error.message}
                </p>
            )}
        </form>
    )
}

export default AnswerAdoptionRequestForm
