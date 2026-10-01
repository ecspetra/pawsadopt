import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { faSliders } from '@fortawesome/free-solid-svg-icons'
import {
    type AdoptionRequestsSearchInput,
    adoptionRequestsSearchSchema,
} from '../../../lib/validation.ts'
import Button from '../../../components/ui/Button.tsx'
import Modal from '../../../components/ui/Modal.tsx'
import SearchField from '../../../components/form/SearchField.tsx'
import SelectField from '../../../components/form/SelectField.tsx'
import ActiveFilterChips from '../../animals/filters/ActiveFilterChips.tsx'
import RequestFilterOptions from './RequestFilterOptions.tsx'
import {
    defaultRequestFilters,
    getRequestFilterChips,
    REQUEST_SORT_OPTIONS,
} from './requestFilterConfig.ts'

interface AdoptionRequestFiltersProps {
    filters: AdoptionRequestsSearchInput
    onChange: (filters: AdoptionRequestsSearchInput) => void
}

// Same flow as the animal filters: search, sort and the Filters modal share one form,
// Enter in the search box or Apply in the modal submits all of them together
const AdoptionRequestFilters = ({
    filters,
    onChange,
}: AdoptionRequestFiltersProps) => {
    const [isOpen, setIsOpen] = useState(false)
    const form = useForm<AdoptionRequestsSearchInput>({
        resolver: zodResolver(adoptionRequestsSearchSchema),
        defaultValues: defaultRequestFilters,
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

    const apply = (values: AdoptionRequestsSearchInput) => {
        onChange(values)
        setIsOpen(false)
    }

    const resetAndApply = (values: AdoptionRequestsSearchInput) => {
        reset(values)
        apply(values)
    }

    // Closing without Apply throws away the unapplied changes in the modal
    const handleClose = () => {
        reset({ ...defaultRequestFilters, ...filters, name: getValues('name') })
        setIsOpen(false)
    }

    const handleClear = () =>
        resetAndApply({
            ...defaultRequestFilters,
            name: getValues('name'),
            sort: getValues('sort'),
        })

    const handleRemove = (without: AdoptionRequestsSearchInput) =>
        resetAndApply({
            ...defaultRequestFilters,
            ...without,
            name: getValues('name'),
        })

    // Clearing the search applies right away, like Enter does
    const handleSearchClear = () => {
        setValue('name', '')
        handleSubmit(apply)()
    }

    const chips = getRequestFilterChips(filters)

    return (
        <FormProvider {...form}>
            <form
                onSubmit={handleSubmit(apply)}
                noValidate
                className="mb-8 border-b border-b-neutral-200 pb-6"
            >
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <SearchField
                        aria-label="Search by animal name"
                        placeholder="Search by animal name..."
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
                        options={REQUEST_SORT_OPTIONS}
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
                    <RequestFilterOptions />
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

export default AdoptionRequestFilters
