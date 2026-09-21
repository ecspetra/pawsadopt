import { Link, Navigate, useLocation } from 'react-router'
import type { ActionStatusState } from '../lib/actionStatus.ts'
import Title from '../components/Elements/Title.tsx'
import { variantStyles } from '../components/Elements/Button.tsx'

const ActionStatus = () => {
    const state = useLocation().state as ActionStatusState | null

    if (!state) return <Navigate to="/" replace />

    const { status, title, description, action } = state

    return (
        <div
            role={status === 'error' ? 'alert' : 'status'}
            className="mx-auto max-w-md text-center"
        >
            <Title titleVariant="h1" className="mb-2">
                {title}
            </Title>
            {description && (
                <p className="mb-6 text-neutral-600">{description}</p>
            )}
            {action && (
                <Link to={action.to} className={variantStyles.primary}>
                    {action.label}
                </Link>
            )}
        </div>
    )
}
export default ActionStatus
