import { useParams } from 'react-router'
import AnimalDetails from '../components/AnimalDetails.tsx'
import { useQuery } from '@tanstack/react-query'
import { animalPageQueryOptions } from '../lib/queries/animalQueries.ts'

const AnimalPage = () => {
    const { id } = useParams() as { id: string }
    const {
        data: animal,
        isPending,
        error,
    } = useQuery(animalPageQueryOptions(id))

    if (isPending) {
        return <>Loading</>
    }

    if (error) {
        return <>Error</>
    }

    return <AnimalDetails animal={animal} />
}

export default AnimalPage
