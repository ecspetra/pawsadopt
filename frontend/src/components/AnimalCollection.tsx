import AnimalList from './AnimalList.tsx'
import type { Animal } from '../lib/types.ts'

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
        return <p className="text-sm text-neutral-600">Loading…</p>
    }

    if (error) {
        return (
            <p role="alert" className="text-sm text-red-600">
                {error.message}
            </p>
        )
    }

    if (!animals?.length) {
        return <p className="text-sm text-neutral-600">{emptyMessage}</p>
    }

    return <AnimalList animals={animals} />
}

export default AnimalCollection
