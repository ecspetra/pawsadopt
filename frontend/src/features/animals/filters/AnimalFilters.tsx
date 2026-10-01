import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { faSliders } from '@fortawesome/free-solid-svg-icons'
import {
    type AnimalSearchInput,
    animalSearchSchema,
} from '../../../lib/validation.ts'
import Button from '../../../components/ui/Button.tsx'
import Modal from '../../../components/ui/Modal.tsx'
import SearchField from '../../../components/form/SearchField.tsx'
import SelectField from '../../../components/form/SelectField.tsx'
import ActiveFilterChips from './ActiveFilterChips.tsx'
import FilterOptions from './FilterOptions.tsx'
import { defaultFilters, getFilterChips, SORT_OPTIONS } from './filterConfig.ts'

interface AnimalFiltersProps {
    filters: AnimalSearchInput
    onChange: (filters: AnimalSearchInput) => void
    isTableFilters?: boolean
}

// Search, sort and the Filters modal share one form: Enter in the search box
// or Apply in the modal submits all of them together
const AnimalFilters = ({
    filters,
    onChange,
    isTableFilters = false,
}: AnimalFiltersProps) => {
    const [isOpen, setIsOpen] = useState(false)
    const form = useForm<AnimalSearchInput>({
        resolver: zodResolver(animalSearchSchema),
        defaultValues: defaultFilters,
    })
    const {
        register,
        handleSubmit,
        reset,
        getValues,
        setValue,
        watch,
        formState: { errors },
    } = form

    const apply = (values: AnimalSearchInput) => {
        onChange(values)
        setIsOpen(false)
    }

    const resetAndApply = (values: AnimalSearchInput) => {
        reset(values)
        apply(values)
    }

    // Closing without Apply throws away the unapplied changes in the modal
    const handleClose = () => {
        reset({ ...defaultFilters, ...filters, name: getValues('name') })
        setIsOpen(false)
    }

    const handleClear = () =>
        resetAndApply({
            ...defaultFilters,
            name: getValues('name'),
            sort: getValues('sort'),
        })

    const handleRemove = (without: AnimalSearchInput) =>
        resetAndApply({
            ...defaultFilters,
            ...without,
            name: getValues('name'),
        })

    // Clearing the search applies right away, like Enter does
    const handleSearchClear = () => {
        setValue('name', '')
        handleSubmit(apply)()
    }

    const chips = getFilterChips(filters)

    return (
        <FormProvider {...form}>
            <form
                onSubmit={handleSubmit(apply)}
                noValidate
                className={`${isTableFilters ? 'p-6' : 'mb-8 border-b border-b-neutral-200 pb-6'}`}
            >
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <SearchField
                        aria-label="Search by name"
                        placeholder="Search by name..."
                        error={errors.name?.message}
                        classNames="flex-auto grow-0 lg:flex-[40%]"
                        hasValue={!!watch('name')}
                        onClear={handleSearchClear}
                        {...register('name')}
                    />
                    <Button
                        variant="tertiary"
                        onClick={() => setIsOpen(true)}
                        aria-haspopup="dialog"
                        icon={faSliders}
                        classNames="ml-auto"
                    >
                        Filters
                        {chips.length > 0 && (
                            <span className="flex size-6 flex-none items-center justify-center rounded-full bg-primary text-xs font-semibold">
                                {chips.length}
                            </span>
                        )}
                    </Button>
                    <SelectField
                        aria-label="Sort by"
                        options={SORT_OPTIONS}
                        {...register('sort', {
                            onChange: () => handleSubmit(apply)(),
                        })}
                    />
                </div>

                {chips.length > 0 && (
                    <ActiveFilterChips
                        chips={chips}
                        onRemove={handleRemove}
                        onClear={handleClear}
                    />
                )}

                <Modal open={isOpen} onClose={handleClose} title="Filters">
                    <FilterOptions />
                    <div className="sticky bottom-0 -mx-6 -mb-6 flex justify-end gap-2 border-t border-neutral-200 bg-white px-6 py-4">
                        <Button variant="secondary" onClick={handleClear}>
                            Reset
                        </Button>
                        <Button type="submit">Apply</Button>
                    </div>
                </Modal>
            </form>
        </FormProvider>
    )
}

export default AnimalFilters
