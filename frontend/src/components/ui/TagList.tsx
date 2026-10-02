import { cn } from '../../lib/cn.ts'
import { type TagVariant, tagVariantStyles } from './tagListStyles.ts'

interface TagListProps {
    items: string[]
    variant?: TagVariant
}

const TagList = ({ items, variant = 'filled' }: TagListProps) =>
    items.length > 0 && (
        <div className="flex flex-wrap gap-2">
            {items.map((item) => (
                <span
                    key={item}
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
