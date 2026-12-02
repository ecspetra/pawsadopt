import { cn } from '../../lib/cn.ts'
import ExpandableText from '../../components/ui/ExpandableText.tsx'

interface RequestNoteProps {
    label: string
    children: string
    isResponse?: boolean
}

const RequestNote = ({
    label,
    children,
    isResponse = false,
}: RequestNoteProps) => (
    <div
        className={cn(
            'rounded-xl border px-4 py-3 text-sm',
            isResponse
                ? 'border-neutral-200 bg-white'
                : 'border-transparent bg-neutral-100',
        )}
    >
        <p className="mb-2 text-xs font-medium tracking-wide text-secondary uppercase">
            {label}
        </p>
        <ExpandableText>{children}</ExpandableText>
    </div>
)

export default RequestNote
