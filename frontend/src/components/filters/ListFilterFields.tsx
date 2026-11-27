import { type FieldValues, type Path, useFormContext } from 'react-hook-form'
import CheckboxPillGroup from '../form/CheckboxPillGroup.tsx'
import MultiSelect from '../form/MultiSelect.tsx'

export interface ListFilter<T extends FieldValues> {
    name: Path<T>
    label: string
    options: readonly string[]
    /** Long option lists read better in a dropdown than as pills */
    display?: 'pills' | 'dropdown'
}

interface ListFilterFieldsProps<T extends FieldValues> {
    filters: readonly ListFilter<T>[]
}

/** Multi-value filters of the surrounding filter form */
const ListFilterFields = <T extends FieldValues>({
    filters,
}: ListFilterFieldsProps<T>) => {
    const { register } = useFormContext<T>()

    return filters.map(({ name, label, options, display }) =>
        display === 'dropdown' ? (
            <MultiSelect<T>
                key={name}
                name={name}
                label={label}
                options={options}
            />
        ) : (
            <CheckboxPillGroup
                key={name}
                legend={label}
                options={options}
                registration={register(name)}
            />
        ),
    )
}

export default ListFilterFields
