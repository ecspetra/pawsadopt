import type { ReactNode } from 'react'
import Button from '../ui/Button.tsx'

interface FormActionsProps {
    onCancel?: () => void
    children: ReactNode
}

// Right-aligned action row of a modal form: optional Cancel, then the submit button
const FormActions = ({ onCancel, children }: FormActionsProps) => (
    <div className="flex justify-end gap-3">
        {onCancel && (
            <Button variant="secondary" onClick={onCancel}>
                Cancel
            </Button>
        )}
        {children}
    </div>
)

export default FormActions
