import { useInfiniteQuery } from '@tanstack/react-query'
import { myAdoptionRequestsQueryOptions } from '../../api/adoptionRequests.ts'
import { ADOPTION_REQUESTS_PER_PAGE } from '../../lib/constants.ts'
import Title from '../../components/ui/Title.tsx'
import AsyncList from '../../components/ui/AsyncList.tsx'
import Button from '../../components/ui/Button.tsx'
import AdoptionRequestList from '../adoptionRequests/AdoptionRequestList.tsx'

const MyAdoptionRequests = () => {
    const {
        data,
        isPending,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useInfiniteQuery(
        myAdoptionRequestsQueryOptions({ limit: ADOPTION_REQUESTS_PER_PAGE }),
    )

    return (
        <>
            <Title titleVariant="h2" className="mb-6">
                My Adoption Requests
            </Title>
            <AsyncList
                items={data?.pages.flatMap((page) => page.adoptionRequests)}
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
                    className="mx-auto mt-6"
                >
                    Load more
                </Button>
            )}
        </>
    )
}

export default MyAdoptionRequests
