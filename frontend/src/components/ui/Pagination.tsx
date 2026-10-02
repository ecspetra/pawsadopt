import Button from './Button.tsx'
import { getPageItems } from '../../lib/getPageItems.ts'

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
