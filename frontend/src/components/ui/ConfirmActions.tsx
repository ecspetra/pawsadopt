import type { ReactNode } from 'react'
import FormActions from '../form/FormActions.tsx'
import FormError from '../form/FormError.tsx'
import Button from './Button.tsx'

interface ConfirmActionsProps {
    confirmLabel: string
    isPending: boolean
    error: Error | null
    onConfirm: () => void
    onCancel: () => void
    children?: ReactNode
}

const ConfirmActions = ({
    confirmLabel,
    isPending,
    error,
    onConfirm,
    onCancel,
    children,
}: ConfirmActionsProps) => (
    <>
        {children}
        <FormActions onCancel={onCancel}>
            <Button isLoading={isPending} onClick={onConfirm}>
                {confirmLabel}
            </Button>
        </FormActions>
        <FormError message={error?.message} />
    </>
)

export default ConfirmActions
