import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSliders, faXmark } from '@fortawesome/free-solid-svg-icons'
import {
    ADOPTION_LOCATIONS,
    ADOPTION_STATUS,
    AGE_GROUPS,
    ANIMAL_SEXES,
    ANIMAL_SORT_OPTIONS,
    ANIMAL_TYPES,
    type AnimalSortOption,
    FRIENDLY_GROUPS,
    SIZE_GROUPS,
} from '../lib/constants.ts'
import {
    type AnimalSearchInput,
    animalSearchSchema,
} from '../lib/validation.ts'
import Button from './Elements/Button.tsx'
import Modal from './Elements/Modal.tsx'
import FilterPill from './Elements/FilterPill.tsx'
import MultiSelect from './Elements/MultiSelect.tsx'
import FormField, { searchInputClassName } from './Elements/FormField.tsx'
import Select from './Elements/Select.tsx'

interface AnimalCollectionFilterProps {
    filters: AnimalSearchInput
    onChange: (filters: AnimalSearchInput) => void
}

const defaultValues: AnimalSearchInput = {
    status: [],
    type: [],
    sex: [],
    location: [],
    friendlyWithGroups: [],
    age: [],
    size: [],
    sort: 'oldest',
}

const SORT_LABELS: Record<AnimalSortOption, string> = {
    newest: 'Newest arrivals',
    oldest: 'Longest in shelter',
    priceAsc: 'Price: low to high',
    priceDesc: 'Price: high to low',
}

const LIST_FILTERS = [
    { key: 'status', label: 'Status', options: ADOPTION_STATUS },
    { key: 'type', label: 'Type', options: ANIMAL_TYPES },
    { key: 'sex', label: 'Sex', options: ANIMAL_SEXES },
    { key: 'location', label: 'Location', options: ADOPTION_LOCATIONS },
    {
        key: 'friendlyWithGroups',
        label: 'Friendly with',
        options: FRIENDLY_GROUPS,
    },
    { key: 'age', label: 'Age', options: AGE_GROUPS },
    { key: 'size', label: 'Size', options: SIZE_GROUPS },
] as const

const TOGGLE_FILTERS = [
    { key: 'isPlayful', label: 'Playful' },
    { key: 'isNeuteredOrSprayed', label: 'Neutered' },
] as const

interface FilterChip {
    id: string
    label: string
    description: string
    without: AnimalSearchInput
}

const getFilterChips = (applied: AnimalSearchInput): FilterChip[] => {
    const chips: FilterChip[] = []

    for (const { key, label } of LIST_FILTERS) {
        const values: string[] = applied[key] ?? []

        for (const value of values) {
            chips.push({
                id: `${key}-${value}`,
                label: value,
                description: `${label}: ${value}`,
                without: {
                    ...applied,
                    [key]: values.filter((v) => v !== value),
                },
            })
        }
    }

    for (const { key, label } of TOGGLE_FILTERS) {
        if (!applied[key]) continue

        chips.push({
            id: key,
            label,
            description: label,
            without: { ...applied, [key]: false },
        })
    }

    return chips
}

