import type { UseFormRegisterReturn } from 'react-hook-form'
import CheckboxPill from './CheckboxPill.tsx'

interface OptionPillsProps {
    options: readonly string[]
    registration: UseFormRegisterReturn
}

const OptionPills = ({ options, registration }: OptionPillsProps) =>
    options.map((option) => (
        <CheckboxPill
            key={option}
            label={option}
            inputProps={{ value: option, ...registration }}
        />
    ))

export default OptionPills
