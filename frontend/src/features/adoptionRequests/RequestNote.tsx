import ExpandableText from '../../components/ui/ExpandableText.tsx'

interface RequestNoteProps {
    label: string
    children: string
    isResponse?: boolean
}

// A labeled text block: the applicant's message or the shelter's response
const RequestNote = ({
    label,
    children,
    isResponse = false,
}: RequestNoteProps) => (
    <div
        className={`${isResponse ? 'bg-white border-neutral-200' : 'bg-neutral-100 border-transparent'} rounded-xl border px-4 py-3 text-sm`}
    >
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-secondary">
            {label}
        </p>
        <ExpandableText>{children}</ExpandableText>
    </div>
)

export default RequestNote
