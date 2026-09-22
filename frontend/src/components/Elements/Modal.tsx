import { useEffect, useId, useRef, type ReactNode } from 'react'
import Title from './Title.tsx'

interface ModalProps {
    open: boolean
    onClose: () => void
    title: string
    children: ReactNode
}

const Modal = ({ open, onClose, title, children }: ModalProps) => {
    const ref = useRef<HTMLDialogElement>(null)
    const titleId = useId()

    useEffect(() => {
        const dialog = ref.current
        if (!dialog) return
        if (open && !dialog.open) dialog.showModal()
        if (!open && dialog.open) dialog.close()
    }, [open])

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose()
            }}
            aria-labelledby={titleId}
            className="m-auto w-full max-w-md rounded-3xl p-0 backdrop:bg-black/50"
        >
            <div className="flex flex-col gap-4 p-6">
                <Title titleVariant="h3" id={titleId}>
                    {title}
                </Title>
                {children}
            </div>
        </dialog>
    )
}

export default Modal
