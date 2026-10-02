import type { ReactNode } from 'react'
import Title from '../ui/Title.tsx'

interface PageBannerProps {
    title: string
    children?: ReactNode
}

const PageBanner = ({ title, children }: PageBannerProps) => (
    <div className="relative left-1/2 -mt-12 mb-12 w-screen -translate-x-1/2 bg-primary/10 px-page-bleed py-12">
        <Title titleVariant="h1" classNames="mb-4">
            {title}
        </Title>
        {children && <p className="max-w-2xl text-lg">{children}</p>}
    </div>
)

export default PageBanner
