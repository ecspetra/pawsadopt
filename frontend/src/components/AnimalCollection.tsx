import AnimalList from './AnimalList.tsx'
import type { Animal } from '../lib/types.ts'
import Loader from './Elements/Loader.tsx'

interface AnimalCollectionProps {
    animals: Animal[] | undefined
    isPending: boolean
    error: Error | null
    emptyMessage: string
}

const AnimalCollection = ({
    animals,
    isPending,
    error,
    emptyMessage,
}: AnimalCollectionProps) => {
    if (isPending) {
        return <Loader variant="block" />
    }

    if (error) {
        return (
            <p role="alert" className="text-sm">
                {error.message}
            </p>
        )
    }

    if (!animals?.length) {
        return <p className="text-sm">{emptyMessage}</p>
    }

    return <AnimalList animals={animals} />
}

export default AnimalCollection
