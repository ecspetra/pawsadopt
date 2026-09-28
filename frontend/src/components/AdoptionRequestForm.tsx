import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import {
    type AdoptionRequestInput,
    adoptionRequestSchema,
} from '../lib/validation.ts'
import { setServerErrors } from '../lib/formErrors.ts'
import Button from './Elements/Button.tsx'
import FormField, {
    CheckboxField,
    FormError,
    inputClassName,
} from './Elements/FormField.tsx'
import Loader from './Elements/Loader.tsx'

const fields = Object.keys(adoptionRequestSchema.shape)

interface AdoptionRequestFormProps {
    defaultValues?: Partial<AdoptionRequestInput>
    submitLabel: string
    // Where to send the values: POST for a new request, PATCH for an edit
    mutationFn: (values: AdoptionRequestInput) => Promise<unknown>
    onSuccess: () => void
    // When passed, a Cancel button appears next to submit (used in the modal)
    onCancel?: () => void
}

// Fields, validation and server errors for an adoption request.
// The mutation lives here because showing server errors under fields needs this form's setError
const AdoptionRequestForm = ({
    defaultValues = { hasOtherPets: false },
    submitLabel,
    mutationFn,
    onSuccess,
    onCancel,
}: AdoptionRequestFormProps) => {
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<AdoptionRequestInput>({
        resolver: zodResolver(adoptionRequestSchema),
        defaultValues,
    })

    const { mutate, isPending } = useMutation({
        mutationFn,
        onError: (error) => setServerErrors(error, setError, fields),
        onSuccess,
    })

    const submitButton = (
        <Button
            type="submit"
            isDisabled={isPending}
            classNames={onCancel ? undefined : 'w-full'}
        >
            {isPending ? <Loader /> : submitLabel}
        </Button>
    )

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
            <CheckboxField
                label="I have other pets"
                error={errors.hasOtherPets?.message}
            >
                <input
                    type="checkbox"
                    aria-invalid={!!errors.hasOtherPets}
                    {...register('hasOtherPets')}
                />
            </CheckboxField>
            <FormField label="Message" error={errors.message?.message}>
                <textarea
                    rows={5}
                    placeholder="Tell us a little about yourself and why you want to adopt"
                    aria-invalid={!!errors.message}
                    className={`${inputClassName} h-[150px] resize-none`}
                    {...register('message')}
                />
            </FormField>
            {onCancel ? (
                <div className="flex justify-end gap-3">
                    <Button variant="secondary" onClick={onCancel}>
                        Cancel
                    </Button>
                    {submitButton}
                </div>
            ) : (
                submitButton
            )}
            <FormError errors={errors} />
        </form>
    )
}

export default AdoptionRequestForm
