import type { UseFormRegisterReturn } from 'react-hook-form'
import CheckboxPill from './CheckboxPill.tsx'
import FormFieldset from './FormFieldset.tsx'

interface CheckboxPillGroupProps {
    legend: string
    options: readonly string[]
    /** One registration shared by every checkbox makes react-hook-form collect the checked values into an array */
    registration: UseFormRegisterReturn
    error?: string
}

const CheckboxPillGroup = ({
    legend,
    options,
    registration,
    error,
}: CheckboxPillGroupProps) => (
    <FormFieldset legend={legend} error={error}>
        <div className="flex flex-wrap gap-2">
            {options.map((option) => (
                <CheckboxPill
                    key={option}
                    label={option}
                    inputProps={{ value: option, ...registration }}
                />
            ))}
        </div>
    </FormFieldset>
)

export default CheckboxPillGroup
