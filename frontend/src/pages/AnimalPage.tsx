import { useParams } from 'react-router'
import AnimalDetails from '../components/AnimalDetails.tsx'
import { useQuery } from '@tanstack/react-query'
import { animalPageQueryOptions } from '../lib/animalQueries.ts'

const AnimalPage = () => {
    // Маршрут /animals/:id гарантирует наличие id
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
