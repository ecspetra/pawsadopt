import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import { currentUserAdoptionRequestsQueryOptions } from '../../lib/queries/userProfileQueries.ts'
import Title from '../../components/ui/Title.tsx'
import AsyncList from '../../components/ui/AsyncList.tsx'
import AdoptionRequestList from '../adoptionRequests/AdoptionRequestList.tsx'
import Button from '../../components/ui/Button.tsx'
import { ADOPTION_REQUESTS_PER_PAGE } from '../../lib/constants.ts'

const MyAdoptionRequests = () => {
    const {
        data,
        isPending,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useInfiniteQuery({
        ...currentUserAdoptionRequestsQueryOptions(
            undefined,
            ADOPTION_REQUESTS_PER_PAGE,
        ),
        placeholderData: keepPreviousData,
    })

    const requests = data?.pages.flatMap((page) => page.adoptionRequests) ?? []

    return (
        <>
            <Title titleVariant="h2" classNames="mb-6">
                My Adoption Requests
            </Title>
            <AsyncList
                items={requests}
                isPending={isPending}
                error={error}
                emptyMessage="You haven't sent any adoption requests yet."
            >
                {(requests) => (
                    <AdoptionRequestList requests={requests} view="owner" />
                )}
            </AsyncList>
            {hasNextPage && (
                <Button
                    onClick={() => fetchNextPage()}
                    isLoading={isFetchingNextPage}
                    classNames="mt-6 mx-auto"
                >
                    Load more
                </Button>
            )}
        </>
    )
}

export default MyAdoptionRequests
