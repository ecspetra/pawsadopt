import { useInfiniteQuery } from '@tanstack/react-query'
import { currentUserAdoptionRequestsQueryOptions } from '../../lib/queries/userProfileQueries.ts'

// Totals come from the paginated lists; page 1 is shared with MyAdoptionRequests' cache
export const useProfileCounts = () => {
    const { data: all } = useInfiniteQuery(
        currentUserAdoptionRequestsQueryOptions(),
    )
    const { data: approved } = useInfiniteQuery(
        currentUserAdoptionRequestsQueryOptions('Approved'),
    )

    return {
        requestsCount: all?.pages[0]?.pagination.total,
        adoptionsCount: approved?.pages[0]?.pagination.total,
    }
}
