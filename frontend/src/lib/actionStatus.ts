import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
    faEnvelopeCircleCheck,
    faHandsClapping,
} from '@fortawesome/free-solid-svg-icons'

interface ActionStatusConfig {
    status: 'success' | 'error'
    icon?: IconDefinition
    title: string
    description?: string
    action?: { label: string; to: string }
}

const ACTION_STATUSES = {
    resetLinkSent: {
        status: 'success',
        icon: faEnvelopeCircleCheck,
        title: 'Check your email',
        description:
            'If an account with this email exists, we’ve sent a link to reset your password. It expires in 30 minutes. If you don’t see it, check your spam folder.',
        action: { label: 'Back to login', to: '/login' },
    },
    adoptionRequestSent: {
        status: 'success',
        icon: faHandsClapping,
        title: 'Application sent',
        description: 'We’ll review your application and get back to you soon.',
        action: { label: 'Back to animals', to: '/animals' },
    },
} satisfies Record<string, ActionStatusConfig>

export type ActionStatusKey = keyof typeof ACTION_STATUSES

export const ACTION_STATUS_PATH = '/action-status'

/** Router state for ACTION_STATUS_PATH. Only a key is stored in history; the content stays in code */
export const actionStatusState = (key: ActionStatusKey) => ({
    actionStatus: key,
})

const isActionStatusKey = (value: unknown): value is ActionStatusKey =>
    typeof value === 'string' && Object.hasOwn(ACTION_STATUSES, value)

/** Reads untrusted history state (it survives reloads and can come from anywhere) */
export const getActionStatus = (
    state: unknown,
): ActionStatusConfig | undefined => {
    if (typeof state !== 'object' || state === null) return undefined
    if (!('actionStatus' in state)) return undefined

    const { actionStatus } = state
    return isActionStatusKey(actionStatus)
        ? ACTION_STATUSES[actionStatus]
        : undefined
}
