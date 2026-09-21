import { Link, useNavigate, useParams } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    adoptionRequestSchema,
    type AdoptionRequestInput,
} from '@cat-shelter/shared'
import Button from '../components/Elements/Button.tsx'
import Title from '../components/Elements/Title.tsx'
import FormField, { inputClassName } from '../components/Elements/FormField.tsx'
import { apiPost } from '../lib/api.ts'
import type { ActionStatusState } from '../lib/actionStatus.ts'

const ApplyToAdopt = () => {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<AdoptionRequestInput>({
        resolver: zodResolver(adoptionRequestSchema),
        defaultValues: { hasOtherPets: false },
    })

    const { mutate, isPending, error } = useMutation({
        mutationFn: (body: AdoptionRequestInput) =>
            apiPost(`/animals/${id}/adoptionRequests`, body),
        onSuccess: () =>
            navigate('/action-status', {
                replace: true,
                state: {
                    status: 'success',
                    title: 'Application sent',
                    description: 'We will review it and contact you soon.',
                    action: { label: 'Back to animals', to: '/animals' },
                } satisfies ActionStatusState,
            }),
    })

    return (
        <div className="mx-auto max-w-xl">
            <Link
                to={`/animals/${id}`}
                className="mb-4 inline-block text-sm font-medium text-neutral-500 hover:text-neutral-700"
            >
                ← Back to animal
            </Link>
            <Title titleVariant="h1" className="mb-6">
                Apply to adopt
            </Title>
            <form
                onSubmit={handleSubmit((values) => mutate(values))}
                noValidate
                className="flex flex-col gap-4"
            >
                <FormField
                    label="First name"
                    error={errors.userFirstName?.message}
                >
                    <input
                        type="text"
                        autoComplete="given-name"
                        aria-invalid={!!errors.userFirstName}
                        className={inputClassName}
                        {...register('userFirstName')}
                    />
                </FormField>
                <FormField
                    label="Last name"
                    error={errors.userLastName?.message}
                >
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
                <FormField
                    label="Home address"
                    error={errors.userAddress?.message}
                >
                    <input
                        type="text"
                        autoComplete="street-address"
                        aria-invalid={!!errors.userAddress}
                        className={inputClassName}
                        {...register('userAddress')}
                    />
                </FormField>
                <label className="flex items-center gap-2 text-sm text-neutral-700">
                    <input type="checkbox" {...register('hasOtherPets')} />I
                    have other pets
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
                <Button
                    type="submit"
                    disabled={isPending}
                    className="self-start"
                >
                    {isPending ? 'Sending…' : 'Send application'}
                </Button>
                {error && (
                    <p role="alert" className="text-sm text-red-600">
                        {error.message}
                    </p>
                )}
            </form>
        </div>
    )
}

export default ApplyToAdopt
