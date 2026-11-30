import { useMemo, useState } from 'react'
import { useWatch } from 'react-hook-form'
import { editProfileSchema, isSameEmail } from '../../lib/validation.ts'
import type { AuthUser } from '../../lib/types.ts'
import { useUpdateProfile } from '../../api/auth.ts'
import { useModal } from '../../lib/modal.ts'
import { useZodForm } from '../../hooks/useZodForm.ts'
import Form from '../../components/form/Form.tsx'
import TextField from '../../components/form/TextField.tsx'
import FormError from '../../components/form/FormError.tsx'
import FormActions from '../../components/form/FormActions.tsx'
import Button from '../../components/ui/Button.tsx'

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
    const { field, handleSubmit, setServerError, control, formState } =
        useZodForm(schema, {
            defaultValues: {
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                currentPassword: '',
            },
        })
    const email = useWatch({ control, name: 'email' })
    const isChangingEmail = !isSameEmail(email, user.email)

    const onSubmit = handleSubmit((values) =>
        mutate(
            { values, currentEmail: user.email },
            {
                onError: setServerError,
                onSuccess: (result) =>
                    result.pendingEmail
                        ? setPendingEmail(result.pendingEmail)
                        : closeModal(),
            },
        ),
    )

    if (pendingEmail) return <CheckInbox email={pendingEmail} />

    return (
        <Form onSubmit={onSubmit}>
            <TextField
                label="First name"
                autoComplete="given-name"
                {...field('firstName')}
            />
            <TextField
                label="Last name"
                autoComplete="family-name"
                {...field('lastName')}
            />
            <TextField
                type="email"
                label="Email"
                autoComplete="email"
                {...field('email')}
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
                    {...field('currentPassword')}
                />
            )}
            <FormError errors={formState.errors} />
            <FormActions onCancel={closeModal}>
                <Button
                    type="submit"
                    isLoading={isPending}
                    isDisabled={!formState.isDirty}
                >
                    Save changes
                </Button>
            </FormActions>
        </Form>
    )
}

export default EditProfileForm
