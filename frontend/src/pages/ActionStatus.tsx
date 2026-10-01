import { Navigate, useLocation } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { ActionStatusState } from '../lib/actionStatus.ts'
import StatusScreen from '../components/ui/StatusScreen.tsx'

// Result screen after an action; its content comes in the navigation state
const ActionStatus = () => {
    const state = useLocation().state as ActionStatusState | null

    if (!state) return <Navigate to="/" replace />

    const { status, icon, title, description, action } = state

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
