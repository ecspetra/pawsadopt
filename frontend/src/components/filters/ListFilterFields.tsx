import { type FieldValues, type Path, useFormContext } from 'react-hook-form'
import CheckboxPillGroup from '../form/CheckboxPillGroup.tsx'
import MultiSelect from '../form/MultiSelect.tsx'
import OptionPills from '../form/OptionPills.tsx'

export interface ListFilter<T extends FieldValues> {
    name: Path<T>
    label: string
    options: readonly string[]
    display?: 'pills' | 'dropdown'
}

interface ListFilterFieldsProps<T extends FieldValues> {
    filters: readonly ListFilter<T>[]
}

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
            <CheckboxPillGroup key={name} legend={label}>
                <OptionPills options={options} registration={register(name)} />
            </CheckboxPillGroup>
        ),
    )
}

export default ListFilterFields
