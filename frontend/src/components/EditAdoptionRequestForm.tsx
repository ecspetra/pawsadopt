import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    type AdoptionRequestInput,
    adoptionRequestSchema,
} from '@cat-shelter/shared'
import Button from './Elements/Button.tsx'
import { useModal } from '../lib/modal.ts'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { apiPatch } from '../lib/api.ts'
import FormField, { inputClassName } from './Elements/FormField.tsx'
import Loader from './Elements/Loader.tsx'

interface EditAdoptionRequestFormProps {
    adoptionRequestId: string
    defaultValues: AdoptionRequestInput
}

const EditAdoptionRequestForm = ({
    adoptionRequestId,
    defaultValues,
}: EditAdoptionRequestFormProps) => {
    const queryClient = useQueryClient()
    const { closeModal } = useModal()
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<AdoptionRequestInput>({
        resolver: zodResolver(adoptionRequestSchema),
        defaultValues,
    })

    const { mutate, isPending, error } = useMutation({
        mutationFn: (values: AdoptionRequestInput) =>
            apiPatch(`/adoptionRequests/me/${adoptionRequestId}`, values),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['adoptionRequests', 'me'],
            })
            queryClient.invalidateQueries({
                queryKey: ['admin', 'adoptionRequests'],
            })
            closeModal()
        },
    })

    return (
        <form
            onSubmit={handleSubmit((values) => mutate(values))}
            noValidate
            className="flex flex-col gap-4"
        >
            <FormField label="First name" error={errors.userFirstName?.message}>
                <input
                    type="text"
                    autoComplete="given-name"
                    aria-invalid={!!errors.userFirstName}
                    className={inputClassName}
                    {...register('userFirstName')}
                />
            </FormField>
            <FormField label="Last name" error={errors.userLastName?.message}>
                <input
                    type="text"
                    autoComplete="family-name"
                    aria-invalid={!!errors.userLastName}
                    className={inputClassName}
                    {...register('userLastName')}
                />
            </FormField>
            <FormField label="Email" error={errors.userEmail?.message}>
                <input
                    type="email"
                    autoComplete="email"
                    aria-invalid={!!errors.userEmail}
                    className={inputClassName}
                    {...register('userEmail')}
                />
            </FormField>
            <FormField label="Phone" error={errors.userPhone?.message}>
                <input
                    type="tel"
                    autoComplete="tel"
                    aria-invalid={!!errors.userPhone}
                    className={inputClassName}
                    {...register('userPhone')}
                />
            </FormField>
            <FormField label="Home address" error={errors.userAddress?.message}>
                <input
                    type="text"
                    autoComplete="street-address"
                    aria-invalid={!!errors.userAddress}
                    className={inputClassName}
                    {...register('userAddress')}
                />
            </FormField>
            <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" {...register('hasOtherPets')} />I have
                other pets
            </label>
            <FormField label="Message" error={errors.message?.message}>
                <textarea
                    rows={5}
                    placeholder="Tell us a little about yourself and why you want to adopt"
                    aria-invalid={!!errors.message}
                    className={inputClassName}
                    {...register('message')}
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
            {error && (
                <p role="alert" className="text-sm">
                    {error.message}
                </p>
            )}
        </form>
    )
}

export default EditAdoptionRequestForm
