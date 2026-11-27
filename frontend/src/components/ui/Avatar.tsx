import { cn } from '../../lib/cn.ts'

type AvatarSize = 'small' | 'large'

const avatarSizeStyles: Record<AvatarSize, string> = {
    small: 'size-10 text-base',
    large: 'size-28 text-3xl',
}

interface AvatarProps {
    firstName: string
    lastName: string
    imgSrc?: string | null
    size?: AvatarSize
}

const Avatar = ({
    firstName,
    lastName,
    imgSrc,
    size = 'small',
}: AvatarProps) => {
    const name = `${firstName} ${lastName}`
    const className = cn('flex-none rounded-full', avatarSizeStyles[size])

    if (imgSrc) {
        return (
            <img
                src={imgSrc}
                alt={name}
                className={cn(className, 'object-cover')}
            />
        )
    }

    return (
        <span
            role="img"
            aria-label={name}
            className={cn(
                className,
                'flex items-center justify-center bg-primary-light font-semibold uppercase tracking-wide',
            )}
        >
            {firstName.charAt(0)}
            {lastName.charAt(0)}
        </span>
    )
}

export default Avatar
