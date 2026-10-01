import type { ReactNode } from 'react'
import Loader from './Loader.tsx'

interface AsyncListProps<T> {
    items: T[] | undefined
    isPending: boolean
    error: Error | null
    emptyMessage: string
    children: (items: T[]) => ReactNode
}

// Loading, error and empty states of a fetched list; renders the list only when there is one
const AsyncList = <T,>({
    items,
    isPending,
    error,
    emptyMessage,
    children,
}: AsyncListProps<T>) => {
    if (isPending) return <Loader variant="block" />

    if (error) {
        return (
            <p role="alert" className="text-sm">
                {error.message}
            </p>
        )
    }

    if (!items?.length) return <p className="text-sm">{emptyMessage}</p>

    return children(items)
}

export default AsyncList
