import { type FieldValues, type Path, useFormContext } from 'react-hook-form'
import CheckboxPill from './CheckboxPill.tsx'

export interface Flag<T extends FieldValues> {
    name: Path<T>
    label: string
}

interface FlagPillsProps<T extends FieldValues> {
    flags: readonly Flag<T>[]
}

const FlagPills = <T extends FieldValues>({ flags }: FlagPillsProps<T>) => {
    const { register } = useFormContext<T>()

    return flags.map(({ name, label }) => (
        <CheckboxPill key={name} label={label} inputProps={register(name)} />
    ))
}

export default FlagPills
