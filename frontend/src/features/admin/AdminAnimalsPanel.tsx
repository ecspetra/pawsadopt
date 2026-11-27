import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import type { OnChangeFn, SortingState } from '@tanstack/react-table'
import { animalsQueryOptions } from '../../api/animals.ts'
import { ANIMALS_PER_PAGE } from '../../lib/constants.ts'
import {
    type AnimalSearchInput,
    type AnimalSortByInput,
    animalSortBySchema,
} from '../../lib/validation.ts'
import { usePaginatedFilters } from '../../hooks/usePaginatedFilters.ts'
import Loader from '../../components/ui/Loader.tsx'
import Pagination from '../../components/ui/Pagination.tsx'
import AnimalFilters from '../animals/filters/AnimalFilters.tsx'
import AnimalsTable from './AnimalsTable.tsx'

/** Table column ids match the API's sortBy values; anything else means "no column sort" */
const toSortParams = ([column]: SortingState):
    AnimalSortByInput | undefined => {
    const sortBy = animalSortBySchema.shape.sortBy.safeParse(column?.id)
    if (!column || !sortBy.success) return undefined

    return { sortBy: sortBy.data, order: column.desc ? 'desc' : 'asc' }
}

const AdminAnimalsPanel = () => {
    const { filters, setFilters, page, setPage, clampPage } =
        usePaginatedFilters<AnimalSearchInput>({})
    const [sorting, setSorting] = useState<SortingState>([])
    const { data, isPending, isError, isPlaceholderData } = useQuery(
        animalsQueryOptions({
            filters,
            page,
            limit: ANIMALS_PER_PAGE,
            sort: toSortParams(sorting),
        }),
    )
    clampPage(data?.pagination.totalPages)

    const handleSortingChange: OnChangeFn<SortingState> = (updater) => {
        setSorting(updater)
        setPage(1)
    }

    const renderTable = () => {
        if (isPending) return <Loader variant="block" />
        if (isError) {
            return (
                <p role="alert" className="px-6 pb-6 text-sm">
                    Failed to load animals
                </p>
            )
        }
        return (
            <AnimalsTable
                animals={data.result}
                sorting={sorting}
                onSortingChange={handleSortingChange}
            />
        )
    }

    return (
        <>
            {/* Filters stay mounted while loading or on error so the user can change them */}
            <div className="border border-neutral-200 rounded-3xl">
                <AnimalFilters
                    filters={filters}
                    onChange={setFilters}
                    variant="panel"
                />
                {renderTable()}
            </div>
            <Pagination
                page={page}
                totalPages={data?.pagination.totalPages ?? 1}
                onChange={setPage}
                isNextDisabled={isPlaceholderData}
            />
        </>
    )
}

export default AdminAnimalsPanel
