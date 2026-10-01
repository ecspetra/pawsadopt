import { isNotFoundError } from '../lib/isNotFound.ts'
import Loader from '../components/ui/Loader.tsx'
import NotFound from '../components/ui/NotFound.tsx'
import AnimalDetails from '../features/animals/details/AnimalDetails.tsx'
import { useAnimal } from '../features/animals/useAnimal.ts'

const AnimalPage = () => {
    const { data: animal, isPending, error } = useAnimal()

    if (isPending) return <Loader variant="block" />

    if (isNotFoundError(error)) {
        return (
            <NotFound
                title="Animal not found"
                description="This animal may have already found a home or been removed from the shelter."
                action={{ label: 'Browse animals', to: '/animals' }}
            />
        )
    }

    if (error) {
        return (
            <p role="alert" className="text-center">
                Could not load this animal. Please try again later.
            </p>
        )
    }

    return <AnimalDetails animal={animal} />
}

export default AnimalPage
