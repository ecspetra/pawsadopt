import { useQuery } from '@tanstack/react-query'
import Loader from '../../components/ui/Loader.tsx'
import AnimalsTable from './AnimalsTable.tsx'
import { getAllAnimalsQueryOptions } from '../../lib/queries/animalQueries.ts'
import { useState } from 'react'
import type {
    AnimalSearchInput,
    AnimalSortByInput,
} from '../../lib/validation.ts'
import Pagination from '../../components/ui/Pagination.tsx'
import AnimalFilters from '../animals/filters/AnimalFilters.tsx'
import type { OnChangeFn, SortingState } from '@tanstack/react-table'
import { toSortParams } from '../../lib/sortParams.ts'

const ANIMALS_PER_PAGE = 12

const AdminAnimalsPanel = () => {
    const [filters, setFilters] = useState<AnimalSearchInput>({})
    const [sorting, setSorting] = useState<SortingState>([])
    const [page, setPage] = useState(1)
    const { data, isPending, isError, isPlaceholderData } = useQuery(
        getAllAnimalsQueryOptions(
            filters,
            page,
            ANIMALS_PER_PAGE,
            toSortParams<AnimalSortByInput['sortBy']>(sorting),
        ),
    )

    if (isPending) return <Loader variant="block" />
    if (isError) return <p className="text-sm">Failed to load animals</p>

    const { totalPages } = data.pagination

    const handleFiltersChange = (next: AnimalSearchInput) => {
        setFilters(next)
        setPage(1)
    }

    // TanStack passes either the new state or an updater function, setState accepts both
    const handleSortingChange: OnChangeFn<SortingState> = (updater) => {
        setSorting(updater)
        setPage(1)
    }

    return (
        <>
            <div className="border border-neutral-200 rounded-3xl">
                <AnimalFilters
                    filters={filters}
                    onChange={handleFiltersChange}
                    isTableFilters
                />
                <AnimalsTable
                    animals={data.result}
                    sorting={sorting}
                    onSortingChange={handleSortingChange}
                />
            </div>
            {totalPages > 1 && (
                <Pagination
                    page={page}
                    totalPages={totalPages}
                    onChange={setPage}
                    isNextDisabled={isPlaceholderData}
                />
            )}
        </>
    )
}

export default AdminAnimalsPanel
