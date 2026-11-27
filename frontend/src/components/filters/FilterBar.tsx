import type { ReactNode } from 'react'
import {
    type FieldValues,
    FormProvider,
    type UseFormReturn,
} from 'react-hook-form'
import { faSliders } from '@fortawesome/free-solid-svg-icons'
import Button from '../ui/Button.tsx'
import Modal from '../ui/Modal.tsx'
import ActiveFilterChips from './ActiveFilterChips.tsx'
import type { FilterChip } from './filterChips.ts'
import type { FilterFormControls } from './useFilterForm.ts'

type FilterBarVariant = 'page' | 'panel'

const variantStyles: Record<FilterBarVariant, string> = {
    page: 'mb-8 border-b border-b-neutral-200 pb-6',
    panel: 'p-6',
}

interface FilterBarProps<T extends FieldValues> {
    form: UseFormReturn<T>
    controls: FilterFormControls<T>
    chips: FilterChip<T>[]
    search: ReactNode
    sort: ReactNode
    variant?: FilterBarVariant
    /** Fields shown in the filters modal */
    children: ReactNode
}

/**
 * Search, sort and a "Filters" button opening a modal. The modal is rendered
 * inside the form so its Apply button submits it.
 */
const FilterBar = <T extends FieldValues>({
    form,
    controls,
    chips,
    search,
    sort,
    variant = 'page',
    children,
}: FilterBarProps<T>) => (
    <FormProvider {...form}>
        <form
            onSubmit={controls.submit}
            noValidate
            className={variantStyles[variant]}
        >
            <div className="flex flex-wrap items-end justify-between gap-4">
                {search}
                <Button
                    variant="tertiary"
                    onClick={controls.open}
                    aria-haspopup="dialog"
                    icon={faSliders}
                    className="ml-auto"
                >
                    Filters
                    {chips.length > 0 && (
                        <span className="flex size-6 flex-none items-center justify-center rounded-full bg-primary text-xs font-semibold">
                            {chips.length}
                            <span className="sr-only"> active</span>
                        </span>
                    )}
                </Button>
                {sort}
            </div>

            {chips.length > 0 && (
                <ActiveFilterChips
                    chips={chips}
                    onRemove={controls.remove}
                    onClear={controls.clearAll}
                />
            )}

            <Modal
                open={controls.isOpen}
                onClose={controls.close}
                title="Filters"
            >
                <div className="flex flex-col gap-4 [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-neutral-100 [&>*:not(:last-child)]:pb-5">
                    {children}
                </div>
                <div className="sticky bottom-0 -mx-6 -mb-6 flex justify-end gap-2 border-t border-neutral-200 bg-white px-6 py-4">
                    <Button variant="secondary" onClick={controls.clearAll}>
                        Reset
                    </Button>
                    <Button type="submit">Apply</Button>
                </div>
            </Modal>
        </form>
    </FormProvider>
)

export default FilterBar
