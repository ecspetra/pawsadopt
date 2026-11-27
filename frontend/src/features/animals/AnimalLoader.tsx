import type { ReactNode } from 'react'
import { useQuery } from '@tanstack/react-query'
import { animalQueryOptions } from '../../api/animals.ts'
import { isNotFoundError } from '../../api/client.ts'
import type { AnimalWithUserState } from '../../lib/types.ts'
import { useRouteParam } from '../../router/useRouteParam.ts'
import Loader from '../../components/ui/Loader.tsx'
import NotFound from '../../components/ui/NotFound.tsx'

interface AnimalLoaderProps {
    notFoundDescription: string
    children: (animal: AnimalWithUserState) => ReactNode
}

/** Loads the animal of the current /animals/:id route and renders its loading, not-found and error states */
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
            <p role="alert" className="text-center">
                Could not load this animal. Please try again later.
            </p>
        )
    }

    return children(animal)
}

export default AnimalLoader
