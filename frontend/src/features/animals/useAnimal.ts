import { useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { animalPageQueryOptions } from '../../lib/queries/animalQueries.ts'

export const useAnimal = () => {
    const { id } = useParams() as { id: string }
    return useQuery(animalPageQueryOptions(id))
}
