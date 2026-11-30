import { Navigate, useLocation } from 'react-router'
import { getActionStatus } from '../lib/actionStatus.ts'
import StatusScreen from '../components/ui/StatusScreen.tsx'

const ActionStatus = () => {
    const actionStatus = getActionStatus(useLocation().state)

    if (!actionStatus) return <Navigate to="/" replace />

    const { status, ...content } = actionStatus

    return (
        <StatusScreen
            role={status === 'error' ? 'alert' : 'status'}
            {...content}
        />
    )
}

export default ActionStatus
