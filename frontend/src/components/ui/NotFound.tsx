import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPaw } from '@fortawesome/free-solid-svg-icons'
import StatusScreen, { type StatusScreenAction } from './StatusScreen.tsx'

interface NotFoundProps {
    title?: string
    description?: string
    action?: StatusScreenAction
}

const NotFound = ({
    title = 'Page not found',
    description = 'The page you are looking for doesn’t exist or has been moved.',
    action = { label: 'Back to home', to: '/' },
}: NotFoundProps) => (
    <StatusScreen
        visual={
            <p
                aria-hidden="true"
                className="mb-4 flex items-center gap-1 text-7xl font-semibold text-primary"
            >
                4
                <FontAwesomeIcon icon={faPaw} className="text-6xl" />4
            </p>
        }
        title={title}
        description={description}
        action={action}
    />
)

export default NotFound
