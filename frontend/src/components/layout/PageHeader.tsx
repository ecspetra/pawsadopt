import Title from '../ui/Title.tsx'
import { cn } from '../../lib/cn.ts'

interface PageHeaderProps {
    title: string
    description?: string
    className?: string
}

const PageHeader = ({ title, description, className }: PageHeaderProps) => (
    <div className={cn('flex flex-col gap-2', className)}>
        <Title titleVariant="h1">{title}</Title>
        {description && (
            <p className="text-neutral-500 sm:text-lg">{description}</p>
        )}
    </div>
)

export default PageHeader
