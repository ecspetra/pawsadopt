import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
    faEnvelopeCircleCheck,
    faHandsClapping,
} from '@fortawesome/free-solid-svg-icons'

export interface ActionStatusState {
    status: 'success' | 'error'
    icon?: IconDefinition
    title: string
    description?: string
    action?: { label: string; to: string }
}

export const RESET_LINK_SENT_STATUS: ActionStatusState = {
    status: 'success',
    icon: faEnvelopeCircleCheck,
    title: 'Check your email',
    description:
        'If an account with this email exists, we’ve sent a link to reset your password. It expires in 30 minutes. If you don’t see it, check your spam folder.',
    action: { label: 'Back to login', to: '/login' },
}

export const ADOPTION_REQUEST_SENT_STATUS: ActionStatusState = {
    status: 'success',
    icon: faHandsClapping,
    title: 'Application sent',
    description: 'We’ll review your application and get back to you soon.',
    action: { label: 'Back to animals', to: '/animals' },
}
