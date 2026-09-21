import { Navigate, useLocation } from 'react-router'
import type { ActionStatusState } from '../lib/actionStatus.ts'
import Title from '../components/Elements/Title.tsx'
import ButtonLink from '../components/Elements/ButtonLink.tsx'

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
            {action && <ButtonLink to={action.to}>{action.label}</ButtonLink>}
        </div>
    )
}
export default ActionStatus
