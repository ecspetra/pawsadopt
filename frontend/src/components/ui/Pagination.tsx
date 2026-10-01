import Button from './Button.tsx'

interface PaginationProps {
    page: number
    totalPages: number
    onChange: (page: number) => void
    // Blocks Next while the next page is still loading
    isNextDisabled?: boolean
}

// First and last pages, the current one with its neighbours, and "…" in the gaps.
// Near the edges the window grows to 3 pages: 1 2 3 … 12
const getPageItems = (page: number, totalPages: number) => {
    const start = Math.max(1, Math.min(page - 1, totalPages - 2))
    const end = Math.min(totalPages, Math.max(page + 1, 3))

    const pages = new Set([1, totalPages])
    for (let p = start; p <= end; p++) pages.add(p)

    const sorted = [...pages].sort((a, b) => a - b)
    const items: (number | 'gap')[] = []

    sorted.forEach((p, i) => {
        const gap = i > 0 ? p - sorted[i - 1] - 1 : 0
        // A gap of one page shows that page instead of "…"
        if (gap === 1) items.push(p - 1)
        if (gap > 1) items.push('gap')
        items.push(p)
    })

    return items
}

const Pagination = ({
    page,
    totalPages,
    onChange,
    isNextDisabled = false,
}: PaginationProps) => (
    <nav
        aria-label="Pagination"
        className="mt-12 flex flex-col items-center gap-4"
    >
        <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
                variant="tertiary"
                onClick={() => onChange(page - 1)}
                isDisabled={page === 1}
                classNames="mr-2"
            >
                Previous
            </Button>

            {getPageItems(page, totalPages).map((item, i) =>
                item === 'gap' ? (
                    <span
                        key={`gap-${i}`}
                        aria-hidden="true"
                        className="flex size-12 items-center justify-center"
                    >
                        …
                    </span>
                ) : (
                    <Button
                        key={item}
                        variant="text"
                        onClick={() => onChange(item)}
                        aria-label={`Page ${item}`}
                        aria-current={item === page ? 'page' : undefined}
                        classNames={`size-12 rounded-xl px-0! ${
                            item === page
                                ? 'bg-primary'
                                : 'hover:bg-neutral-100'
                        }`}
                    >
                        {item}
                    </Button>
                ),
            )}

            <Button
                variant="tertiary"
                onClick={() => onChange(page + 1)}
                isDisabled={isNextDisabled || page >= totalPages}
                classNames="ml-2"
            >
                Next
            </Button>
        </div>

        <p className="text-sm text-neutral-500">
            Page {page} of {totalPages}
        </p>
    </nav>
)

export default Pagination
