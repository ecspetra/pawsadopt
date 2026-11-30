import { type RefObject, useEffect, useEffectEvent } from 'react'

export const useDismiss = (
    ref: RefObject<HTMLElement | null>,
    isOpen: boolean,
    onDismiss: () => void,
) => {
    const dismiss = useEffectEvent(onDismiss)

    useEffect(() => {
        if (!isOpen) return

        const handlePointerDown = (event: PointerEvent) => {
            if (
                event.target instanceof Node &&
                ref.current?.contains(event.target)
            ) {
                return
            }
            dismiss()
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return
            event.preventDefault()
            dismiss()
        }

        document.addEventListener('pointerdown', handlePointerDown)
        document.addEventListener('keydown', handleKeyDown)

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown)
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen, ref])
}
