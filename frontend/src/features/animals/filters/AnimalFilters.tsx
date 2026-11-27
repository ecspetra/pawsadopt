import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    type AnimalSearchInput,
    animalSearchSchema,
} from '../../../lib/validation.ts'
import FilterBar from '../../../components/filters/FilterBar.tsx'
import ListFilterFields from '../../../components/filters/ListFilterFields.tsx'
import { useFilterForm } from '../../../components/filters/useFilterForm.ts'
import CheckboxPill from '../../../components/form/CheckboxPill.tsx'
import FormFieldset from '../../../components/form/FormFieldset.tsx'
import SearchField from '../../../components/form/SearchField.tsx'
import SelectField from '../../../components/form/SelectField.tsx'
import {
    ANIMAL_LIST_FILTERS,
    ANIMAL_SORT_OPTIONS,
    ANIMAL_TOGGLE_FILTERS,
    DEFAULT_ANIMAL_FILTERS,
    getAnimalFilterChips,
} from './animalFilterConfig.ts'

interface AnimalFiltersProps {
    filters: AnimalSearchInput
    onChange: (filters: AnimalSearchInput) => void
    variant?: 'page' | 'panel'
}

const AnimalFilters = ({ filters, onChange, variant }: AnimalFiltersProps) => {
    const form = useForm<AnimalSearchInput>({
        resolver: zodResolver(animalSearchSchema),
        defaultValues: DEFAULT_ANIMAL_FILTERS,
    })
    const controls = useFilterForm(form, {
        defaultValues: DEFAULT_ANIMAL_FILTERS,
        filters,
        onChange,
    })
    const search = useWatch({ control: form.control, name: 'name' })
    const {
        register,
        formState: { errors },
    } = form

    return (
        <FilterBar
            form={form}
            controls={controls}
            chips={getAnimalFilterChips(filters)}
            variant={variant}
            search={
                <SearchField
                    aria-label="Search by name"
                    placeholder="Search by name..."
                    error={errors.name?.message}
                    className="flex-auto grow-0 lg:flex-[40%]"
                    hasValue={!!search}
                    onClear={controls.clearSearch}
                    {...register('name')}
                />
            }
            sort={
                <SelectField
                    aria-label="Sort by"
                    options={ANIMAL_SORT_OPTIONS}
                    {...register('sort', {
                        onChange: () => controls.submit(),
                    })}
                />
            }
        >
            <ListFilterFields<AnimalSearchInput>
                filters={ANIMAL_LIST_FILTERS}
            />
            <FormFieldset legend="Features">
                <div className="flex flex-wrap gap-2">
                    {ANIMAL_TOGGLE_FILTERS.map(({ name, label }) => (
                        <CheckboxPill
                            key={name}
                            label={label}
                            inputProps={register(name)}
                        />
                    ))}
                </div>
            </FormFieldset>
        </FilterBar>
    )
}

export default AnimalFilters
