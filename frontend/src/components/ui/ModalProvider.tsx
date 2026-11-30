import { Fragment, useCallback, useMemo, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import Modal from './Modal.tsx'
import { ModalContext, type OpenModalOptions } from '../../lib/modal.ts'

interface ModalState extends OpenModalOptions {
    key: number
}

const ModalProvider = ({ children }: { children: ReactNode }) => {
    const [modal, setModal] = useState<ModalState | null>(null)
    const [isOpen, setIsOpen] = useState(false)
    const { pathname } = useLocation()
    const [modalPathname, setModalPathname] = useState(pathname)

    if (pathname !== modalPathname) {
        setModalPathname(pathname)
        setIsOpen(false)
    }

    const openModal = useCallback((options: OpenModalOptions) => {
        setModal((prev) => ({ ...options, key: (prev?.key ?? 0) + 1 }))
        setIsOpen(true)
    }, [])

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
