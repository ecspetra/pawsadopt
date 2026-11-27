import { cn } from '../../lib/cn.ts'

type TagVariant = 'filled' | 'outline'

const tagVariantStyles: Record<TagVariant, string> = {
    filled: 'bg-neutral-200',
    outline: 'border border-neutral-200 first-letter:uppercase',
}

interface TagListProps {
    items: string[]
    variant?: TagVariant
}

const TagList = ({ items, variant = 'filled' }: TagListProps) =>
    items.length > 0 && (
        <div className="flex flex-wrap gap-2">
            {items.map((item, index) => (
                <span
                    // Free-text items (e.g. foods) may repeat
                    key={`${item}-${index}`}
                    className={cn(
                        'rounded-full px-3 py-1 text-sm font-normal',
                        tagVariantStyles[variant],
                    )}
                >
                    {item}
                </span>
            ))}
        </div>
    )

export default TagList
