import Title from '../ui/Title.tsx'
import { cn } from '../../lib/cn.ts'

interface PageHeaderProps {
    title: string
    description?: string
    className?: string
}

// Page title with a muted one-line intro underneath
const PageHeader = ({ title, description, className }: PageHeaderProps) => (
    <div className={cn('flex flex-col gap-2', className)}>
        <Title titleVariant="h1">{title}</Title>
        {description && (
            <p className="text-lg text-neutral-500">{description}</p>
        )}
    </div>
)

export default PageHeader
