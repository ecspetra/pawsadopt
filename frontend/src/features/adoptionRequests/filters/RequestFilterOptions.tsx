import { useFormContext } from 'react-hook-form'
import type { AdoptionRequestsSearchInput } from '../../../lib/validation.ts'
import FilterPill from '../../../components/form/FilterPill.tsx'
import FormFieldset from '../../../components/form/FormFieldset.tsx'
import MultiSelect from '../../../components/form/MultiSelect.tsx'
import { REQUEST_LIST_FILTERS } from './requestFilterConfig.ts'

// Everything inside the Filters modal; reads the form from AdoptionRequestFilters' FormProvider
const RequestFilterOptions = () => {
    const { register, watch } = useFormContext<AdoptionRequestsSearchInput>()

    return (
        <div className="flex flex-col gap-4 [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-neutral-100 [&>*:not(:last-child)]:pb-5">
            {REQUEST_LIST_FILTERS.map(({ key, label, options }) =>
                key === 'location' ? (
                    <MultiSelect
                        key={key}
                        label={label}
                        selected={watch(key)}
                        options={options}
                        inputProps={register(key)}
                    />
                ) : (
                    <FormFieldset key={key} legend={label}>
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
                    </FormFieldset>
                ),
            )}
        </div>
    )
}

export default RequestFilterOptions
