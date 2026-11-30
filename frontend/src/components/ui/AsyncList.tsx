import type { ReactNode } from 'react'
import ErrorMessage from './ErrorMessage.tsx'
import Loader from './Loader.tsx'

interface AsyncListProps<T> {
    items: T[] | undefined
    isPending: boolean
    error: Error | null
    emptyMessage: string
    children: (items: T[]) => ReactNode
}

const AsyncList = <T,>({
    items,
    isPending,
    error,
    emptyMessage,
    children,
}: AsyncListProps<T>) => {
    if (isPending) return <Loader variant="block" />
    if (error) return <ErrorMessage>{error.message}</ErrorMessage>
    if (!items?.length) return <p className="text-sm">{emptyMessage}</p>

    return children(items)
}

export default AsyncList
