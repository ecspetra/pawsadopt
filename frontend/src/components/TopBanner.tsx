import type { ReactNode } from 'react'
import Container from './Container.tsx'
import Title from './Elements/Title.tsx'

interface TopBannerProps {
    title: ReactNode
    children?: ReactNode
    className?: string
}

const TopBanner = ({ title, children, className = '' }: TopBannerProps) => (
    <div
        className={`w-screen relative left-1/2 -translate-x-1/2 bg-primary/10 py-12 px-4 -mt-12 mb-12 ${className}`.trim()}
    >
        <Container>
            <Title titleVariant="h1" classNames="mb-4">
                {title}
            </Title>
            {children && <p className="max-w-2xl text-lg">{children}</p>}
        </Container>
    </div>
)

export default TopBanner
