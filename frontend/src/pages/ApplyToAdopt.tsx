import { Link, useNavigate } from 'react-router'
import { useCreateAdoptionRequest } from '../api/adoptionRequests.ts'
import { ACTION_STATUS_PATH, actionStatusState } from '../lib/actionStatus.ts'
import type { AnimalWithUserState } from '../lib/types.ts'
import Title from '../components/ui/Title.tsx'
import StatusScreen from '../components/ui/StatusScreen.tsx'
import AnimalLoader from '../features/animals/AnimalLoader.tsx'
import AnimalSummary from '../features/animals/AnimalSummary.tsx'
import AdoptionRequestForm from '../features/adoptionRequests/AdoptionRequestForm.tsx'

const AdoptionApplication = ({ animal }: { animal: AnimalWithUserState }) => {
    const mutation = useCreateAdoptionRequest(animal.id)
    const navigate = useNavigate()

    // The API accepts one application per animal and user
    if (animal.isInAdoptionListForCurrentUser) {
        return (
            <StatusScreen
                title="Already applied"
                description={`You have already applied to adopt ${animal.name}. You can follow your application on your profile.`}
                action={{ label: 'View my applications', to: '/profile' }}
            />
        )
    }

    const handleSuccess = () =>
        navigate(ACTION_STATUS_PATH, {
            replace: true,
            state: actionStatusState('adoptionRequestSent'),
        })

    return (
        <div className="mx-auto w-full max-w-xl">
            <Link
                to={`/animals/${animal.id}`}
                className="mb-12 inline-block text-sm font-medium"
            >
                ← Back to animal
            </Link>
            <Title titleVariant="h1" className="mb-6">
                Apply to adopt{' '}
                <span className="text-primary">{animal.name}</span>
            </Title>
            <AnimalSummary animal={animal} />
            <AdoptionRequestForm
                mutation={mutation}
                submitLabel="Send application"
                onSuccess={handleSuccess}
            />
        </div>
    )
}

const ApplyToAdopt = () => (
    <AnimalLoader notFoundDescription="You can’t apply for this animal: it may have already found a home or been removed from the shelter.">
        {(animal) => <AdoptionApplication animal={animal} />}
    </AnimalLoader>
)

export default ApplyToAdopt
