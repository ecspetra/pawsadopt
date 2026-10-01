import type { ReactNode } from 'react'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

interface ContactItemProps {
    icon: IconDefinition
    children: ReactNode
}

// Icon in a small circle followed by a value (text or link)
const ContactItem = ({ icon, children }: ContactItemProps) => (
    <p className="flex items-center gap-2">
        <span className="flex size-7 flex-none items-center justify-center rounded-full bg-neutral-200">
            <FontAwesomeIcon icon={icon} className="w-4 text-secondary" />
        </span>
        {children}
    </p>
)

export default ContactItem
