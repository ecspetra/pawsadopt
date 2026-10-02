import {
    faEnvelope,
    faLocationDot,
    faPaw,
    faPhone,
} from '@fortawesome/free-solid-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import type { AdoptionListItem } from '../../lib/types.ts'

export interface Contact {
    icon: IconDefinition
    value: string
    href?: string
}

export const getContacts = (request: AdoptionListItem): Contact[] => [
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
