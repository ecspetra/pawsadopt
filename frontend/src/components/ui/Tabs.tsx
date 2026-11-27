import { type KeyboardEvent, type ReactNode, useId, useRef } from 'react'

export interface Tab<T extends string> {
    id: T
    label: string
    content: ReactNode
}

interface TabsProps<T extends string> {
    tabs: Tab<T>[]
    value: T
    onChange: (id: T) => void
    label: string
}

const Tabs = <T extends string>({
    tabs,
    value,
    onChange,
    label,
}: TabsProps<T>) => {
    const baseId = useId()
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
    const activeTab = tabs.find((tab) => tab.id === value) ?? tabs[0]

    // Arrow keys move between tabs (wrapping around), Home/End jump to the ends
    const getTargetIndex = (key: string, index: number) => {
        switch (key) {
            case 'ArrowRight':
                return (index + 1) % tabs.length
            case 'ArrowLeft':
                return (index - 1 + tabs.length) % tabs.length
            case 'Home':
                return 0
            case 'End':
                return tabs.length - 1
            default:
                return undefined
        }
    }

    const handleKeyDown = (event: KeyboardEvent, index: number) => {
        const targetIndex = getTargetIndex(event.key, index)
        if (targetIndex === undefined) return

        const target = tabs[targetIndex]
        if (!target) return

        event.preventDefault()
        onChange(target.id)
        tabRefs.current[targetIndex]?.focus()
    }

    if (!activeTab) return null

    return (
        <div className="flex flex-col gap-6">
            <div
                role="tablist"
                aria-label={label}
                className="flex justify-center items-center gap-6"
            >
                {tabs.map((tab, index) => {
                    const isActive = tab.id === activeTab.id

                    return (
                        <button
                            key={tab.id}
                            ref={(node) => {
                                tabRefs.current[index] = node
                            }}
                            type="button"
                            role="tab"
                            id={`${baseId}-tab-${tab.id}`}
                            aria-selected={isActive}
                            aria-controls={`${baseId}-panel-${tab.id}`}
                            tabIndex={isActive ? 0 : -1}
                            onClick={() => onChange(tab.id)}
                            onKeyDown={(event) => handleKeyDown(event, index)}
                            className="cursor-pointer text-base font-medium duration-300 border-b-2 border-b-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue aria-selected:border-b-primary "
                        >
                            {tab.label}
                        </button>
                    )
                })}
            </div>
            <div
                role="tabpanel"
                id={`${baseId}-panel-${activeTab.id}`}
                aria-labelledby={`${baseId}-tab-${activeTab.id}`}
            >
                {activeTab.content}
            </div>
        </div>
    )
}

export default Tabs
