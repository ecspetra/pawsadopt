import { useParams } from 'react-router'
import AnimalDetails from '../components/AnimalDetails.tsx'
import { useQuery } from '@tanstack/react-query'
import { animalPageQueryOptions } from '../lib/queries/animalQueries.ts'
import Loader from '../components/Elements/Loader.tsx'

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

    if (error) {
        return <>Error</>
    }

    return <AnimalDetails animal={animal} />
}

export default AnimalPage
