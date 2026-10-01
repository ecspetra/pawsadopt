import { cn } from '../../lib/cn.ts'

type TagVariant = 'filled' | 'outline'

const variantStyles: Record<TagVariant, string> = {
    filled: 'bg-neutral-200',
    outline: 'border border-neutral-200 first-letter:uppercase',
}

interface TagListProps {
    items: string[]
    variant?: TagVariant
}

// Wrapping row of small rounded tags; renders nothing for an empty list
const TagList = ({ items, variant = 'filled' }: TagListProps) =>
    items.length > 0 && (
        <div className="flex flex-wrap gap-2">
            {items.map((item) => (
                <span
                    key={item}
                    className={cn(
                        'rounded-full px-3 py-1 text-sm font-normal',
                        variantStyles[variant],
                    )}
                >
                    {item}
                </span>
            ))}
        </div>
    )

export default TagList
