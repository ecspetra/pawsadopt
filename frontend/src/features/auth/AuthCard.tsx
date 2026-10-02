import type { ReactNode } from 'react'
import Title from '../../components/ui/Title.tsx'
import ButtonLink from '../../components/ui/ButtonLink.tsx'

interface AuthCardProps {
    title: string
    // "Don't have an account? Sign up" under the form
    switchPrompt: string
    switchLink: { label: string; to: string }
    children: ReactNode
}

const AuthCard = ({
    title,
    switchPrompt,
    switchLink,
    children,
}: AuthCardProps) => (
    <div className="mx-auto flex w-full h-full flex-1 justify-center max-w-md flex-col gap-6">
        <Title titleVariant="h1" classNames="text-center">
            {title}
        </Title>
        {children}
        <p className="text-center">
            {switchPrompt}{' '}
            <ButtonLink
                to={switchLink.to}
                variant="text"
                classNames="inline-flex text-secondary"
            >
                {switchLink.label}
            </ButtonLink>
        </p>
    </div>
)

export default AuthCard
