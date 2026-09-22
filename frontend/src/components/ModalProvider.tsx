import { Fragment, useCallback, useMemo, useState, type ReactNode } from 'react'
import Modal from './Elements/Modal.tsx'
import { ModalContext, type OpenModalOptions } from '../lib/modal.ts'

interface ModalState extends OpenModalOptions {
    // новый key на каждое открытие, чтобы содержимое (например, форма)
    // монтировалось заново и не сохраняло state с прошлого раза
    key: number
}

const ModalProvider = ({ children }: { children: ReactNode }) => {
    const [modal, setModal] = useState<ModalState | null>(null)
    const [isOpen, setIsOpen] = useState(false)

    const openModal = useCallback((options: OpenModalOptions) => {
        setModal((prev) => ({ ...options, key: (prev?.key ?? 0) + 1 }))
        setIsOpen(true)
    }, [])

    // содержимое не очищается сразу: dialog.close() должен отработать
    // на смонтированном элементе, чтобы браузер вернул фокус на кнопку
    const closeModal = useCallback(() => setIsOpen(false), [])

    const value = useMemo(
        () => ({ openModal, closeModal }),
        [openModal, closeModal],
    )

    return (
        <ModalContext value={value}>
            {children}
            {modal && (
                <Modal open={isOpen} onClose={closeModal} title={modal.title}>
                    <Fragment key={modal.key}>{modal.content}</Fragment>
                </Modal>
            )}
        </ModalContext>
    )
}

export default ModalProvider
