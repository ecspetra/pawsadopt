export interface PageParams {
    page: number
    limit: number
}

export const toSkipTake = ({ page, limit }: PageParams) => ({
    skip: (page - 1) * limit,
    take: limit,
})

export const toPagination = ({ page, limit }: PageParams, total: number) => ({
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
})
