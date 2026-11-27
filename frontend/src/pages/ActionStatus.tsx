import { Navigate, useLocation } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { getActionStatus } from '../lib/actionStatus.ts'
import StatusScreen from '../components/ui/StatusScreen.tsx'

/** Confirmation screen shown after a completed action; only reachable through navigation state */
const ActionStatus = () => {
    const actionStatus = getActionStatus(useLocation().state)

    if (!actionStatus) return <Navigate to="/" replace />

    const { status, icon, title, description, action } = actionStatus

    return (
        <StatusScreen
            role={status === 'error' ? 'alert' : 'status'}
            visual={
                icon && (
                    <FontAwesomeIcon icon={icon} className="mb-4 text-5xl" />
                )
            }
            title={title}
            description={description}
            action={action}
        />
    )
}

export default ActionStatus
