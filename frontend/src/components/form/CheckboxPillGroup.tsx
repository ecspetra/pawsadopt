import type { ReactNode } from 'react'
import FormFieldset from './FormFieldset.tsx'

interface CheckboxPillGroupProps {
    legend: string
    error?: string
    children: ReactNode
}

const CheckboxPillGroup = ({
    legend,
    error,
    children,
}: CheckboxPillGroupProps) => (
    <FormFieldset legend={legend} error={error}>
        <div className="flex flex-wrap gap-2">{children}</div>
    </FormFieldset>
)

export default CheckboxPillGroup
