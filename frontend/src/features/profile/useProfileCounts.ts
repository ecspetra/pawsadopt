import { useInfiniteQuery } from '@tanstack/react-query'
import { currentUserAdoptionRequestsQueryOptions } from '../../lib/queries/userProfileQueries.ts'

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
