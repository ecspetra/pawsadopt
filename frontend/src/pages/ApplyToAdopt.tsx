import { Link, useNavigate } from 'react-router'
import { faHandsClapping } from '@fortawesome/free-solid-svg-icons'
import { apiPost } from '../lib/api.ts'
import type { ActionStatusState } from '../lib/actionStatus.ts'
import { isNotFoundError } from '../lib/isNotFound.ts'
import type { AdoptionRequestInput } from '../lib/validation.ts'
import Title from '../components/ui/Title.tsx'
import Loader from '../components/ui/Loader.tsx'
import NotFound from '../components/ui/NotFound.tsx'
import AnimalSummary from '../features/animals/AnimalSummary.tsx'
import { useAnimal } from '../features/animals/useAnimal.ts'
import { useInvalidateAdoptionRequests } from '../lib/adoptionRequests.ts'
import AdoptionRequestForm from '../features/adoptionRequests/AdoptionRequestForm.tsx'

const successState: ActionStatusState = {
    status: 'success',
    icon: faHandsClapping,
    title: 'Application sent',
    description: 'We’ll review your application and get back to you soon.',
    action: { label: 'Back to animals', to: '/animals' },
}

const ApplyToAdopt = () => {
    const invalidateAdoptionRequests = useInvalidateAdoptionRequests()
    const { data: animal, isPending, error } = useAnimal()
    const navigate = useNavigate()

    if (isPending) return <Loader variant="block" />

    if (isNotFoundError(error)) {
        return (
            <NotFound
                title="Animal not found"
                description="You can’t apply for this animal: it may have already found a home or been removed from the shelter."
                action={{ label: 'Browse animals', to: '/animals' }}
            />
        )
    }

    if (error) return <p role="alert">Could not load this animal.</p>

    const sendApplication = (values: AdoptionRequestInput) =>
        apiPost(`/animals/${animal.id}/adoptionRequests`, values)

    const handleSuccess = () => {
        navigate('/action-status', {
            replace: true,
            state: successState,
        })
        invalidateAdoptionRequests()
    }

    return (
        <div className="mx-auto w-full max-w-xl">
            <Link
                to={`/animals/${animal.id}`}
                className="mb-12 inline-block text-sm font-medium"
            >
                ← Back to animal
            </Link>
            <Title titleVariant="h1" classNames="mb-6">
                Apply to adopt{' '}
                <span className="text-primary">{animal.name}</span>
            </Title>
            <AnimalSummary animal={animal} />
            <AdoptionRequestForm
                submitLabel="Send application"
                mutationFn={sendApplication}
                onSuccess={handleSuccess}
            />
        </div>
    )
}

export default ApplyToAdopt
