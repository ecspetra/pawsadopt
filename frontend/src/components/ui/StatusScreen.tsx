import type { ReactNode } from 'react'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Title from './Title.tsx'
import ButtonLink from './ButtonLink.tsx'

export interface StatusScreenAction {
    label: string
    to: string
}

interface StatusScreenProps {
    icon?: IconDefinition
    visual?: ReactNode
    title: string
    description?: string
    action?: StatusScreenAction
    role?: 'status' | 'alert'
    children?: ReactNode
}

const StatusScreen = ({
    icon,
    visual,
    title,
    description,
    action,
    role,
    children,
}: StatusScreenProps) => (
    <div
        role={role}
        className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center text-center"
    >
        {icon && <FontAwesomeIcon icon={icon} className="mb-4 text-5xl" />}
        {visual}
        <Title titleVariant="h1" className="mb-4">
            {title}
        </Title>
        {description && <p className="mb-6 sm:text-lg">{description}</p>}
        {action && (
            <ButtonLink to={action.to} className="w-fit">
                {action.label}
            </ButtonLink>
        )}
        {children}
    </div>
)

export default StatusScreen
