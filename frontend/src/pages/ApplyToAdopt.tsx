import type { FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import Button from '../components/Elements/Button.tsx'
import Title from '../components/Elements/Title.tsx'
import { apiPost } from '../lib/api.ts'
import type { ActionStatusState } from '../lib/actionStatus.ts'

const inputClassName =
    'rounded-md border border-neutral-300 px-3 py-2 text-sm bg-white'

const ApplyToAdopt = () => {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()

    const { mutate, isPending, error } = useMutation({
        mutationFn: (body: {
            userFirstName: string
            userLastName: string
            userEmail: string
            userPhone: string
            userAddress: string
            hasOtherPets: boolean
            message: string
        }) => apiPost(`/animals/${id}/adoptionRequests`, body),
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

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        mutate({
            userFirstName: String(formData.get('userFirstName')).trim(),
            userLastName: String(formData.get('userLastName')).trim(),
            userEmail: String(formData.get('userEmail')).trim(),
            userPhone: String(formData.get('userPhone')).trim(),
            userAddress: String(formData.get('userAddress')).trim(),
            hasOtherPets: formData.get('hasOtherPets') === 'on',
            message: String(formData.get('message')).trim(),
        })
    }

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
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1 text-sm text-neutral-700">
                    First Name
                    <input
                        type="text"
                        name="firstName"
                        required
                        className={inputClassName}
                    />
                </label>
                <label className="flex flex-col gap-1 text-sm text-neutral-700">
                    Last Name
                    <input
                        type="text"
                        name="lastName"
                        required
                        className={inputClassName}
                    />
                </label>
                <label className="flex flex-col gap-1 text-sm text-neutral-700">
                    Email
                    <input
                        type="email"
                        name="email"
                        required
                        className={inputClassName}
                    />
                </label>
                <label className="flex flex-col gap-1 text-sm text-neutral-700">
                    Phone
                    <input
                        type="tel"
                        name="userPhone"
                        autoComplete="tel"
                        required
                        className={inputClassName}
                    />
                </label>
                <label className="flex flex-col gap-1 text-sm text-neutral-700">
                    Home Address
                    <input
                        type="text"
                        name="userAddress"
                        required
                        className={inputClassName}
                    />
                </label>
                <label className="flex items-center gap-2 text-sm text-neutral-700">
                    <input type="checkbox" name="hasOtherPets" />I have other
                    pets
                </label>
                <label className="flex flex-col gap-1 text-sm text-neutral-700">
                    Message
                    <textarea
                        name="message"
                        rows={5}
                        required
                        placeholder="Tell us a little about yourself and why you want to adopt"
                        className={inputClassName}
                    />
                </label>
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
