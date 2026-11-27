import { faXmark } from '@fortawesome/free-solid-svg-icons'
import Button from '../ui/Button.tsx'
import type { FilterChip } from './filterChips.ts'

interface ActiveFilterChipsProps<T> {
    chips: FilterChip<T>[]
    onRemove: (without: T) => void
    onClear: () => void
}

const ActiveFilterChips = <T,>({
    chips,
    onRemove,
    onClear,
}: ActiveFilterChipsProps<T>) => (
    <div
        role="group"
        aria-label="Active filters"
        className="mt-6 flex flex-wrap items-center gap-2"
    >
        {chips.map((chip) => (
            <Button
                key={chip.id}
                variant="text"
                onClick={() => onRemove(chip.without)}
                aria-label={`Remove filter ${chip.description}`}
                title={chip.description}
                icon={faXmark}
                iconPosition="end"
                iconClassName="text-xs"
                className="rounded-full bg-neutral-100 px-3 py-1 text-sm font-normal hover:bg-neutral-200"
            >
                {chip.label}
            </Button>
        ))}
        <Button variant="text" onClick={onClear}>
            Clear all
        </Button>
    </div>
)

export default ActiveFilterChips
