import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { animalPageQueryOptions } from '../../lib/queries/animalQueries.ts'

// The animal from the :id route param
export const useAnimal = () => {
    const { id } = useParams() as { id: string }
    return useQuery(animalPageQueryOptions(id))
}
