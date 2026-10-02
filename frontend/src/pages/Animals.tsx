import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import type { AnimalSearchInput } from '../lib/validation.ts'
import { getAllAnimalsQueryOptions } from '../lib/queries/animalQueries.ts'
import PageBanner from '../components/layout/PageBanner.tsx'
import AsyncList from '../components/ui/AsyncList.tsx'
import Pagination from '../components/ui/Pagination.tsx'
import AnimalFilters from '../features/animals/filters/AnimalFilters.tsx'
import AnimalGrid from '../features/animals/AnimalGrid.tsx'
import {
    ANIMALS_PER_PAGE,
    DEFAULT_ANIMAL_STATUS_FILTER,
} from '../lib/constants.ts'

const Animals = () => {
    const [filters, setFilters] = useState<AnimalSearchInput>({})
    const [page, setPage] = useState(1)
    const { data, isPending, isPlaceholderData, error } = useQuery({
        ...getAllAnimalsQueryOptions(
            {
                ...filters,
                status: filters.status?.length
                    ? filters.status
                    : DEFAULT_ANIMAL_STATUS_FILTER,
            },
            page,
            ANIMALS_PER_PAGE,
        ),
        placeholderData: keepPreviousData,
    })
    const totalPages = data?.pagination.totalPages ?? 1

    const handleFiltersChange = (next: AnimalSearchInput) => {
        setFilters(next)
        setPage(1)
    }

    return (
        <>
            <PageBanner title="Find Your New Best Friend">
                Browse through our community of lovable animals waiting for
                their forever homes. Use the filters to find a companion that
                matches your lifestyle.
            </PageBanner>
            <AnimalFilters filters={filters} onChange={handleFiltersChange} />
            <AsyncList
                items={data?.result}
                isPending={isPending}
                error={error}
                emptyMessage="No animals found."
            >
                {(animals) => <AnimalGrid animals={animals} />}
            </AsyncList>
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

export default Animals
