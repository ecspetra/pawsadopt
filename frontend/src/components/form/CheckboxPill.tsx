import type { ComponentProps } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'

interface CheckboxPillProps {
    label: string
    inputProps: ComponentProps<'input'>
}

/** A checkbox rendered as a toggleable pill */
const CheckboxPill = ({ label, inputProps }: CheckboxPillProps) => (
    <label className="cursor-pointer">
        <input type="checkbox" className="peer sr-only" {...inputProps} />
        <span className="flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm duration-300 hover:border-transparent hover:bg-primary-light peer-checked:border-transparent peer-checked:bg-primary-light peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue [&>svg]:hidden! peer-checked:[&>svg]:inline!">
            <FontAwesomeIcon icon={faCheck} className="text-xs" />
            {label}
        </span>
    </label>
)

export default CheckboxPill
