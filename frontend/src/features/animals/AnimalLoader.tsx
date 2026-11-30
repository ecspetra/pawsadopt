import type { ReactNode } from 'react'
import { useQuery } from '@tanstack/react-query'
import { animalQueryOptions } from '../../api/animals.ts'
import { isNotFoundError } from '../../api/client.ts'
import type { AnimalWithUserState } from '../../lib/types.ts'
import { useRouteParam } from '../../router/useRouteParam.ts'
import ErrorMessage from '../../components/ui/ErrorMessage.tsx'
import Loader from '../../components/ui/Loader.tsx'
import NotFound from '../../components/ui/NotFound.tsx'

interface AnimalLoaderProps {
    notFoundDescription: string
    children: (animal: AnimalWithUserState) => ReactNode
}

const AnimalLoader = ({ notFoundDescription, children }: AnimalLoaderProps) => {
    const id = useRouteParam('id')
    const { data: animal, isPending, error } = useQuery(animalQueryOptions(id))

    if (isPending) return <Loader variant="block" />

    if (isNotFoundError(error)) {
        return (
            <NotFound
                title="Animal not found"
                description={notFoundDescription}
                action={{ label: 'Browse animals', to: '/animals' }}
            />
        )
    }

    if (error) {
        return (
            <ErrorMessage className="text-center">
                Could not load this animal. Please try again later.
            </ErrorMessage>
        )
    }

    return children(animal)
}

export default AnimalLoader
