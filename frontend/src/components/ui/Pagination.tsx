import { cn } from '../../lib/cn.ts'
import Button from './Button.tsx'

type PageItem = number | 'gap'

const getPageItems = (page: number, totalPages: number) => {
    const start = Math.max(1, Math.min(page - 1, totalPages - 2))
    const end = Math.min(totalPages, Math.max(page + 1, 3))

    const pages = new Set([1, totalPages])
    for (let p = start; p <= end; p++) pages.add(p)

    const items: PageItem[] = []
    let previous: number | undefined

    for (const p of [...pages].sort((a, b) => a - b)) {
        const gap = previous === undefined ? 0 : p - previous - 1
        if (gap === 1) items.push(p - 1)
        if (gap > 1) items.push('gap')
        items.push(p)
        previous = p
    }

    return items
}

interface PaginationProps {
    page: number
    totalPages: number
    onChange: (page: number) => void
    isNextDisabled?: boolean
}

const Pagination = ({
    page,
    totalPages,
    onChange,
    isNextDisabled = false,
}: PaginationProps) => {
    if (totalPages <= 1) return null

    return (
        <nav
            aria-label="Pagination"
            className="mt-8 flex flex-col items-center gap-4 sm:mt-12"
        >
            <div className="flex items-center justify-center gap-2 sm:gap-4">
                <Button
                    variant="tertiary"
                    onClick={() => onChange(page - 1)}
                    isDisabled={page === 1}
                >
                    Previous
                </Button>

                <div className="hidden items-center gap-2 sm:flex">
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
                                aria-current={
                                    item === page ? 'page' : undefined
                                }
                                className={cn(
                                    'size-12 rounded-xl px-0!',
                                    item === page
                                        ? 'bg-primary'
                                        : 'hover:bg-neutral-100',
                                )}
                            >
                                {item}
                            </Button>
                        ),
                    )}
                </div>

                <Button
                    variant="tertiary"
                    onClick={() => onChange(page + 1)}
                    isDisabled={isNextDisabled || page >= totalPages}
                >
                    Next
                </Button>
            </div>

            <p className="text-sm text-neutral-500">
                Page {page} of {totalPages}
            </p>
        </nav>
    )
}

export default Pagination
