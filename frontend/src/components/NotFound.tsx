import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPaw } from '@fortawesome/free-solid-svg-icons'
import Title from './Elements/Title.tsx'
import ButtonLink from './Elements/ButtonLink.tsx'

interface NotFoundProps {
    title?: string
    description?: string
    action?: { label: string; to: string }
}

const NotFound = ({
    title = 'Page not found',
    description = 'The page you are looking for doesn’t exist or has been moved.',
    action = { label: 'Back to home', to: '/' },
}: NotFoundProps) => (
    <div className="mx-auto max-w-md text-center h-full flex-1 flex flex-col items-center justify-center">
        <p
            aria-hidden="true"
            className="mb-4 flex items-center justify-center gap-1 text-7xl font-semibold text-primary"
        >
            4
            <FontAwesomeIcon icon={faPaw} className="text-6xl text-primary" />4
        </p>
        <Title titleVariant="h1" classNames="mb-4">
            {title}
        </Title>
        <p className="mb-6 text-lg">{description}</p>
        <ButtonLink to={action.to} classNames="w-fit mx-auto">
            {action.label}
        </ButtonLink>
    </div>
)

export default NotFound
