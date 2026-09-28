import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { type EditProfileInput, editProfileSchema } from '../lib/validation.ts'
import { useModal } from '../lib/modal.ts'
import { setServerErrors } from '../lib/formErrors.ts'
import Button from './Elements/Button.tsx'
import FormField, { FormError, inputClassName } from './Elements/FormField.tsx'
import Loader from './Elements/Loader.tsx'
import { currentUserQueryOptions } from '../lib/queries/authQueries.ts'
import { apiPatch } from '../lib/api.ts'

const fields = Object.keys(editProfileSchema.shape)

interface EditProfileFormProps {
    defaultValues: EditProfileInput
}

const EditProfileForm = ({ defaultValues }: EditProfileFormProps) => {
    const { closeModal } = useModal()
    const queryClient = useQueryClient()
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
        mutationFn: async (values: EditProfileInput) => {
            apiPatch('/auth/me', values)
        },
        onError: (error) => setServerErrors(error, setError, fields),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: currentUserQueryOptions.queryKey,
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
            <FormField label="First name" error={errors.firstName?.message}>
                <input
                    type="text"
                    autoComplete="given-name"
                    aria-invalid={!!errors.firstName}
                    className={inputClassName}
                    {...register('firstName')}
                />
            </FormField>
            <FormField label="Last name" error={errors.lastName?.message}>
                <input
                    type="text"
                    autoComplete="family-name"
                    aria-invalid={!!errors.lastName}
                    className={inputClassName}
                    {...register('lastName')}
                />
            </FormField>
            <FormField label="Email" error={errors.email?.message}>
                <input
                    type="email"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    className={inputClassName}
                    {...register('email')}
                />
            </FormField>
            <FormError errors={errors} />
            <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={closeModal}>
                    Cancel
                </Button>
                <Button type="submit" isDisabled={isPending || !isDirty}>
                    {isPending ? <Loader /> : 'Save changes'}
                </Button>
            </div>
        </form>
    )
}

export default EditProfileForm
