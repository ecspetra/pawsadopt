import type { ReactNode } from 'react'
import {
    type FieldValues,
    FormProvider,
    type UseFormReturn,
} from 'react-hook-form'
import { faSliders } from '@fortawesome/free-solid-svg-icons'
import type { SelectOption } from '../form/SelectField.tsx'
import Button from '../ui/Button.tsx'
import Modal from '../ui/Modal.tsx'
import ActiveFilterChips from './ActiveFilterChips.tsx'
import FilterSearchField from './FilterSearchField.tsx'
import FilterSortField from './FilterSortField.tsx'
import type { FilterChip } from './filterChips.ts'
import { type SearchableFilters, useFilterForm } from './useFilterForm.ts'

type FilterBarVariant = 'page' | 'panel'

const variantStyles: Record<FilterBarVariant, string> = {
    page: 'mb-8 border-b border-b-neutral-200 pb-6',
    panel: 'p-4 sm:p-6',
}

interface FilterBarProps<T extends FieldValues & SearchableFilters> {
    form: UseFormReturn<T>
    defaultValues: T
    filters: T
    onChange: (filters: T) => void
    chips: FilterChip<T>[]
    searchLabel: string
    sortOptions: readonly SelectOption[]
    variant?: FilterBarVariant
    children: ReactNode
}

const FilterBar = <T extends FieldValues & SearchableFilters>({
    form,
    defaultValues,
    filters,
    onChange,
    chips,
    searchLabel,
    sortOptions,
    variant = 'page',
    children,
}: FilterBarProps<T>) => {
    const controls = useFilterForm(form, { defaultValues, filters, onChange })

    return (
        <FormProvider {...form}>
            <form
                onSubmit={controls.submit}
                noValidate
                className={variantStyles[variant]}
            >
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <FilterSearchField
                        label={searchLabel}
                        onClear={controls.clearSearch}
                    />
                    <Button
                        variant="tertiary"
                        onClick={controls.open}
                        aria-haspopup="dialog"
                        icon={faSliders}
                        className="sm:ml-auto"
                    >
                        Filters
                        {chips.length > 0 && (
                            <span className="flex size-6 flex-none items-center justify-center rounded-full bg-primary text-xs font-semibold">
                                {chips.length}
                                <span className="sr-only"> active</span>
                            </span>
                        )}
                    </Button>
                    <FilterSortField
                        options={sortOptions}
                        onChange={() => controls.submit()}
                    />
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
                    <div className="sticky bottom-0 -mx-4 -mb-4 flex justify-end gap-2 border-t border-neutral-200 bg-white px-4 py-4 sm:-mx-6 sm:-mb-6 sm:px-6">
                        <Button variant="secondary" onClick={controls.clearAll}>
                            Reset
                        </Button>
                        <Button type="submit">Apply</Button>
                    </div>
                </Modal>
            </form>
        </FormProvider>
    )
}

export default FilterBar
