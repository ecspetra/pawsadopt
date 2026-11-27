import { useMemo, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    type EditProfileInput,
    editProfileSchema,
    isSameEmail,
} from '../../lib/validation.ts'
import type { AuthUser } from '../../lib/types.ts'
import { useUpdateProfile } from '../../api/auth.ts'
import { useModal } from '../../lib/modal.ts'
import { setServerErrors } from '../../lib/formErrors.ts'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import FormActions from '../../components/form/FormActions.tsx'
import Button from '../../components/ui/Button.tsx'

/** Accounts created with Google have no password, so the emailed link alone confirms the change */
const createSchema = ({ email: currentEmail, hasPassword }: AuthUser) =>
    editProfileSchema.refine(
        ({ email, currentPassword }) =>
            !hasPassword ||
            isSameEmail(email, currentEmail) ||
            currentPassword !== '',
        {
            path: ['currentPassword'],
            message: 'Enter your current password to change your email',
        },
    )

const CheckInbox = ({ email }: { email: string }) => {
    const { closeModal } = useModal()

    return (
        <div role="status" className="flex flex-col gap-4">
            <p>
                Check your new inbox. We sent a confirmation link to{' '}
                <strong className="break-all">{email}</strong>.
            </p>
            <p className="text-sm text-neutral-500">
                Your email changes once you open the link. It expires in 24
                hours. Until then, keep signing in with your current email.
            </p>
            <FormActions>
                <Button onClick={closeModal}>Done</Button>
            </FormActions>
        </div>
    )
}

const EditProfileForm = ({ user }: { user: AuthUser }) => {
    const { closeModal } = useModal()
    const { mutate, isPending } = useUpdateProfile()
    const [pendingEmail, setPendingEmail] = useState<string>()
    const schema = useMemo(() => createSchema(user), [user])
    const {
        register,
        handleSubmit,
        setError,
        control,
        formState: { errors, isDirty },
    } = useForm<EditProfileInput>({
        resolver: zodResolver(schema),
        defaultValues: {
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            currentPassword: '',
        },
    })
    const email = useWatch({ control, name: 'email' })
    const isChangingEmail = !isSameEmail(email, user.email)

    const onSubmit = (values: EditProfileInput) =>
        mutate(
            { values, currentEmail: user.email },
            {
                onError: (error) =>
                    setServerErrors(error, setError, editProfileSchema),
                onSuccess: (result) =>
                    result.pendingEmail
                        ? setPendingEmail(result.pendingEmail)
                        : closeModal(),
            },
        )

    if (pendingEmail) return <CheckInbox email={pendingEmail} />

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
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
            {isChangingEmail && (
                <p className="-mt-2 text-sm text-neutral-500">
                    We&rsquo;ll send a link to the new address. Your email
                    changes once you confirm it.
                </p>
            )}
            {isChangingEmail && user.hasPassword && (
                <TextField
                    type="password"
                    label="Current password"
                    autoComplete="current-password"
                    error={errors.currentPassword?.message}
                    {...register('currentPassword')}
                />
            )}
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
