import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { UseMutationResult } from '@tanstack/react-query'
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

type AdoptionRequestMutation = Pick<
    UseMutationResult<unknown, Error, AdoptionRequestInput>,
    'mutate' | 'isPending'
>

interface AdoptionRequestFormProps {
    /** Create or update: the form only collects and validates the values */
    mutation: AdoptionRequestMutation
    defaultValues?: Partial<AdoptionRequestInput>
    submitLabel: string
    onSuccess: () => void
    onCancel?: () => void
}

const EMPTY_REQUEST: Partial<AdoptionRequestInput> = { hasOtherPets: false }

const AdoptionRequestForm = ({
    mutation: { mutate, isPending },
    defaultValues = EMPTY_REQUEST,
    submitLabel,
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

    const onSubmit = (values: AdoptionRequestInput) =>
        mutate(values, {
            onError: (error) =>
                setServerErrors(error, setError, adoptionRequestSchema),
            onSuccess,
        })

    const submitButton = (
        <Button
            type="submit"
            isLoading={isPending}
            className={onCancel ? undefined : 'w-full'}
        >
            {submitLabel}
        </Button>
    )

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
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
                <FormActions onCancel={onCancel}>{submitButton}</FormActions>
            ) : (
                submitButton
            )}
            <FormError errors={errors} />
        </form>
    )
}

export default AdoptionRequestForm
