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

// Only the active panel is rendered, so a tab's queries run when it is opened
const Tabs = <T extends string>({
    tabs,
    value,
    onChange,
    label,
}: TabsProps<T>) => {
    const baseId = useId()
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
    const activeTab = tabs.find((tab) => tab.id === value) ?? tabs[0]

    // Arrow keys move between tabs, as in the WAI-ARIA tabs pattern
    const handleKeyDown = (event: KeyboardEvent, index: number) => {
        const offset = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
        if (!offset) return

        event.preventDefault()
        const next = (index + offset + tabs.length) % tabs.length
        onChange(tabs[next].id)
        tabRefs.current[next]?.focus()
    }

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
