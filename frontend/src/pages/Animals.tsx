import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import type { AnimalSearchInput } from '../lib/validation.ts'
import AnimalCollection from '../components/AnimalCollection.tsx'
import { getAllAnimalsQueryOptions } from '../lib/queries/animalQueries.ts'
import TopBanner from '../components/TopBanner.tsx'
import AnimalCollectionFilter from '../components/AnimalCollectionFilter.tsx'
import Pagination from '../components/Elements/Pagination.tsx'

const Animals = () => {
    const [filters, setFilters] = useState<AnimalSearchInput>({})
    const [page, setPage] = useState(1)
    const { data, isPending, isPlaceholderData, error } = useQuery({
        ...getAllAnimalsQueryOptions(filters, page),
        placeholderData: keepPreviousData,
    })

    const totalPages = data?.pagination.totalPages ?? 1

    const handleFiltersChange = (next: AnimalSearchInput) => {
        setFilters(next)
        setPage(1)
    }

    return (
        <>
            <TopBanner title="Find Your New Best Friend">
                Browse through our community of lovable animals waiting for
                their forever homes. Use the filters to find a companion that
                matches your lifestyle.
            </TopBanner>
            <AnimalCollectionFilter
                filters={filters}
                onChange={handleFiltersChange}
            />
            <AnimalCollection
                animals={data?.result}
                isPending={isPending}
                error={error}
                emptyMessage="No animals found."
            />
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
