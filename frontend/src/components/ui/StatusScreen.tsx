import type { ReactNode } from 'react'
import Title from './Title.tsx'
import ButtonLink from './ButtonLink.tsx'

export interface StatusScreenAction {
    label: string
    to: string
}

interface StatusScreenProps {
    visual: ReactNode
    title: string
    description?: string
    action?: StatusScreenAction
    role?: 'status' | 'alert'
}

// Centered full-page message: 404s, "application sent" and the like
const StatusScreen = ({
    visual,
    title,
    description,
    action,
    role,
}: StatusScreenProps) => (
    <div
        role={role}
        className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center text-center"
    >
        {visual}
        <Title titleVariant="h1" classNames="mb-4">
            {title}
        </Title>
        {description && <p className="mb-6 text-lg">{description}</p>}
        {action && (
            <ButtonLink to={action.to} classNames="w-fit">
                {action.label}
            </ButtonLink>
        )}
    </div>
)

export default StatusScreen
