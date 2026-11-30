import type { UseMutationResult } from '@tanstack/react-query'
import {
    type AdoptionRequestInput,
    adoptionRequestSchema,
} from '../../lib/validation.ts'
import { useZodForm } from '../../hooks/useZodForm.ts'
import Form from '../../components/form/Form.tsx'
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
    const { field, handleSubmit, setServerError, formState } = useZodForm(
        adoptionRequestSchema,
        { defaultValues },
    )

    const onSubmit = handleSubmit((values) =>
        mutate(values, { onError: setServerError, onSuccess }),
    )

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
        <Form onSubmit={onSubmit}>
            <TextField
                label="First name"
                autoComplete="given-name"
                {...field('userFirstName')}
            />
            <TextField
                label="Last name"
                autoComplete="family-name"
                {...field('userLastName')}
            />
            <TextField
                type="email"
                label="Email"
                autoComplete="email"
                {...field('userEmail')}
            />
            <TextField
                type="tel"
                label="Phone"
                autoComplete="tel"
                {...field('userPhone')}
            />
            <TextField
                label="Home address"
                autoComplete="street-address"
                {...field('userAddress')}
            />
            <CheckboxField
                label="I have other pets"
                {...field('hasOtherPets')}
            />
            <TextAreaField
                label="Message"
                placeholder="Tell us a little about yourself and why you want to adopt"
                {...field('message')}
            />
            {onCancel ? (
                <FormActions onCancel={onCancel}>{submitButton}</FormActions>
            ) : (
                submitButton
            )}
            <FormError errors={formState.errors} />
        </Form>
    )
}

export default AdoptionRequestForm
