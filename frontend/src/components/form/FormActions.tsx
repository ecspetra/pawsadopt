import type { ReactNode } from 'react'
import Button from '../ui/Button.tsx'

interface FormActionsProps {
    onCancel?: () => void
    children: ReactNode
}

const FormActions = ({ onCancel, children }: FormActionsProps) => (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        {onCancel && (
            <Button variant="secondary" onClick={onCancel}>
                Cancel
            </Button>
        )}
        {children}
    </div>
)

export default FormActions
