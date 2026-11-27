import { useQuery } from '@tanstack/react-query'
import { animalsQueryOptions } from '../api/animals.ts'
import {
    ANIMALS_PER_PAGE,
    DEFAULT_ANIMAL_STATUS_FILTER,
} from '../lib/constants.ts'
import type { AnimalSearchInput } from '../lib/validation.ts'
import { usePaginatedFilters } from '../hooks/usePaginatedFilters.ts'
import PageBanner from '../components/layout/PageBanner.tsx'
import AsyncList from '../components/ui/AsyncList.tsx'
import Pagination from '../components/ui/Pagination.tsx'
import AnimalFilters from '../features/animals/filters/AnimalFilters.tsx'
import AnimalGrid from '../features/animals/AnimalGrid.tsx'

const Animals = () => {
    const { filters, setFilters, page, setPage, clampPage } =
        usePaginatedFilters<AnimalSearchInput>({})
    const { data, isPending, isPlaceholderData, error } = useQuery(
        animalsQueryOptions({
            filters: {
                ...filters,
                // Visitors see adoptable animals unless they pick statuses themselves
                status: filters.status?.length
                    ? filters.status
                    : DEFAULT_ANIMAL_STATUS_FILTER,
            },
            page,
            limit: ANIMALS_PER_PAGE,
        }),
    )
    clampPage(data?.pagination.totalPages)

    return (
        <>
            <PageBanner title="Find Your New Best Friend">
                Browse through our community of lovable animals waiting for
                their forever homes. Use the filters to find a companion that
                matches your lifestyle.
            </PageBanner>
            <AnimalFilters filters={filters} onChange={setFilters} />
            <AsyncList
                items={data?.result}
                isPending={isPending}
                error={error}
                emptyMessage="No animals found."
            >
                {(animals) => <AnimalGrid animals={animals} />}
            </AsyncList>
            <Pagination
                page={page}
                totalPages={data?.pagination.totalPages ?? 1}
                onChange={setPage}
                isNextDisabled={isPlaceholderData}
            />
        </>
    )
}

export default Animals
