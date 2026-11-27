import { useEffect, useRef, useState } from 'react'

/** A value that resets to null after `duration` ms. Showing a value again restarts the timer */
export const useTemporaryValue = <T>(duration: number) => {
    const [value, setValue] = useState<T | null>(null)
    const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined)

    useEffect(() => () => clearTimeout(timeoutRef.current), [])

    const show = (next: T) => {
        clearTimeout(timeoutRef.current)
        setValue(next)
        timeoutRef.current = setTimeout(() => setValue(null), duration)
    }

    return [value, show] as const
}
