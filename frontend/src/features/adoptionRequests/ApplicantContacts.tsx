import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
    faEnvelope,
    faLocationDot,
    faPaw,
    faPhone,
} from '@fortawesome/free-solid-svg-icons'
import type { AdoptionRequest } from '../../lib/types.ts'

type ContactFields = Pick<
    AdoptionRequest,
    'userEmail' | 'userPhone' | 'userAddress' | 'hasOtherPets'
>

interface Contact {
    icon: IconDefinition
    value: string
    href?: string
}

const getContacts = (request: ContactFields): Contact[] => [
    {
        icon: faEnvelope,
        value: request.userEmail,
        href: `mailto:${request.userEmail}`,
    },
    {
        icon: faPhone,
        value: request.userPhone,
        href: `tel:${request.userPhone}`,
    },
    { icon: faLocationDot, value: request.userAddress },
    {
        icon: faPaw,
        value: request.hasOtherPets ? 'Has other pets' : 'No other pets',
    },
]

interface ApplicantContactsProps {
    request: ContactFields
    className?: string
}

const ApplicantContacts = ({ request, className }: ApplicantContactsProps) => (
    <ul aria-label="Applicant contacts" className={className}>
        {getContacts(request).map(({ icon, value, href }) => (
            <li key={icon.iconName} className="flex items-center gap-2">
                <span className="flex size-7 flex-none items-center justify-center rounded-full bg-neutral-200">
                    <FontAwesomeIcon
                        icon={icon}
                        className="w-4 text-secondary"
                    />
                </span>
                {href ? (
                    <a href={href} className="truncate hover:underline">
                        {value}
                    </a>
                ) : (
                    value
                )}
            </li>
        ))}
    </ul>
)

export default ApplicantContacts
