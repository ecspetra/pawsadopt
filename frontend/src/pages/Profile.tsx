import { useState } from 'react'
import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
    faEnvelope,
    faPenToSquare,
    faUser,
} from '@fortawesome/free-regular-svg-icons'
import {
    useCurrentUser,
    useLogout,
    useRefreshCurrentUser,
} from '../lib/auth.ts'
import type { AuthUser, UploadImageResponse } from '../lib/types.ts'
import { currentUserAdoptionRequestsQueryOptions } from '../lib/queries/userProfileQueries.ts'
import AdoptionRequestsCollection from '../components/AdoptionRequestsCollection.tsx'
import Pagination from '../components/Elements/Pagination.tsx'
import Title from '../components/Elements/Title.tsx'
import Button from '../components/Elements/Button.tsx'
import EditProfileForm from '../components/EditProfileForm.tsx'
import ChangePasswordForm from '../components/ChangePasswordForm.tsx'
import { useModal } from '../lib/modal.ts'
import DeleteAccountForm from '../components/DeleteAccountForm.tsx'
import { apiPatch, apiPostForm } from '../lib/api.ts'
import { FormError } from '../components/Elements/FormField.tsx'

const formatMemberSince = (date: string) =>
    new Date(date).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
    })

interface ProfileStatProps {
    label: string
    value: number | undefined
}

const ProfileStat = ({ label, value }: ProfileStatProps) => (
    <div className="flex flex-1 flex-col items-center gap-1">
        <dt className="text-sm font-medium uppercase tracking-wide text-blue">
            {label}
        </dt>
        <dd className="text-3xl font-semibold">{value ?? '—'}</dd>
    </div>
)

interface ProfileSummaryProps {
    user: AuthUser
    requestsCount: number | undefined
    adoptionsCount: number | undefined
}

