import type { ReactNode } from 'react'
import Title from '../ui/Title.tsx'

interface FormSectionProps {
    title: string
    description?: string
    children: ReactNode
}

// Card that groups related fields of a long form under a heading
const FormSection = ({ title, description, children }: FormSectionProps) => (
    <div className="flex flex-col gap-5 rounded-2xl border border-neutral-200 bg-white p-6">
        <Title titleVariant="h3">{title}</Title>
        {description && (
            <p className="-mt-4 text-sm text-neutral-500">{description}</p>
        )}
        {children}
    </div>
)

export default FormSection
