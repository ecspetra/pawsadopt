import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

export interface ActionStatusState {
    status: 'success' | 'error'
    icon?: IconDefinition
    title: string
    description?: string
    action?: { label: string; to: string }
}
