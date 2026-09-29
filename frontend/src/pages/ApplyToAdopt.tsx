import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import Title from '../components/Elements/Title.tsx'
import AdoptionRequestForm from '../components/AdoptionRequestForm.tsx'
import { apiPost } from '../lib/api.ts'
import type { ActionStatusState } from '../lib/actionStatus.ts'
import Loader from '../components/Elements/Loader.tsx'
import NotFound from '../components/NotFound.tsx'
import { isNotFoundError } from '../lib/isNotFound.ts'
import { animalPageQueryOptions } from '../lib/queries/animalQueries.ts'
import { formatAge } from '../lib/formatAge.ts'
import { faHouse } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHandsClapping } from '@fortawesome/free-solid-svg-icons'

const ApplyToAdopt = () => {
    const { id } = useParams() as { id: string }
    const {
        data: animal,
        isPending: isAnimalPending,
        error: animalError,
    } = useQuery(animalPageQueryOptions(id))
    const navigate = useNavigate()

    const handleSuccess = () =>
        navigate('/action-status', {
            replace: true,
            state: {
                status: 'success',
                icon: faHandsClapping,
                title: 'Application sent',
                description:
                    'We’ll review your application and get back to you soon.',
                action: { label: 'Back to animals', to: '/animals' },
            } satisfies ActionStatusState,
        })

    if (isAnimalPending) return <Loader variant="block" />
    if (isNotFoundError(animalError)) {
        return (
            <NotFound
                title="Animal not found"
                description="You can’t apply for this animal: it may have already found a home or been removed from the shelter."
                action={{ label: 'Browse animals', to: '/animals' }}
            />
        )
    }
    if (animalError) return <p role="alert">Could not load this animal.</p>

    return (
        <div className="mx-auto max-w-xl w-full">
            <Link
                to={`/animals/${id}`}
                className="mb-12 inline-block text-sm font-medium"
            >
                ← Back to animal
            </Link>
            <Title titleVariant="h1" classNames="mb-6">
                Apply to adopt&nbsp;
                <span className="text-primary">{animal.name}</span>
            </Title>
            <div className="flex items-center justify-start p-4 bg-adopt-gradient animated-border rounded-3xl gap-4 mb-4">
                <img
                    src={animal.imgSrc}
                    alt={animal.name}
                    className="size-22 flex-none rounded-2xl object-cover"
                />
                <div>
                    <Title titleVariant="h3" classNames="mb-1">
                        {animal.name}
                    </Title>
                    <ul className="flex flex-wrap items-center gap-2 text-sm font-normal text-neutral-600 mb-3 [&>li+li]:before:mr-2 [&>li+li]:before:content-['·']">
                        <li>{animal.type}</li>
                        <li>{animal.sex}</li>
                        <li>{formatAge(animal.dateOfBirth)}</li>
                    </ul>
                    <p className="flex items-center gap-1 text-sm text-neutral-500">
                        <FontAwesomeIcon icon={faHouse} className="text-xs" />
                        <span className="truncate">{animal.location}</span>
                    </p>
                </div>
            </div>
            <AdoptionRequestForm
                submitLabel="Send application"
                mutationFn={(values) =>
                    apiPost(`/animals/${id}/adoptionRequests`, values)
                }
                onSuccess={handleSuccess}
            />
        </div>
    )
}

export default ApplyToAdopt
