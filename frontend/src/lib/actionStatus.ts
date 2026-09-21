export interface ActionStatusState {
    status: 'success' | 'error'
    title: string
    description?: string
    action?: { label: string; to: string }
}
