import { createContext, useContext, type ReactNode } from 'react'

export interface OpenModalOptions {
    title: string
    content: ReactNode
}

interface ModalContextValue {
    openModal: (options: OpenModalOptions) => void
    closeModal: () => void
}

export const ModalContext = createContext<ModalContextValue | null>(null)

export const useModal = () => {
    const context = useContext(ModalContext)
    if (!context) {
        throw new Error('useModal must be used within ModalProvider')
    }
    return context
}
