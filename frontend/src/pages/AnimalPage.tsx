import { useParams } from 'react-router'
import AnimalDetails from '../components/AnimalDetails.tsx'
import { useQuery } from '@tanstack/react-query'
import { animalPageQueryOptions } from '../lib/queries/animalQueries.ts'
import Loader from '../components/Elements/Loader.tsx'
import NotFound from '../components/NotFound.tsx'
import { isNotFoundError } from '../lib/isNotFound.ts'

const AnimalPage = () => {
    const { id } = useParams() as { id: string }
    const {
        data: animal,
        isPending,
        error,
    } = useQuery(animalPageQueryOptions(id))

    if (isPending) {
        return <Loader variant="block" />
    }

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