const ProfileSummary = ({
    user,
    requestsCount,
    adoptionsCount,
}: ProfileSummaryProps) => {
    const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`

    const { openModal } = useModal()
    const { mutate: logout } = useLogout()
    const refreshCurrentUser = useRefreshCurrentUser()

    const { mutate, isPending, error } = useMutation({
        mutationFn: async (file: File) => {
            const formData = new FormData()

            formData.append('imgSrc', file)

            const res = await apiPostForm<UploadImageResponse>(
                '/uploads',
                formData,
            )

            await apiPatch('/auth/me/profileImage', { imgSrc: res.data.imgSrc })
        },
        onSuccess: refreshCurrentUser,
    })

    const openChangePasswordModal = () =>
        openModal({ title: 'Change password', content: <ChangePasswordForm /> })

    const openDeleteAccountModal = () =>
        openModal({ title: 'Delete Account', content: <DeleteAccountForm /> })

    return (
        <div
            aria-label="Profile summary"
            className="flex flex-col items-center justify-center text-center w-full"
        >
            <div className="flex flex-col gap-6 items-center justify-center text-center w-full rounded-3xl border border-neutral-200 bg-white p-8 mb-6">
                <span
                    aria-hidden="true"
                    className="flex size-32 items-center justify-center rounded-full bg-primary-light text-4xl font-medium tracking-wide"
                >
                    {user.imgSrc ? (
                        <img src={user.imgSrc} alt={initials.toUpperCase()} />
                    ) : (
                        initials.toUpperCase()
                    )}
                </span>
                <label
                    htmlFor="userProfileImageUpload"
                    className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-neutral-200"
                >
                    <FontAwesomeIcon icon={faPenToSquare} />
                    <span className="sr-only">Change photo</span>
                </label>
                <input
                    type="file"
                    id="userProfileImageUpload"
                    accept="image/*"
                    disabled={isPending}
                    className="sr-only size-10 bg-neutral-200 rounded-full cursor-pointer object-cover"
                    onChange={(event) => {
                        const file = event.target.files?.[0]
                        if (file) mutate(file)
                        event.target.value = ''
                    }}
                />
                <FormError message={error?.message} />
                <div>
                    <Title titleVariant="h2">
                        {user.firstName} {user.lastName}
                    </Title>
                    {user.createdAt && (
                        <p className="mt-1 text-neutral-500">
                            Member since {formatMemberSince(user.createdAt)}
                        </p>
                    )}
                </div>
                <div className="flex w-full divide-x divide-neutral-200 border-t border-neutral-200 pt-6">
                    <ProfileStat label="Requests" value={requestsCount} />
                    <ProfileStat label="Adoptions" value={adoptionsCount} />
                </div>
                <div className="flex flex-col gap-2 w-full">
                    <Button
                        variant="secondary"
                        onClick={openChangePasswordModal}
                    >
                        Change Password
                    </Button>
                    <Button
                        variant="secondary"
                        onClick={openDeleteAccountModal}
                    >
                        Delete Account
                    </Button>
                    <Button variant="secondary" onClick={() => logout()}>
                        Logout
                    </Button>
                </div>
            </div>
        </div>
    )
}

interface InfoFieldProps {
    label: string
    icon: IconDefinition
    value: string
}

const InfoField = ({ label, icon, value }: InfoFieldProps) => (
    <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">{label}</span>
        <span className="flex items-center justify-start gap-3">
            <FontAwesomeIcon icon={icon} className="text-neutral-500" />
            <span className="truncate">{value}</span>
        </span>
    </div>
)

const PersonalInformation = ({ user }: { user: AuthUser }) => {
    const { openModal } = useModal()

    const openEditModal = () =>
        openModal({
            title: 'Edit personal information',
            content: (
                <EditProfileForm
                    defaultValues={{
                        firstName: user.firstName,
                        lastName: user.lastName,
                        email: user.email,
                    }}
                />
            ),
        })

    return (
        <div
            aria-labelledby="personal-info-title"
            className="rounded-3xl border border-neutral-200 bg-white p-8 mb-12"
        >
            <div className="flex justify-between items-center">
                <div>
                    <Title titleVariant="h2" id="personal-info-title">
                        Personal Information
                    </Title>
                    <p className="mt-1 text-neutral-500">
                        Your contact details and basic information.
                    </p>
                </div>
                <Button
                    variant="secondary"
                    icon={faPenToSquare}
                    onClick={openEditModal}
                >
                    Edit
                </Button>
            </div>
            <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <InfoField
                    label="Full name"
                    icon={faUser}
                    value={`${user.firstName} ${user.lastName}`}
                />
                <InfoField
                    label="Email address"
                    icon={faEnvelope}
                    value={user.email}
                />
            </dl>
        </div>
    )
}

const Profile = () => {
    const { data: currentUser } = useCurrentUser()
    const [page, setPage] = useState(1)
    const { data, isPending, error, isPlaceholderData } = useQuery({
        ...currentUserAdoptionRequestsQueryOptions(undefined, page),
        placeholderData: keepPreviousData,
    })
    const { data: approvedData } = useQuery(
        currentUserAdoptionRequestsQueryOptions('Approved'),
    )

    if (!currentUser) return null

    const totalPages = data?.pagination.totalPages ?? 0

    return (
        <div>
            <div className="mb-12">
                <Title titleVariant="h1">Profile</Title>
                <p className="mt-2 text-lg text-neutral-500">
                    Manage your personal information and track your adoption
                    journey.
                </p>
            </div>
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_2fr]">
                <ProfileSummary
                    user={currentUser}
                    requestsCount={data?.pagination.total}
                    adoptionsCount={approvedData?.pagination.total}
                />
                <div>
                    <PersonalInformation user={currentUser} />
                    <div aria-labelledby="adoption-requests-title">
                        <Title
                            titleVariant="h2"
                            id="adoption-requests-title"
                            classNames="mb-6"
                        >
                            My Adoption Requests
                        </Title>
                        <AdoptionRequestsCollection
                            adoptionRequests={data?.adoptionRequests}
                            isPending={isPending}
                            error={error}
                            emptyMessage="You haven't sent any adoption requests yet."
                        />
                        {totalPages > 1 && (
                            <Pagination
                                page={page}
                                totalPages={totalPages}
                                onChange={setPage}
                                isNextDisabled={isPlaceholderData}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile
