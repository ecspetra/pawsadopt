import { type ReactNode, useEffect, useId, useRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import Title from './Title.tsx'
import Button from './Button.tsx'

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
            className="m-auto w-full max-w-xl rounded-3xl p-0 backdrop:bg-black/50"
        >
            <div className="flex flex-col gap-4 p-6">
                <div className="flex items-start justify-between gap-4">
                    <Title titleVariant="h2" id={titleId}>
                        {title}
                    </Title>
                    <Button
                        type="button"
                        variant="icon"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        <FontAwesomeIcon icon={faXmark} />
                    </Button>
                </div>
                {children}
            </div>
        </dialog>
    )
}

export default Modal
