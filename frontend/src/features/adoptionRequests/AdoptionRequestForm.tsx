import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import {
    type AdoptionRequestInput,
    adoptionRequestSchema,
} from '../../lib/validation.ts'
import { setServerErrors } from '../../lib/formErrors.ts'
import TextField from '../../components/form/TextField.tsx'
import TextAreaField from '../../components/form/TextAreaField.tsx'
import CheckboxField from '../../components/form/CheckboxField.tsx'
import FormError from '../../components/form/FormError.tsx'
import FormActions from '../../components/form/FormActions.tsx'
import Button from '../../components/ui/Button.tsx'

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

    return (
        <form
            onSubmit={handleSubmit((values) => mutate(values))}
            noValidate
            className="flex flex-col gap-4"
        >
            <TextField
                label="First name"
                autoComplete="given-name"
                error={errors.userFirstName?.message}
                {...register('userFirstName')}
            />
            <TextField
                label="Last name"
                autoComplete="family-name"
                error={errors.userLastName?.message}
                {...register('userLastName')}
            />
            <TextField
                type="email"
                label="Email"
                autoComplete="email"
                error={errors.userEmail?.message}
                {...register('userEmail')}
            />
            <TextField
                type="tel"
                label="Phone"
                autoComplete="tel"
                error={errors.userPhone?.message}
                {...register('userPhone')}
            />
            <TextField
                label="Home address"
                autoComplete="street-address"
                error={errors.userAddress?.message}
                {...register('userAddress')}
            />
            <CheckboxField
                label="I have other pets"
                error={errors.hasOtherPets?.message}
                {...register('hasOtherPets')}
            />
            <TextAreaField
                label="Message"
                placeholder="Tell us a little about yourself and why you want to adopt"
                error={errors.message?.message}
                {...register('message')}
            />
            {onCancel ? (
                <FormActions onCancel={onCancel}>
                    <Button type="submit" isLoading={isPending}>
                        {submitLabel}
                    </Button>
                </FormActions>
            ) : (
                <Button type="submit" isLoading={isPending} classNames="w-full">
                    {submitLabel}
                </Button>
            )}
            <FormError errors={errors} />
        </form>
    )
}

export default AdoptionRequestForm
