import { Navigate, useLocation } from 'react-router'
import type { ActionStatusState } from '../lib/actionStatus.ts'
import Title from '../components/Elements/Title.tsx'
import ButtonLink from '../components/Elements/ButtonLink.tsx'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const ActionStatus = () => {
    const state = useLocation().state as ActionStatusState | null

    if (!state) return <Navigate to="/" replace />

    const { status, icon, title, description, action } = state

    return (
        <div
            role={status === 'error' ? 'alert' : 'status'}
            className="mx-auto max-w-md text-center h-full flex-1 flex flex-col items-center justify-center"
        >
            {icon && <FontAwesomeIcon icon={icon} className="mb-4 text-5xl" />}
            <Title titleVariant="h1" classNames="mb-4 text-center">
                {title}
            </Title>
            {description && <p className="mb-6 text-lg">{description}</p>}
            {action && (
                <ButtonLink to={action.to} classNames="w-fit mx-auto">
                    {action.label}
                </ButtonLink>
            )}
        </div>
    )
}
export default ActionStatus