const AnimalCollectionFilter = ({
    filters,
    onChange,
}: AnimalCollectionFilterProps) => {
    const [isOpen, setIsOpen] = useState(false)
    const {
        register,
        handleSubmit,
        reset,
        watch,
        getValues,
        formState: { errors },
    } = useForm<AnimalSearchInput>({
        resolver: zodResolver(animalSearchSchema),
        defaultValues,
    })

    const apply = (values: AnimalSearchInput) => {
        onChange(values)
        setIsOpen(false)
    }

    const resetAndApply = (values: AnimalSearchInput) => {
        reset(values)
        apply(values)
    }

    const handleClose = () => {
        reset({ ...defaultValues, ...filters, name: getValues('name') })
        setIsOpen(false)
    }

    const handleReset = () =>
        resetAndApply({
            ...defaultValues,
            name: getValues('name'),
            sort: getValues('sort'),
        })

    const removeFilter = (without: AnimalSearchInput) =>
        resetAndApply({ ...defaultValues, ...without, name: getValues('name') })

    const chips = getFilterChips(filters)

    return (
        <form
            onSubmit={handleSubmit(apply)}
            noValidate
            className="mb-8 border-b border-b-neutral-200 pb-6"
        >
            <div className="flex flex-wrap justify-between items-end gap-4">
                <FormField
                    classNames="flex-auto lg:flex-[40%] grow-0"
                    error={errors.name?.message}
                >
                    <input
                        type="search"
                        aria-invalid={!!errors.name}
                        placeholder="Search by name..."
                        aria-label="Search by name"
                        className={searchInputClassName}
                        {...register('name')}
                    />
                </FormField>

                <div className="flex justify-end items-center gap-4">
                    <Button
                        variant="tertiary"
                        onClick={() => setIsOpen(true)}
                        aria-haspopup="dialog"
                        icon={faSliders}
                    >
                        Filters
                        {chips.length > 0 && (
                            <span className="rounded-full bg-primary text-xs font-semibold flex justify-center items-center flex-none size-6">
                                {chips.length}
                            </span>
                        )}
                    </Button>

                    <FormField>
                        <Select
                            {...register('sort', {
                                onChange: () => handleSubmit(apply)(),
                            })}
                        >
                            {ANIMAL_SORT_OPTIONS.map((option) => (
                                <option key={option} value={option}>
                                    {SORT_LABELS[option]}
                                </option>
                            ))}
                        </Select>
                    </FormField>
                </div>
            </div>

            {chips.length > 0 && (
                <ul
                    aria-label="Active filters"
                    className="flex basis-full flex-wrap items-center gap-2 mt-6"
                >
                    {chips.map((chip) => (
                        <li key={chip.id}>
                            <button
                                type="button"
                                onClick={() => removeFilter(chip.without)}
                                aria-label={`Remove filter ${chip.description}`}
                                title={chip.description}
                                classNames="flex cursor-pointer items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-sm font-normal duration-300 hover:bg-neutral-200"
                            >
                                {chip.label}
                                <FontAwesomeIcon
                                    icon={faXmark}
                                    className="text-xs"
                                />
                            </button>
                        </li>
                    ))}
                    <li>
                        <Button
                            variant="text"
                            size="large"
                            onClick={handleReset}
                        >
                            Clear all
                        </Button>
                    </li>
                </ul>
            )}

            <Modal open={isOpen} onClose={handleClose} title="Filters">
                {LIST_FILTERS.map(({ key, label, options }) =>
                    key === 'location' ? (
                        <div
                            key={key}
                            className="border-b border-neutral-100 pb-5"
                        >
                            <MultiSelect
                                label={label}
                                selected={watch(key)}
                                options={options}
                                inputProps={register(key)}
                            />
                        </div>
                    ) : (
                        <fieldset
                            key={key}
                            className="flex flex-col gap-3 border-b border-neutral-100 pb-5"
                        >
                            <legend className="mb-3 text-sm font-medium">
                                {label}
                            </legend>
                            <div className="flex flex-wrap gap-2">
                                {options.map((option) => (
                                    <FilterPill
                                        key={option}
                                        label={option}
                                        inputProps={{
                                            value: option,
                                            ...register(key),
                                        }}
                                    />
                                ))}
                            </div>
                        </fieldset>
                    ),
                )}

                <fieldset className="flex flex-col gap-3">
                    <legend className="mb-3 text-sm font-medium">
                        Features
                    </legend>
                    <div className="flex flex-wrap gap-2">
                        {TOGGLE_FILTERS.map(({ key, label }) => (
                            <FilterPill
                                key={key}
                                label={label}
                                inputProps={register(key)}
                            />
                        ))}
                    </div>
                </fieldset>

                <div className="sticky bottom-0 -mx-6 -mb-6 flex justify-end gap-2 border-t border-neutral-200 bg-white px-6 py-4">
                    <Button variant="secondary" onClick={handleReset}>
                        Reset
                    </Button>
                    <Button type="submit">Apply</Button>
                </div>
            </Modal>
        </form>
    )
}

export default AnimalCollectionFilter
