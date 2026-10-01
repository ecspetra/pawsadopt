import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import {
    type EditProfileInput,
    editProfileSchema,
} from '../../lib/validation.ts'
import { apiPatch } from '../../lib/api.ts'
import { useRefreshCurrentUser } from '../../lib/auth.ts'
import { useModal } from '../../lib/modal.ts'
import { setServerErrors } from '../../lib/formErrors.ts'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import FormActions from '../../components/form/FormActions.tsx'
import Button from '../../components/ui/Button.tsx'

const fields = Object.keys(editProfileSchema.shape)

const EditProfileForm = ({
    defaultValues,
}: {
    defaultValues: EditProfileInput
}) => {
    const { closeModal } = useModal()
    const refreshCurrentUser = useRefreshCurrentUser()
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isDirty },
    } = useForm<EditProfileInput>({
        resolver: zodResolver(editProfileSchema),
        defaultValues,
    })

    const { mutate, isPending } = useMutation({
        mutationFn: (values: EditProfileInput) => apiPatch('/auth/me', values),
        onError: (error) => setServerErrors(error, setError, fields),
        onSuccess: () => {
            refreshCurrentUser()
            closeModal()
        },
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
                error={errors.firstName?.message}
                {...register('firstName')}
            />
            <TextField
                label="Last name"
                autoComplete="family-name"
                error={errors.lastName?.message}
                {...register('lastName')}
            />
            <TextField
                type="email"
                label="Email"
                autoComplete="email"
                error={errors.email?.message}
                {...register('email')}
            />
            <FormError errors={errors} />
            <FormActions onCancel={closeModal}>
                <Button
                    type="submit"
                    isLoading={isPending}
                    isDisabled={!isDirty}
                >
                    Save changes
                </Button>
            </FormActions>
        </form>
    )
}

export default EditProfileForm
